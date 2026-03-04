import { Routes, Route } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import "./App.css";

// Layouts
import UserLayout from "./User/Components/Userlayout";
import AdminLayout from "./Admin/Components/Adminlayout";

// User pages (PUBLIC)
import Home from "./User/Components/Pages/Home";
import SearchPage from "./User/Components/Pages/Search";
import AboutUs from "./User/Components/Pages/Aboutus";
import Category from "./User/Components/Pages/Category";
import ProductDetails from "./User/Components/Pages/Productdetails";
import ContactUs from "./User/Components/Pages/Contactus";
import Profile from "./User/Components/Pages/Profile";


// Protected user pages
import UserRoute from "./User/Components/UserRoute";
import Cart from "./User/Components/Pages/Cart";
import Wishlist from "./User/Components/Pages/Wishlist";
import Checkout from "./User/Components/Pages/Checkout";
import OrderStatus from "./User/Components/Pages/Orderstatus";

// Auth pages
import { LoginPage } from "./User/Components/Pages/auth/Login";
import Register from "./User/Components/Pages/auth/Register";

// Admin pages
import AdminRoute from "./Admin/Components/AdminRoute";
import Dashboard from "./Admin/Pages/Dashboard/Dashboard";
import ProductsPage from "./Admin/Pages/Products";
import CategoriesPage from "./Admin/Pages/Category";
import SubcategoriesPage from "./Admin/Pages/Subcategory";
import OrdersPage from "./Admin/Pages/Orders";
import CustomersPage from "./Admin/Pages/Customer";
import AdminReviews from "./Admin/Pages/Review/AdminReview";

function App() {
  return (
    <>
      {/*  GLOBAL TOASTER */}
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 3000,
          style: {
            borderRadius: "12px",
            fontWeight: "500",
          },
        }}
      />

      <Routes>
        {/* ================= PUBLIC USER LAYOUT ================= */}
        <Route element={<UserLayout />}>
          <Route index element={<Home />} />
          <Route path="search" element={<SearchPage />} />
          <Route path="about" element={<AboutUs />} />
          <Route path="category" element={<Category />} />
          <Route path="category/:slug" element={<Category />} />
          <Route path="product/:id" element={<ProductDetails />} />
          <Route path="contact" element={<ContactUs />} />
        </Route>

        {/* ================= PROTECTED USER ROUTES ================= */}
        <Route element={<UserRoute />}>
          <Route path="profile" element={<Profile />} />
          <Route path="cart" element={<Cart />} />
          <Route path="wishlist" element={<Wishlist />} />
          <Route path="checkout" element={<Checkout />} />
          <Route path="order-status/:id" element={<OrderStatus />} />
        </Route>

        {/* ================= AUTH ROUTES ================= */}
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<Register />} />

        {/* ================= ADMIN ROUTES ================= */}
        <Route
          path="/admin"
          element={
            <AdminRoute>
              <AdminLayout />
            </AdminRoute>
          }
        >
          <Route index element={<Dashboard />} />
          <Route path="products" element={<ProductsPage />} />
          <Route path="categories" element={<CategoriesPage />} />
          <Route path="subcategories" element={<SubcategoriesPage />} />
          <Route path="orders" element={<OrdersPage />} />
          <Route path="customers" element={<CustomersPage />} />
          <Route path="reviews" element={<AdminReviews/>}/>
        </Route>
      </Routes>
    </>
  );
}

export default App;
