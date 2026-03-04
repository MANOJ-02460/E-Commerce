const mongoose = require("mongoose");

const productSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  subcategoryId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Subcategory",
    required: true,
  },
  images: {
    type: [String],
    default: [],
  },
  mrp: {
    type: Number,
    required: true,
  },
  price: {
    type: Number,
    required: true,
  },
  description: String,

  stock: {
    type: Number,
    required: true,
    default: 0,
  },

  sizes: {
    type: [String],
    enum: ["XS", "S", "M", "L", "XL", "XXL"],
    default: [],
  },

  colors: {
    type: [String],
    default: [],
  },

  timestamp: {
    type: Date,
    default: Date.now,
  },
  rating: {
    type: Number,
    default: 0,
  },
  numReviews: {
    type: Number,
    default: 0,
  },
});

/* ✅ PRICE VALIDATION */
productSchema.pre("save", function () {
  if (this.price > this.mrp) {
    throw new Error("Selling price cannot be greater than MRP");
  }
});

/* ✅ VIRTUALS */
productSchema.virtual("discountAmount").get(function () {
  return this.mrp > this.price ? this.mrp - this.price : 0;
});

productSchema.virtual("discountPercent").get(function () {
  return this.mrp > this.price
    ? Math.round(((this.mrp - this.price) / this.mrp) * 100)
    : 0;
});

productSchema.set("toJSON", { virtuals: true });
productSchema.set("toObject", { virtuals: true });

module.exports = mongoose.model("Product", productSchema);
