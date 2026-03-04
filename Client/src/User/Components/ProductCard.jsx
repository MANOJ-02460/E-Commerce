import { useState } from "react";
import { Link } from "react-router-dom";
import { Heart, ShoppingBag, Star } from "lucide-react";
import toast from "react-hot-toast";
import { useCart } from "./Cartcontext";
import { useWishlist } from "./WishlistContext";

/**
 * Premium Product Card Component
 * @param {Object} product - The product data object
 */
const ProductCard = ({ product }) => {
    const [isHovered, setIsHovered] = useState(false);
    const { addToCart } = useCart();
    const { wishlistItems, addToWishlist, removeFromWishlist } = useWishlist();

    // Normalize product data (handling different API response formats)
    const id = product._id;
    const name = product.name || product.title;
    const image = product.images?.[0] || product.image || "/placeholder.png";
    const price = product.price || 0;
    const mrp = product.mrp || product.originalPrice || price;
    const discountPercent = product.discountPercent || (mrp > price ? Math.round((1 - price / mrp) * 100) : 0);
    const rating = product.rating || 4.5;
    const reviews = product.reviews || 0;
    const isNew = product.isNew || false;

    const isWishlisted = wishlistItems.some((item) => item._id === id);

    const handleWishlist = (e) => {
        e.preventDefault();
        e.stopPropagation();
        if (isWishlisted) {
            removeFromWishlist(id);
            toast.success("Removed from wishlist");
        } else {
            addToWishlist(product);
            toast.success("Added to wishlist ❤️");
        }
    };

    const handleAddToCart = (e) => {
        e.preventDefault();
        e.stopPropagation();
        addToCart(product);
        toast.success("Added to cart! 🛍️");
    };

    return (
        <Link
            to={`/product/${id}`}
            className="group block"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
        >
            <div className="bg-white rounded-2xl overflow-hidden border border-gray-100 hover:shadow-2xl hover:shadow-black/5 transition-all duration-500 hover:-translate-y-1">
                {/* Image Container */}
                <div className="relative aspect-[3/4] overflow-hidden bg-gray-50">
                    <img
                        src={image}
                        alt={name}
                        className={`w-full h-full object-cover transition-transform duration-1000 ease-out ${isHovered ? "scale-110" : "scale-100"
                            }`}
                    />

                    {/* Overlay Gradient */}
                    <div className={`absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />

                    {/* Badges */}
                    <div className="absolute top-4 left-4 flex flex-col gap-2 z-10">
                        {isNew && (
                            <span className="px-3 py-1 bg-gray-950 text-white text-[10px] font-black rounded-full uppercase tracking-widest shadow-lg">
                                New
                            </span>
                        )}
                        {discountPercent > 0 && (
                            <span className="px-3 py-1 bg-yellow-400 text-gray-950 text-[10px] font-black rounded-full uppercase tracking-widest shadow-lg">
                                {discountPercent}% OFF
                            </span>
                        )}
                    </div>

                    {/* Wishlist Button */}
                    <button
                        onClick={handleWishlist}
                        className={`absolute top-4 right-4 w-9 h-9 rounded-full flex items-center justify-center transition-all duration-300 z-10 ${isWishlisted
                                ? "bg-red-500 text-white shadow-red-200"
                                : "bg-white/90 text-gray-900 hover:bg-white shadow-sm"
                            } shadow-lg hover:scale-110 active:scale-95`}
                    >
                        <Heart className={`w-4 h-4 ${isWishlisted ? "fill-current" : ""}`} />
                    </button>

                    {/* Quick Add Button */}
                    <div className={`absolute inset-x-4 bottom-4 transition-all duration-500 transform z-10 ${isHovered ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
                        }`}>
                        <button
                            onClick={handleAddToCart}
                            className="w-full bg-gray-900 text-white font-bold py-3.5 rounded-xl shadow-xl hover:bg-yellow-400 hover:text-gray-950 transition-all duration-300 flex items-center justify-center gap-2 group/btn active:scale-[0.98]"
                        >
                            <ShoppingBag className="w-4 h-4 transition-transform group-hover/btn:-translate-y-0.5" />
                            <span className="text-xs uppercase tracking-widest">Add to Cart</span>
                        </button>
                    </div>
                </div>

                {/* Content */}
                <div className="p-5">
                    <div className="flex items-center gap-1 mb-2.5">
                        {[...Array(5)].map((_, i) => (
                            <Star
                                key={i}
                                className={`w-3 h-3 ${i < Math.floor(rating)
                                        ? "fill-yellow-400 text-yellow-400"
                                        : "text-gray-200"
                                    }`}
                            />
                        ))}
                        <span className="text-[12px] font-bold text-gray-400 ml-1 uppercase tracking-tighter">
                            ({reviews})
                        </span>
                    </div>

                    <h3 className="text-sm font-bold text-gray-900 mb-3 line-clamp-1 group-hover:text-yellow-600 transition-colors">
                        {name}
                    </h3>

                    <div className="flex items-baseline gap-2.5">
                        <span className="text-lg font-black text-gray-950">₹{price.toLocaleString()}</span>
                        {mrp > price && (
                            <span className="text-xs text-gray-400 line-through decoration-gray-300 font-medium tracking-tight">
                                ₹{mrp.toLocaleString()}
                            </span>
                        )}
                    </div>
                </div>
            </div>
        </Link>
    );
};

export default ProductCard;
