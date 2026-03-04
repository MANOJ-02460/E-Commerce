const mongoose = require("mongoose")

const reviewSchema = new mongoose.Schema({
    product: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Product",
        required: true
    },

    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true,
    },

    rating: {
        type: Number,
        required: true,
        min: 1,
        max: 5,
    },

    comment: {
        type: String,
        required: true,
        trim: true,
    },
    isVerifiedPurchase: {
        type: Boolean,
        default: false,
    },
}, {
    timestamps: true
});

reviewSchema.index({ product: 1, user: 1 }, { unique: true });

reviewSchema.set("toJSON", {
    transform: (doc, ret) => {
        delete ret.__v;
    },
});


module.exports = mongoose.model("Review", reviewSchema);