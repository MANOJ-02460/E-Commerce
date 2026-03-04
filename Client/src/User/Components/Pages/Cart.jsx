import { useState } from "react";
import { useCart } from "../Cartcontext";
import { Link, useNavigate } from "react-router-dom";
import { 
  Trash2, 
  Minus, 
  Plus, 
  ShoppingBag, 
  ArrowRight, 
  Truck, 
  ShieldCheck, 
  RotateCcw,
  Tag,
  X
} from "lucide-react";
import toast from "react-hot-toast";

const Cart = () => {
  const { cartItems, removeFromCart, updateQuantity, clearCart } = useCart();
  const navigate = useNavigate();
  const [promoCode, setPromoCode] = useState("");
  const [promoApplied, setPromoApplied] = useState(false);
  const [isCheckingOut, setIsCheckingOut] = useState(false);

  // Calculate totals
  const subtotal = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );
  const discount = promoApplied ? Math.round(subtotal * 0.1) : 0;
  // const shipping = subtotal > 999 ? 0 : 99;
  const shipping = 0; 
  const total = subtotal - discount + shipping;

  const handleQuantityChange = (itemId, newQuantity) => {
    if (newQuantity < 1) return;
    if (newQuantity > 10) {
      toast.error("Maximum 10 items per product");
      return;
    }
    updateQuantity(itemId, newQuantity);
  };

  const handleRemoveItem = (itemId, itemName) => {
    removeFromCart(itemId);
    toast.success(`${itemName} removed from cart`, {
      icon: "🗑️",
      style: { borderRadius: "12px", background: "#333", color: "#fff" }
    });
  };

  const handleApplyPromo = () => {
    if (promoCode.toLowerCase() === "fashion10") {
      setPromoApplied(true);
      toast.success("Promo code applied! 10% off", {
        icon: "🎉",
        style: { borderRadius: "12px", background: "#333", color: "#fff" }
      });
    } else {
      toast.error("Invalid promo code");
    }
  };

const handleCheckout = () => {
  navigate("/checkout", {
    state: {
      cartItems,
      subtotal,
      discount,
      shipping,
      total,
    },
  });
};


  // Empty cart state
  if (cartItems.length === 0) {
    return (
      <main className="min-h-screen bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 pt-32">
          <div className="max-w-md mx-auto text-center">
            {/* Empty Cart Illustration */}
            <div className="w-32 h-32 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-8">
              <ShoppingBag className="w-16 h-16 text-gray-300" />
            </div>
            
            <h1 className="text-3xl font-bold text-gray-900 mb-3">
              Your cart is empty
            </h1>
            <p className="text-gray-500 mb-8">
              Looks like you haven't added anything to your cart yet. 
              Explore our latest collection and find something you'll love.
            </p>
            
            <Link
              to="/"
              className="inline-flex items-center gap-2 bg-gray-900 text-white px-8 py-4 rounded-xl font-semibold hover:bg-gray-800 transition-all duration-200 hover:scale-105"
            >
              Continue Shopping
              <ArrowRight className="w-5 h-5" />
            </Link>

            {/* Quick Links */}
            <div className="mt-12 pt-8 border-t border-gray-200">
              <p className="text-sm text-gray-500 mb-4">Popular categories</p>
              <div className="flex flex-wrap justify-center gap-3">
                {["Men", "Women", "Kids", "Accessories"].map((cat) => (
                  <Link
                    key={cat}
                    to={`/category/${cat.toLowerCase()}`}
                    className="px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm text-gray-700 hover:border-gray-900 hover:text-gray-900 transition-colors"
                  >
                    {cat}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 pt-28">
        
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Shopping Cart</h1>
          <p className="text-gray-500 mt-2 flex items-center gap-2">
            <ShoppingBag className="w-4 h-4" />
            {cartItems.length} {cartItems.length === 1 ? "item" : "items"} in your cart
          </p>
        </div>

        <div className="grid lg:grid-cols-[1fr_400px] gap-8">
          
          {/* Cart Items */}
          <section className="space-y-4">
            {/* Cart Header - Desktop */}
            <div className="hidden md:grid grid-cols-12 gap-4 text-sm font-medium text-gray-500 pb-2 border-b border-gray-200">
              <div className="col-span-6">Product</div>
              <div className="col-span-3 text-center">Quantity</div>
              <div className="col-span-2 text-right">Total</div>
              <div className="col-span-1"></div>
            </div>

            {/* Cart Items List */}
            {cartItems.map((item) => (
              <div
                key={item._id}
                className="bg-white rounded-2xl p-4 sm:p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow"
              >
                <div className="flex flex-col sm:grid sm:grid-cols-12 gap-4 items-start sm:items-center">
                  
                  {/* Product Image & Info */}
                  <div className="sm:col-span-6 flex gap-4 w-full">
                    <Link 
                      to={`/product/${item._id}`}
                      className="flex-shrink-0"
                    >
                      <div className="w-24 h-24 sm:w-28 sm:h-28 bg-gray-100 rounded-xl overflow-hidden">
                        <img
                          src={item.images?.[0] || "/placeholder.png"}
                          alt={item.name}
                          className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                        />
                      </div>
                    </Link>
                    
                    <div className="flex-1 min-w-0">
                      <Link 
                        to={`/product/${item._id}`}
                        className="block"
                      >
                        <h3 className="font-semibold text-gray-900 text-base sm:text-lg leading-tight hover:text-gray-600 transition-colors line-clamp-2">
                          {item.name}
                        </h3>
                      </Link>
                      
                      {/* Variants */}
                      <div className="mt-2 space-y-1">
                        {item.selectedSize && (
                          <p className="text-sm text-gray-500">
                            Size: <span className="font-medium text-gray-700">{item.selectedSize}</span>
                          </p>
                        )}
                        {item.selectedColor && (
                          <div className="flex items-center gap-2 text-sm text-gray-500">
                            <span>Color:</span>
                            <span 
                              className="w-4 h-4 rounded-full border border-gray-200"
                              style={{ 
                                backgroundColor: item.selectedColor.toLowerCase() === 'white' ? '#f9fafb' : item.selectedColor.toLowerCase(),
                              }}
                            />
                            <span className="font-medium text-gray-700">{item.selectedColor}</span>
                          </div>
                        )}
                      </div>

                      {/* Mobile Price */}
                      <div className="sm:hidden mt-3">
                        <p className="text-lg font-bold text-gray-900">
                          ₹{item.price.toLocaleString()}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Quantity Controls */}
                  <div className="sm:col-span-3 flex items-center justify-between sm:justify-center w-full sm:w-auto">
                    <span className="sm:hidden text-sm text-gray-500">Quantity</span>
                    <div className="flex items-center gap-3 bg-gray-50 rounded-xl p-1">
                      <button
                        onClick={() => handleQuantityChange(item._id, item.quantity - 1)}
                        disabled={item.quantity <= 1}
                        className="w-10 h-10 flex items-center justify-center rounded-lg bg-white shadow-sm text-gray-600 hover:text-gray-900 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                      >
                        <Minus className="w-4 h-4" />
                      </button>
                      <span className="w-8 text-center font-semibold text-gray-900">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => handleQuantityChange(item._id, item.quantity + 1)}
                        className="w-10 h-10 flex items-center justify-center rounded-lg bg-white shadow-sm text-gray-600 hover:text-gray-900 transition-colors"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  {/* Total Price */}
                  <div className="sm:col-span-2 text-right hidden sm:block">
                    <p className="text-lg font-bold text-gray-900">
                      ₹{(item.price * item.quantity).toLocaleString()}
                    </p>
                    <p className="text-sm text-gray-400 mt-1">
                      ₹{item.price.toLocaleString()} each
                    </p>
                  </div>

                  {/* Remove Button */}
                  <div className="sm:col-span-1 flex justify-end w-full sm:w-auto">
                    <button
                      onClick={() => handleRemoveItem(item._id, item.name)}
                      className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all"
                      title="Remove item"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              </div>
            ))}

            {/* Continue Shopping Link */}
            <Link
              to="/"
              className="inline-flex items-center gap-2 text-gray-600 hover:text-gray-900 font-medium transition-colors mt-4"
            >
              <ArrowRight className="w-4 h-4 rotate-180" />
              Continue Shopping
            </Link>
          </section>

          {/* Order Summary */}
          <aside className="lg:sticky lg:top-24 h-fit space-y-4">
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
              <h2 className="text-xl font-bold text-gray-900 mb-6">
                Order Summary
              </h2>

              {/* Promo Code */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Promo Code
                </label>
                <div className="flex gap-2">
                  <div className="relative flex-1">
                    <Tag className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input
                      type="text"
                      value={promoCode}
                      onChange={(e) => setPromoCode(e.target.value)}
                      placeholder="Enter code"
                      disabled={promoApplied}
                      className="w-full pl-9 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-gray-900/10 focus:border-gray-900 transition-all disabled:bg-gray-100"
                    />
                  </div>
                  <button
                    onClick={promoApplied ? () => setPromoApplied(false) : handleApplyPromo}
                    className={`px-4 py-2.5 rounded-xl text-sm font-semibold transition-colors ${
                      promoApplied
                        ? "bg-red-50 text-red-600 hover:bg-red-100"
                        : "bg-gray-900 text-white hover:bg-gray-800"
                    }`}
                  >
                    {promoApplied ? "Remove" : "Apply"}
                  </button>
                </div>
                {promoApplied && (
                  <p className="mt-2 text-sm text-green-600 flex items-center gap-1">
                    <Tag className="w-3 h-3" />
                    FASHION10 applied - 10% off
                  </p>
                )}
              </div>

              {/* Cost Breakdown */}
              <div className="space-y-3 text-sm">
                <div className="flex justify-between text-gray-600">
                  <span>Subtotal</span>
                  <span>₹{subtotal.toLocaleString()}</span>
                </div>
                
                {discount > 0 && (
                  <div className="flex justify-between text-green-600">
                    <span>Discount</span>
                    <span>-₹{discount.toLocaleString()}</span>
                  </div>
                )}
                
                <div className="flex justify-between text-gray-600">
                  <span className="flex items-center gap-1">
                    Shipping
                    <Truck className="w-3 h-3" />
                  </span>
                  <span className={shipping === 0 ? "text-green-600 font-medium" : ""}>
                    {shipping === 0 ? "Free" : `₹${shipping}`}
                  </span>
                </div>
                
                {shipping > 0 && (
                  <p className="text-xs text-gray-500">
                    Add ₹{1000 - subtotal} more for free shipping
                  </p>
                )}
              </div>

              <div className="my-4 border-t border-gray-200" />

              {/* Total */}
              <div className="flex justify-between items-center mb-6">
                <span className="text-base font-semibold text-gray-900">Total</span>
                <div className="text-right">
                  <span className="text-2xl font-bold text-gray-900">
                    ₹{total.toLocaleString()}
                  </span>
                  <p className="text-xs text-gray-500 mt-0.5">
                    Including GST
                  </p>
                </div>
              </div>

              {/* Checkout Button */}
              <button
                onClick={handleCheckout}
                disabled={isCheckingOut}
                className="w-full bg-gray-900 text-white py-4 rounded-xl font-semibold text-lg hover:bg-gray-800 disabled:opacity-70 disabled:cursor-not-allowed transition-all duration-200 flex items-center justify-center gap-2 group"
              >
                {isCheckingOut ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Processing...
                  </>
                ) : (
                  <>
                    Proceed to Checkout
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </>
                )}
              </button>

              {/* Trust Badges */}
              <div className="mt-6 pt-6 border-t border-gray-100 space-y-3">
                <div className="flex items-center gap-3 text-xs text-gray-600">
                  <ShieldCheck className="w-4 h-4 text-green-500 flex-shrink-0" />
                  <span>Secure checkout with SSL encryption</span>
                </div>
                <div className="flex items-center gap-3 text-xs text-gray-600">
                  <RotateCcw className="w-4 h-4 text-blue-500 flex-shrink-0" />
                  <span>Easy 7-day returns & exchanges</span>
                </div>
                <div className="flex items-center gap-3 text-xs text-gray-600">
                  <Truck className="w-4 h-4 text-purple-500 flex-shrink-0" />
                  <span>Free shipping on orders above ₹999</span>
                </div>
              </div>
            </div>

            {/* Clear Cart - Mobile Only */}
            <button
              onClick={() => {
                if (window.confirm("Are you sure you want to clear your cart?")) {
                  clearCart();
                  toast.success("Cart cleared");
                }
              }}
              className="lg:hidden w-full py-3 text-sm text-red-600 hover:bg-red-50 rounded-xl transition-colors"
            >
              Clear Cart
            </button>
          </aside>
        </div>
      </div>
    </main>
  );
};

export default Cart;