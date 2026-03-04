const Review = require("../Models/reviewModel");
const { updateProductRating } = require("../Services/reviewService");

const createReview = async (req, res) => {
    try {
        const { rating, comment } = req.body;
        const { productId } = req.params;

        const userId = req.user.id;
        console.log(req.user)
        if (!rating || rating < 1 || rating > 5) {
            return res.status(400).json({
                success: false,
                message: "Rating must be between 1 and 5",
            });
        }

        if (!comment || comment.trim() === "") {
            return res.status(400).json({
                success: false,
                message: "Comment is required",
            });
        }

        const alreadyReviewed = await Review.findOne({
            product: productId,
            user: userId,
        });

        if (alreadyReviewed) {
            return res.status(400).json({
                success: false,
                message: "Already reviewed",
            });
        }

        const review = await Review.create({
            product: productId,
            user: userId,
            rating,
            comment,
        });

        await updateProductRating(productId);

        res.status(201).json({
            success: true,
            review,
        });



    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

const getProductReviews = async (req, res) => {
    try {
        const { productId } = req.params;

        const page = Number(req.query.page) || 1;
        const limit = 5;

        const reviews = await Review.find({ product: productId })
            .populate("user", "username")
            .limit(limit)
            .skip((page - 1) * limit)
            .sort({ createdAt: -1 });

        const total = await Review.countDocuments({ product: productId });

        res.status(200).json({
            success: true,
            total,
            page,
            pages: Math.ceil(total / limit),
            reviews,
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};


const getAllReviews = async (req, res) => {
    try {
        const page = Number(req.query.page) || 1;
        const limit = 10;

        const filter = {};

        if (req.query.productId) {
            filter.product = req.query.productId;
        }

        if (req.query.rating) {
            filter.rating = Number(req.query.rating);
        }

        const reviews = await Review.find(filter)
            .populate("user", "username email")
            .populate("product", "name")
            .limit(limit)
            .skip((page - 1) * limit)
            .sort({ createdAt: -1 })
            .lean();

        const total = await Review.countDocuments(filter);

        res.status(200).json({
            success: true,
            total,
            page,
            pages: Math.ceil(total / limit),
            reviews,
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};


const deleteReview = async (req, res) => {
    try {
        const { reviewId } = req.params;

        const review = await Review.findById(reviewId);

        if (!review) {
            return res.status(404).json({
                success: false,
                message: "Review not found",
            });
        }

        const productId = review.product;

        await review.deleteOne();

        // Recalculate rating
        await updateProductRating(productId);

        res.status(200).json({
            success: true,
            message: "Review deleted successfully",
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

module.exports = { createReview, deleteReview, getProductReviews, getAllReviews };