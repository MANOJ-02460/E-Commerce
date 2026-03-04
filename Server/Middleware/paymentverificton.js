const verifyPayment = (req, res, next) => {
    const secret = process.env.RAZORPAY_SECRET;
    const crypto = require("crypto");
    const shasum = crypto.createHmac("sha256", secret);
    shasum.update(JSON.stringify(req.body));
    const digest = shasum.digest("hex");

    if (digest === req.headers["x-razorpay-signature"]) {
        console.log("Payment verified");
        next();
    } else {
        console.log("Payment verification failed");
        res.status(400).json({ message: "Invalid signature" });
    }
};

module.exports = { verifyPayment };