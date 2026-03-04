const User = require("../Models/Usermodels");
const Order = require("../Models/orderModel");

exports.getCustomers = async (req, res) => {
  try {
    const search = req.query.search || "";

    // 1️⃣ Get all users
    const users = await User.find({
      role: "user",
      $or: [
        { username: { $regex: search, $options: "i" } },
        { email: { $regex: search, $options: "i" } },
      ],
    });

    const customers = [];

    // 2️⃣ Loop users one by one
    for (let user of users) {
      // Get this user's orders
      const userOrders = await Order.find({ userId: user._id });

      let totalSpent = 0;

      for (let order of userOrders) {
        totalSpent += order.totalAmount || 0;
      }

      customers.push({
        _id: user._id,
        name: user.username,
        email: user.email,
        phone: user.phone || "N/A",
        orders: userOrders.length,
        totalSpent: totalSpent,
       createdAt: user.createdAt,
        status: user.isActive === false ? "Inactive" : "Active",
      });
    }

    res.json({
      success: true,
      data: customers,
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};
