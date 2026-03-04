const ProductVariant = require("../models/ProductVariant");


exports.createVariant = async (req, res) => {
  try {
    const { productId, size, color, stock, sku } = req.body;

    const variant = await ProductVariant.create({
      productId,
      size,
      color,
      stock,
      sku,
    });

    res.status(201).json({
      success: true,
      message: "Variant created successfully",
      data: variant,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};


exports.updateStock = async (req, res) => {
  try {
    const { variantId } = req.params;
    const { stock } = req.body;

    const variant = await ProductVariant.findByIdAndUpdate(
      variantId,
      { stock },
      { new: true }
    );

    if (!variant) {
      return res.status(404).json({ message: "Variant not found" });
    }

    res.json({
      success: true,
      message: "Stock updated successfully",
      data: variant,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


exports.checkStock = async (variantId, quantity) => {
  const variant = await ProductVariant.findById(variantId);

  if (!variant) throw new Error("Variant not found");

  if (variant.stock < quantity) {
    throw new Error("Insufficient stock");
  }

  return true;
};


exports.reduceStock = async (variantId, quantity) => {
  const result = await ProductVariant.updateOne(
    { _id: variantId, stock: { $gte: quantity } },
    { $inc: { stock: -quantity } }
  );

  if (result.modifiedCount === 0) {
    throw new Error("Stock not available");
  }

  return true;
};


exports.restoreStock = async (variantId, quantity) => {
  await ProductVariant.updateOne(
    { _id: variantId },
    { $inc: { stock: quantity } }
  );

  return true;
};


exports.getVariantsByProduct = async (req, res) => {
  try {
    const { productId } = req.params;

    const variants = await ProductVariant.find({ productId });

    res.json({
      success: true,
      data: variants,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  createVariant,
  updateStock,
  checkStock,
  reduceStock,
  restoreStock,
  getVariantsByProduct,
};