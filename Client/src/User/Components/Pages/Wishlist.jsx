import { useWishlist } from "../WishlistContext";
import { Link } from "react-router-dom";
import { Trash2, Heart, ShoppingBag, ArrowRight, X } from "lucide-react";
import { useState } from "react";

const Wishlist = () => {
  const { wishlistItems, removeFromWishlist, clearWishlist } = useWishlist();
  const [removingId, setRemovingId] = useState(null);
  const [showClearConfirm, setShowClearConfirm] = useState(false);

  const handleRemove = (id) => {
    setRemovingId(id);
    setTimeout(() => {
      removeFromWishlist(id);
      setRemovingId(null);
    }, 300);
  };

  const handleClearAll = () => {
    clearWishlist();
    setShowClearConfirm(false);
  };

  // Mock data for demonstration - replace with actual product data
  const getDiscount = (price, mrp) => {
    if (!mrp || mrp <= price) return null;
    return Math.round(((mrp - price) / mrp) * 100);
  };

  if (wishlistItems.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center px-4">
        <div className="relative mb-8">
          <div className="absolute inset-0 bg-red-100 rounded-full blur-3xl opacity-30 animate-pulse" />
          <div className="relative bg-white p-8 rounded-full shadow-lg">
            <Heart className="w-16 h-16 text-gray-300" strokeWidth={1.5} />
          </div>
        </div>
        
        <h2 className="text-3xl font-bold text-gray-900 mb-3 text-center">
          Your wishlist is empty
        </h2>
        <p className="text-gray-500 text-center max-w-md mb-8 leading-relaxed">
          Save your favorite items here and they'll be waiting for you when you're ready to shop
        </p>
        
        <Link 
          to="/" 
          className="group inline-flex items-center gap-2 bg-gray-900 text-white px-8 py-4 rounded-full font-medium hover:bg-gray-800 transition-all duration-300 hover:shadow-xl hover:shadow-gray-900/20 active:scale-95"
        >
          Continue Shopping
          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </Link>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-gray-50 pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Section */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8 pb-6 border-b border-gray-200">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 tracking-tight">
              My Wishlist
            </h1>
            <p className="text-gray-500 mt-1 flex items-center gap-2">
              <Heart className="w-4 h-4 text-red-500 fill-red-500" />
              {wishlistItems.length} {wishlistItems.length === 1 ? 'item' : 'items'} saved
            </p>
          </div>
          
          <button
            onClick={() => setShowClearConfirm(true)}
            className="group flex items-center gap-2 text-red-600 hover:text-red-700 font-medium text-sm px-4 py-2 rounded-lg hover:bg-red-50 transition-all duration-200"
          >
            <Trash2 className="w-4 h-4 group-hover:scale-110 transition-transform" />
            Clear All
          </button>
        </div>

        {/* Clear All Confirmation Modal */}
        {showClearConfirm && (
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-in fade-in duration-200">
            <div className="bg-white rounded-2xl p-6 max-w-sm w-full shadow-2xl animate-in zoom-in-95 duration-200">
              <h3 className="text-lg font-bold text-gray-900 mb-2">Clear Wishlist?</h3>
              <p className="text-gray-500 mb-6">This will remove all items from your wishlist. This action cannot be undone.</p>
              <div className="flex gap-3">
                <button
                  onClick={() => setShowClearConfirm(false)}
                  className="flex-1 px-4 py-2.5 rounded-xl border border-gray-200 text-gray-700 font-medium hover:bg-gray-50 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handleClearAll}
                  className="flex-1 px-4 py-2.5 rounded-xl bg-red-600 text-white font-medium hover:bg-red-700 transition-colors"
                >
                  Clear All
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Wishlist Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {wishlistItems.map((item) => {
            const discount = getDiscount(item.price, item.mrp);
            
            return (
              <div
                key={item._id}
                className={`group relative bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-xl hover:shadow-gray-900/5 hover:-translate-y-1 transition-all duration-300 ${
                  removingId === item._id ? 'opacity-0 scale-95' : 'opacity-100 scale-100'
                }`}
              >
                {/* Image Container */}
                <div className="relative aspect-[3/4] overflow-hidden bg-gray-100">
                  <Link to={`/product/${item._id}`} className="block h-full">
                    <img
                      src={item.images?.[0] || "/placeholder.png"}
                      alt={item.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </Link>
                  
                  {/* Wishlist Heart Badge */}
                  <div className="absolute top-3 right-3">
                    <button
                      onClick={() => handleRemove(item._id)}
                      className="p-2.5 bg-white/90 backdrop-blur-sm rounded-full shadow-lg hover:bg-white hover:scale-110 transition-all duration-200 group/heart"
                      aria-label="Remove from wishlist"
                    >
                      <Heart className="w-5 h-5 text-red-500 fill-red-500 group-hover/heart:scale-110 transition-transform" />
                    </button>
                  </div>

                  {/* Discount Badge */}
                  {discount && (
                    <div className="absolute top-3 left-3 bg-red-500 text-white text-xs font-bold px-2.5 py-1.5 rounded-full shadow-lg">
                      {discount}% OFF
                    </div>
                  )}

                  {/* Quick Add Overlay */}
                  <div className="absolute inset-x-0 bottom-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                    <button className="w-full bg-gray-900 text-white py-3 rounded-xl font-medium text-sm flex items-center justify-center gap-2 hover:bg-gray-800 active:scale-95 transition-all shadow-lg">
                      <ShoppingBag className="w-4 h-4" />
                      Add to Cart
                    </button>
                  </div>
                </div>

                {/* Product Details */}
                <div className="p-4">
                  <Link to={`/product/${item._id}`} className="block group/link">
                    <h3 className="font-medium text-gray-900 line-clamp-2 text-sm leading-snug group-hover/link:text-gray-600 transition-colors">
                      {item.name}
                    </h3>
                  </Link>

                  <div className="mt-3 flex items-baseline gap-2">
                    <span className="text-lg font-bold text-gray-900">₹{item.price}</span>
                    {item.mrp && item.mrp > item.price && (
                      <span className="text-sm text-gray-400 line-through">₹{item.mrp}</span>
                    )}
                  </div>

                  {/* Mobile Add to Cart (visible only on small screens) */}
                  <button className="mt-3 w-full sm:hidden bg-gray-100 text-gray-900 py-2.5 rounded-lg font-medium text-sm flex items-center justify-center gap-2 active:bg-gray-200 transition-colors">
                    <ShoppingBag className="w-4 h-4" />
                    Add to Cart
                  </button>
                </div>

                {/* Desktop Remove Button (subtle) */}
                <button
                  onClick={() => handleRemove(item._id)}
                  className="absolute top-3 left-3 opacity-0 group-hover:opacity-100 p-2 bg-white/90 backdrop-blur-sm rounded-full shadow-md hover:bg-red-50 hover:text-red-600 transition-all duration-200"
                  aria-label="Remove item"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="mt-12 text-center">
          <Link 
            to="/" 
            className="inline-flex items-center gap-2 text-gray-600 hover:text-gray-900 font-medium transition-colors group"
          >
            Continue exploring
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>
    </main>
  );
};

export default Wishlist;