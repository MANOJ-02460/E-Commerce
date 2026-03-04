const mongoose = require("mongoose");
const Review = require("../Models/reviewModel");
const Product = require("../Models/productModel");

const updateProductRating = async (productId) => {
  const objectId = new mongoose.Types.ObjectId(productId);

  const stats = await Review.aggregate([
    { $match: { product: objectId } },
    {
      $group: {
        _id: "$product",
        avgRating: { $avg: "$rating" },
        count: { $sum: 1 },
      },
    },
  ]);

  const rating = stats.length > 0 ? stats[0].avgRating : 0;
  const numReviews = stats.length > 0 ? stats[0].count : 0;

  await Product.findByIdAndUpdate(productId, {
    rating,
    numReviews,
  });
};

module.exports = { updateProductRating };