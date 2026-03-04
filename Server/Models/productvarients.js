const mongoose = require("mongoose");

const productVariantSchema = new mongoose.Schema({
  productId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Product",
    required: true,
    index: true,
  },
  size: {
    type: String,
    enum: ["XS", "S", "M", "L", "XL", "XXL"],
    required: true,
  },
  color: {
    type: String,
    required: true,
    trim: true
  },
  price: {
    type: Number,
    required: true,
    trim: true
  },
  stock: {
    type: Number,
    default: 0,
    min: 0,
    max: 1000
  },
  sku: {
    type: String,
    unique: true,
    unique:true,
    uppercase:true,
    trim:true

  },

  isActive:{
    type:Boolean,
    default:true
  },

  timestamps: {
    type: Date,
    default: Date.now,
  },
});

productVariantSchema.index(
  {productId:1,size:1,color:1},
  {unique:true}
)

module.exports = mongoose.model("ProductVariant", productVariantSchema);
