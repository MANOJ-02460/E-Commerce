const mongoose = require("mongoose");
const Order = require("../Models/orderModel");
// const Product = require("../Models/productModel");
const Product = require("../Models/productModel")
const User = require("../Models/Usermodels");
const razorpay = require("../config/razorpay");
const crypto = require("crypto");

exports.createOrder = async (req, res) => {
  const session = await mongoose.startSession();

  try {
    session.startTransaction();

    const { items, totalAmount, shippingAddress, paymentMethod } = req.body;

    if (!items || items.length === 0) {
      throw new Error("Order items are required");
    }

    if (!shippingAddress) {
      throw new Error("Shipping address is required");
    }

    // 🔹 Reduce Stock
    for (const item of items) {
      const result = await Product.updateOne(
        {
          _id: item.productId,
          stock: { $gte: item.quantity },
        },
        { $inc: { stock: -item.quantity } },
        { session }
      );

      if (result.modifiedCount === 0) {
        throw new Error(`Insufficient stock for product ${item.productId}`);
      }
    }

    // 🔹 Save Address to User
    const user = await User.findById(req.user.id).session(session);

    if (!user) throw new Error("User not found");

    const addressExists = user.addresses.some(
      (addr) =>
        addr.addressLine1 === shippingAddress.addressLine1 &&
        addr.postalCode === shippingAddress.postalCode
    );

    if (!addressExists) {
      user.addresses.push({
        ...shippingAddress,
        isDefault: user.addresses.length === 0,
      });

      await user.save({ session });
    }

    // 🔹 Create Order
    const order = new Order({
      userId: req.user.id,
      items,
      totalAmount,
      shippingAddress,
      paymentMethod,
      paymentStatus: paymentMethod === "COD" ? "PENDING" : "INITIATED",
      status: "PLACED",
    });

    await order.save({ session });

    await session.commitTransaction();
    session.endSession();

    // ===================================
    // COD FLOW
    // ===================================
    if (paymentMethod === "COD") {
      return res.status(201).json({
        message: "Order placed successfully (COD)",
        order,
      });
    }

    // ===================================
    // ONLINE PAYMENT FLOW (OUTSIDE TRANSACTION)
    // ===================================
    const razorpayOrder = await razorpay.orders.create({
      amount: totalAmount * 100,
      currency: "INR",
      receipt: `order_${order._id}`,
    });

    order.razorpay = {
      orderId: razorpayOrder.id,
    };

    await order.save();

    return res.status(201).json({
      message: "Order created, proceed to payment",
      orderId: order._id,
      razorpayOrder,
    });

  } catch (error) {
    if (session.inTransaction()) {
      await session.abortTransaction();
    }

    session.endSession();

    return res.status(500).json({
      message: "Order creation failed",
      error: error.message,
    });
  }
};


/* =====================================================
   VERIFY PAYMENT
===================================================== */
exports.verifyPayment = async (req, res) => {
  try {
    const {
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature,
    } = req.body;

    // 🔹 Find order first
    const order = await Order.findOne({
      "razorpay.orderId": razorpay_order_id,
    });

    if (!order) {
      return res.status(404).json({ message: "Order not found" });
    }

    // 🔹 Verify signature
    const body = razorpay_order_id + "|" + razorpay_payment_id;

    const expectedSignature = crypto
      .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET)
      .update(body)
      .digest("hex");

    if (expectedSignature !== razorpay_signature) {

      // Mark order failed
      order.paymentStatus = "FAILED";
      order.status = "CANCELLED";

      // Restore stock
      for (const item of order.items) {
        await Product.updateOne(
          { _id: item.productId },
          { $inc: { stock: item.quantity } }
        );
      }

      await order.save();

      return res.status(400).json({ message: "Invalid payment signature" });
    }

    // 🔹 Payment Success
    order.paymentStatus = "PAID";
    order.status = "CONFIRMED";
    order.razorpay.paymentId = razorpay_payment_id;
    order.razorpay.signature = razorpay_signature;

    await order.save();

    res.status(200).json({
      message: "Payment verified successfully",
      order,
    });

  } catch (error) {
    res.status(500).json({
      message: "Payment verification failed",
      error: error.message,
    });
  }
};



exports.cancelOrder = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id);

    if (!order) {
      return res.status(404).json({ message: "Order not found" });
    }

    if (order.status === "DELIVERED") {
      return res.status(400).json({
        message: "Delivered order cannot be cancelled",
      });
    }

    /* 🔥 RESTORE STOCK */
    for (const item of order.items) {
      await Product.updateOne(
  { _id: item.productId },
  { $inc: { stock: item.quantity } }
      );
    }

    order.status = "CANCELLED";
    order.paymentStatus =
      order.paymentStatus === "PAID" ? "REFUNDED" : "CANCELLED";

    await order.save();

    res.status(200).json({
      message: "Order cancelled successfully",
      order,
    });

  } catch (error) {
    res.status(500).json({
      message: "Cancel order failed",
      error: error.message,
    });
  }
};


/* =====================================================
   GET ALL ORDERS (ADMIN)
===================================================== */
exports.getOrders = async (req, res) => {
  try {
    const orders = await Order.find()
      .populate("userId", "username email")
.populate("items.productId")

    res.status(200).json(orders);
  } catch (error) {
    res.status(500).json({
      message: "Error fetching orders",
      error: error.message,
    });
  }
};


/* =====================================================
   GET ORDER BY ID
===================================================== */
exports.getOrderById = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id)
      .populate("userId", "username email")
.populate("items.productId")

    if (!order) {
      return res.status(404).json({ message: "Order not found" });
    }

    res.status(200).json(order);
  } catch (error) {
    res.status(500).json({
      message: "Error fetching order",
      error: error.message,
    });
  }
};
