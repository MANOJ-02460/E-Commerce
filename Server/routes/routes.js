const express = require('express');
const router = express.Router();
const passport = require('passport');
const generateToken = require('../Utils/generateToken');


const userController = require('../Controllers/Usercontroller');
const authenticateToken = require('../Middleware/authentications');
const isAdmin = require('../Middleware/isadmin');
const categoryController = require('../Controllers/categoryController');
const subcategoryController = require('../Controllers/subcategoryController');
const productController = require('../Controllers/productController');
const upload = require('../Middleware/upload');
const orderController = require('../Controllers/orderController');
const customerController = require('../Controllers/customerController')
const reviewController = require('../Controllers/reviewController')


// User routes
router.post('/register', userController.registerUser);
router.post('/login', userController.loginUser);
router.get('/allusers', authenticateToken, isAdmin, userController.getAllUsers);
router.get('/profile', authenticateToken, userController.getProfile);


// Category
router.post('/categories', categoryController.createCategory);
router.get('/categories', categoryController.getCategories);
router.get('/categories/:id', categoryController.getCategoryById);
router.put('/categories/:id', categoryController.updateCategory);
router.delete('/categories/:id', categoryController.deleteCategory);

// Subcategory
router.post('/subcategories', subcategoryController.createSubcategory);
router.get('/subcategories', subcategoryController.getSubcategories);
router.get('/subcategories/:id', subcategoryController.getSubcategoryById);
router.put('/subcategories/:id', subcategoryController.updateSubcategory);
router.delete('/subcategories/:id', subcategoryController.deleteSubcategory);

// Product
router.post('/products',
  upload.array('images', 5),
  productController.createProduct);
router.get('/products', productController.getProducts);
router.get('/products/:id', productController.getProductById);
router.put('/products/:id',
  upload.array('images', 5),
  productController.updateProduct);
router.delete('/products/:id', productController.deleteProduct);

// Order
// const authenticateToken = require('../Middleware/authentications');
router.post('/orders', authenticateToken, orderController.createOrder);
router.get('/orders', orderController.getOrders);
router.get('/orders/:id', orderController.getOrderById);
router.post('/orders/verify-payment', authenticateToken, orderController.verifyPayment);
router.put('/orders/:id/cancel', authenticateToken, orderController.cancelOrder);


//customer
router.get("/customers", customerController.getCustomers);

// review 
router.post("/review/:productId", authenticateToken, reviewController.createReview);
router.get("/review/:productId", reviewController.getProductReviews);
router.get("/review", reviewController.getAllReviews)
router.delete("/review/:reviewId", authenticateToken, isAdmin, reviewController.deleteReview);

// google auth
router.get('/google', passport.authenticate('google', { scope: ['profile', 'email'] }));

router.get('/google/callback', passport.authenticate('google', {
  failureRedirect: '/login'
}), (req, res) => {
  const token = generateToken(req.user._id);
  res.redirect(`http://localhost:5173/profile?token=${token}`);
});


module.exports = router;
