import { useEffect, useState, useRef, useMemo } from "react";
import { useParams, useNavigate, useLocation, Link } from "react-router-dom";
import { useCart } from "../Cartcontext";
import toast, { Toaster } from "react-hot-toast";
import {
  Heart,
  Share2,
  Truck,
  ShieldCheck,
  RotateCcw,
  ChevronRight,
  Minus,
  Plus,
  Check,
  Info,
  Star,
  ShoppingBag,
  ShoppingCart,
  Hash,
  Tag,
  Layers,
} from "lucide-react";
import Breadcrumb from "../Breadcrumb";
import { useWishlist } from "../WishlistContext";
import SimilarProducts from "./SimilarProducts";


const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const { addToCart } = useCart();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedSize, setSelectedSize] = useState("");
  const [selectedColor, setSelectedColor] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [showSizeGuide, setShowSizeGuide] = useState(false);
  const [similarProducts, setSimilarProducts] = useState([]);

  // ─── Review State ──────────────────────────────────────
  const [reviews, setReviews] = useState([]);
  const [reviewPage, setReviewPage] = useState(1);
  const [reviewPages, setReviewPages] = useState(1);
  const [reviewTotal, setReviewTotal] = useState(0);
  const [reviewsLoading, setReviewsLoading] = useState(false);
  const [reviewRating, setReviewRating] = useState(0);
  const [reviewHover, setReviewHover] = useState(0);
  const [reviewComment, setReviewComment] = useState("");
  const [submittingReview, setSubmittingReview] = useState(false);
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [reviewName, setReviewName] = useState("");
  const [reviewEmail, setReviewEmail] = useState("");

  const imageRef = useRef(null);
  const reviewSectionRef = useRef(null);

  const [openAccordion, setOpenAccordion] = useState(null);


  // ─── Fetch Reviews ─────────────────────────────────────
  const fetchReviews = async (page = 1, append = false) => {
    try {
      setReviewsLoading(true);
      const res = await fetch(
        `http://127.0.0.1:3000/api/review/${id}?page=${page}`
      );
      const data = await res.json();
      if (data.success) {
        setReviews((prev) =>
          append ? [...prev, ...(data.reviews || [])] : data.reviews || []
        );
        setReviewPages(data.pages || 1);
        setReviewTotal(data.total || 0);
        setReviewPage(page);
      }
    } catch (error) {
      console.error("Failed to load reviews", error);
    } finally {
      setReviewsLoading(false);
    }
  };

  useEffect(() => {
    if (showReviewForm) {
      const storedUser = localStorage.getItem("user");
      if (storedUser) {
        const user = JSON.parse(storedUser);
        setReviewName(user.username || "");
        setReviewEmail(user.email || "");
      }
    }
  }, [showReviewForm]);

  // ─── Submit Review ─────────────────────────────────────
  const handleSubmitReview = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem("token");
    if (!token) {
      toast.error("Please login to write a review");
      navigate("/login", { state: { from: location.pathname } });
      return;
    }
    if (reviewRating === 0) {
      toast.error("Please select a rating");
      return;
    }
    if (!reviewComment.trim()) {
      toast.error("Please write a comment");
      return;
    }

    try {
      setSubmittingReview(true);
      const res = await fetch(`http://127.0.0.1:3000/api/review/${id}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ rating: reviewRating, comment: reviewComment }),
      });
      const data = await res.json();
      if (!res.ok) {
        toast.error(data.message || "Failed to submit review");
        return;
      }
      toast.success("Review submitted successfully! 🎉");
      setReviewRating(0);
      setReviewComment("");
      setShowReviewForm(false);
      fetchReviews(1);
    } catch (error) {
      toast.error("Something went wrong");
    } finally {
      setSubmittingReview(false);
    }
  };

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await fetch(
          `http://127.0.0.1:3000/api/products/${id}`,
          { cache: "no-store" }
        );

        if (!res.ok) {
          setProduct(null);
          return;
        }

        const data = await res.json();
        console.log("Product API Response:", data);

        // ✅ If backend returns product directly
        if (data._id) {
          setProduct(data);
        }
        // ✅ If backend returns wrapped response
        else if (data.success && data.data) {
          setProduct(data.data);
        } else {
          setProduct(null);
        }

      } catch (error) {
        console.error("Failed to load product", error);
        setProduct(null);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
    fetchReviews(1);
  }, [id]);

  // ✅ Auto-select first available size and color when product is loaded
  useEffect(() => {
    if (product) {
      if (product.sizes?.length > 0 && !selectedSize) {
        setSelectedSize(product.sizes[0]);
      }
      if (product.colors?.length > 0 && !selectedColor) {
        setSelectedColor(product.colors[0]);
      }
    }
  }, [product]);


  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === "Escape") {
        setShowReviewForm(false);
      }
    };

    if (showReviewForm) {
      window.addEventListener("keydown", handleEsc);
    }

    return () => {
      window.removeEventListener("keydown", handleEsc);
    };
  }, [showReviewForm]);

  const calculateDiscount = (original, current) => {
    return Math.round(((original - current) / original) * 100);
  };

  const handleAddToCart = () => {
    const user = JSON.parse(localStorage.getItem("user"));

    if (!user) {
      toast.error("Please login to add items to cart");
      navigate("/login", {
        state: { from: location.pathname },
      });
      return;
    }

    if (!selectedSize) {
      toast.error("Please select a size", { icon: "📏" });
      return;
    }

    addToCart({
      ...product,
      selectedSize,
      selectedColor,
      quantity,
    });

    toast.success("Added to cart successfully!", {
      icon: "🛍️",
    });
  };


  const handleBuyNow = () => {
    const user = JSON.parse(localStorage.getItem("user"));

    if (!user) {
      toast.error("Login required to continue");
      navigate("/login", {
        state: { from: "/checkout" },
      });
      return;
    }

    if (!selectedSize) {
      toast.error("Please select a size", { icon: "📏" });
      return;
    }

    addToCart({
      ...product,
      selectedSize,
      selectedColor,
      quantity,
    });

    navigate("/checkout");
  };

  const { addToWishlist, removeFromWishlist, wishlistItems } = useWishlist();

  const isWishlisted = wishlistItems.some(item => item._id === product?._id);

  const toggleWishlist = () => {
    if (!product) return;

    if (isWishlisted) {
      removeFromWishlist(product._id);
      toast.success("Removed from wishlist", { icon: "💔" });
    } else {
      addToWishlist(product);
      toast.success("Added to wishlist", { icon: "❤️" });
    }
  };


  const shareProduct = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: product.name,
          text: `Check out ${product.name} on The Fashion Spot!`,
          url: window.location.href,
        });
      } catch (err) {
        console.log("Share cancelled");
      }
    } else {
      navigator.clipboard.writeText(window.location.href);
      toast.success("Link copied to clipboard!");
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-white ">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16">
          <div className="animate-pulse">
            <div className="h-4 bg-gray-200 rounded w-1/3 mb-8" />
            <div className="grid md:grid-cols-2 gap-12">
              <div className="aspect-square bg-gray-200 rounded-2xl" />
              <div className="space-y-4">
                <div className="h-8 bg-gray-200 rounded w-3/4" />
                <div className="h-6 bg-gray-200 rounded w-1/4" />
                <div className="h-4 bg-gray-200 rounded w-1/2" />
                <div className="h-12 bg-gray-200 rounded w-full mt-8" />
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Product Not Found</h2>
          <p className="text-gray-500 mb-6">The product you're looking for doesn't exist.</p>
          <Link to="/" className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-700 font-medium">
            Continue Shopping <ChevronRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    );
  }

  const originalPrice = product.mrp;
  const discount = product.discountPercent;
  // const discount = calculateDiscount(originalPrice, product.price);
  const isLowStock = product.stock && product.stock < 10;

  return (
    <main className="min-h-screen bg-[#FDFDFD]">
      <Toaster position="bottom-right" />

      {/* Breadcrumb Section */}
      {/* <div className="bg-white border-b border-gray-100/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5">
          <Breadcrumb
            items={[
              { label: "Home", href: "/" },
              { label: product.category || "Shop", href: `/category/${product.category}` },
              { label: product.subcategoryId?.name || "Subcategory", href: `/category/${product.subcategoryId?.slug || product.category}` },
              { label: product.name, href: "#" }
            ]}
          />
        </div>
      </div> */}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 pb-16">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">

          {/* LEFT COLUMN - Images */}
          <div className="lg:sticky lg:top-24 lg:h-fit space-y-4">
            {/* Main Image with Zoom */}
            <div
              className="relative aspect-square bg-white rounded-2xl overflow-hidden group shadow-2xl shadow-black/5 border border-gray-100/80 transition-shadow duration-500 hover:shadow-black/10"
              ref={imageRef}
            >
              <img
                src={product.images?.[selectedImage] || "/placeholder.png"}
                alt={product.name}
                className="w-full min-h-[500px] object-cover"
              />

              {/* Badges */}
              {/* <div className="absolute top-4 left-4 flex flex-col gap-2">
                {discount > 0 && (
                  <span className="px-3 py-1.5 bg-red-500 text-white text-sm font-bold rounded-full">
                    {discount}% OFF
                  </span>
                )}
                {product.isNew && (
                  <span className="px-3 py-1.5 bg-black text-white text-sm font-bold rounded-full">
                    NEW
                  </span>
                )}
                {isLowStock && (
                  <span className="px-3 py-1.5 bg-orange-500 text-white text-sm font-bold rounded-full">
                    LOW STOCK
                  </span>
                )}
              </div> */}

              {/* Image Actions */}
              <div className="absolute top-4 right-4 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                <button
                  onClick={toggleWishlist}
                  className={`w-10 h-10 rounded-full flex items-center justify-center shadow-lg transition-all ${isWishlisted ? "bg-red-500 text-white" : "bg-white text-gray-700 hover:bg-gray-50"
                    }`}
                >
                  <Heart className={`w-5 h-5 ${isWishlisted ? "fill-current" : ""}`} />
                </button>
                <button
                  onClick={shareProduct}
                  className="w-10 h-10 rounded-full bg-white text-gray-700 flex items-center justify-center shadow-lg hover:bg-gray-50 transition-all"
                >
                  <Share2 className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Thumbnail Gallery */}
            {product.images?.length > 1 && (
              <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
                {product.images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setSelectedImage(idx)}
                    className={`relative flex-shrink-0 w-20 h-20 rounded-xl overflow-hidden border transition-all duration-300 ${selectedImage === idx ? "border-gray-950 shadow-md shadow-black/5 ring-1 ring-gray-950" : "border-gray-100 hover:border-gray-300 hover:shadow-sm"
                      }`}
                  >
                    <img src={img} alt={`${product.name} ${idx + 1}`} className="w-full h-full object-cover" />
                    {selectedImage === idx && (
                      <div className="absolute inset-0 bg-black/10" />
                    )}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* RIGHT COLUMN - Product Info */}
          <div className="space-y-6">

            <div>
              <div className="space-y-1 mb-3">
                <span className="text-[12px] text-yellow-500 tracking-wider bg-yellow-50rounded-md">
                  {product.subcategoryId.name || "Exclusive Collection"}
                </span>
                <h2 className="text-sm sm:text-4xl font-bold text-gray-950 tracking-tight font-inter">
                  {product.name}
                </h2>
                <p className="text-gray-900 text-sm mt-2">{product.description}</p>
              </div>

              {/* Rating */}
              <div className="flex items-center gap-3 mb-4">
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <svg
                      key={i}
                      className={`w-5 h-5 ${i < Math.floor(product.rating || 0) ? "text-yellow-400 fill-yellow-400" : "text-gray-300"}`}
                      viewBox="0 0 20 20"
                    >
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                  <span className="text-sm text-gray-600 ml-1">{product.rating ? product.rating.toFixed(1) : "0.0"}</span>
                </div>
                <span className="text-gray-300">|</span>
                <span className="text-sm text-gray-600">{product.numReviews || 0} Reviews</span>
              </div>
            </div>

            <div className="bg-white   space-y-3 relative overflow-hidden group">
              {/* Subtle background flair */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-yellow-400/5 rounded-full -mr-16 -mt-16 blur-3xl group-hover:bg-yellow-400/10 transition-colors duration-500" />
              <div className="space-y-2 relative z-10">
                {product.mrp > product.price && (
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-black text-yellow-600 uppercase tracking-[0.2em] bg-yellow-50 px-2.5 py-1 rounded-lg">Best Price Guarantee</span>
                  </div>
                )}

                <div className="flex items-baseline gap-4 flex-wrap">

                  <span className="text-2xl font-bold text-[25px] text-gray-900 tracking-tight flex items-baseline gap-1">
                    <span className="text-2xl font-semibold">₹</span>
                    {product.price?.toLocaleString("en-IN") || 0}
                  </span>

                  {product.mrp > product.price && (
                    <div className="flex items-center gap-3">
                      <span className="text-xl text-gray-900 line-through decoration-gray-900 font-medium tracking-tighter">
                        ₹{" "}{product.mrp?.toLocaleString() || 0}
                      </span>
                      <span className="px-3 py-1.5 bg-yellow-500 text-white text-[12px] font-medium rounded-sm uppercase tracking-widest">
                        -{product.discountPercent}% OFF
                      </span>
                    </div>
                  )}
                </div>
              </div>

              <div className="flex items-center justify-between gap-4 border-t border-gray-100 pt-4 relative z-10">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-2xl bg-gray-50 flex items-center justify-center border border-gray-100 group-hover:border-green-100 group-hover:bg-green-50 transition-colors">
                    <ShieldCheck className="w-5 h-5 text-gray-400 group-hover:text-green-600" />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[10px] font-black text-gray-950 uppercase tracking-[0.2em]">Secure Transaction</span>
                    <span className="text-[9px] font-bold text-gray-400 uppercase tracking-widest leading-none mt-1">Inclusive of all taxes</span>
                  </div>
                </div>

                {product.stock > 0 && (
                  <div className="flex items-center gap-2 px-3 py-2 bg-gray-50 rounded-xl border border-gray-100">
                    <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
                    <span className="text-[9px] font-black text-gray-600 uppercase tracking-widest">In Stock</span>
                  </div>
                )}
              </div>
            </div>


            {/* Color Selection */}
            {product.colors?.length > 0 && (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-black text-gray-400 uppercase tracking-widest text-[11px]">
                    Select Color: <span className="text-gray-900 ml-1">{selectedColor}</span>
                  </h3>
                </div>
                <div className="flex flex-wrap gap-4">
                  {product.colors.map((color) => (
                    <button
                      key={color}
                      onClick={() => setSelectedColor(color)}
                      className={`group relative w-10 h-10 rounded-full transition-all duration-300 ${selectedColor === color
                        ? "ring-2 ring-gray-950 ring-offset-4 scale-110"
                        : "ring-1 ring-gray-100 hover:ring-gray-300"
                        }`}
                      style={{
                        backgroundColor: color.toLowerCase() === 'white' ? '#FFFFFF' : color.toLowerCase(),
                        border: color.toLowerCase() === 'white' ? '1px solid #E5E7EB' : 'none'
                      }}
                      title={color}
                    >
                      {selectedColor === color && (
                        <div className={`absolute inset-0 flex items-center justify-center ${['white', 'yellow', 'beige'].includes(color.toLowerCase()) ? 'text-gray-950' : 'text-white'}`}>
                          <Check className="w-4 h-4" />
                        </div>
                      )}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Size Selection */}
            {product.sizes?.length > 0 && (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-base font-black text-gray-900 uppercase tracking-widest text-[12px]">
                    Select Size: <span className="text-gray-900 font-bold ml-1">{selectedSize}</span>
                  </h3>
                  <button
                    onClick={() => setShowSizeGuide(!showSizeGuide)}
                    className="text-[10px] font-black text-gray-900 uppercase tracking-widest flex items-center gap-1.5 transition-colors pb-1"
                  >
                    Size Guide
                  </button>
                </div>

                {/* Size Guide Inline Card */}
                {showSizeGuide && (
                  <div className="p-6 bg-gray-50 rounded-3xl border border-gray-100 shadow-sm space-y-4 animate-in fade-in slide-in-from-top-2 duration-500">
                    <div className="flex items-center justify-between border-b border-gray-200/50 pb-3">
                      <span className="font-black text-gray-400 text-[10px] uppercase tracking-widest">Measurements (Inches)</span>
                      <button onClick={() => setShowSizeGuide(false)} className="text-gray-400 hover:text-gray-950 transition-colors">
                        <Minus className="w-4 h-4" />
                      </button>
                    </div>
                    <div className="grid grid-cols-4 gap-4 text-center">
                      {['Size', 'Chest', 'Waist', 'Length'].map(h => (
                        <div key={h} className="text-[10px] font-black text-gray-400 uppercase tracking-widest">{h}</div>
                      ))}
                      {product.sizes.map((size, i) => (
                        <div key={size} className="contents">
                          <div className="py-2 text-xs font-black text-gray-900">{size}</div>
                          <div className="py-2 text-xs text-gray-600 font-bold tabular-nums">{36 + i * 2}</div>
                          <div className="py-2 text-xs text-gray-600 font-bold tabular-nums">{30 + i * 2}</div>
                          <div className="py-2 text-xs text-gray-600 font-bold tabular-nums">{26 + i * 1}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <div className="flex flex-wrap gap-3">
                  {product.sizes.map((size) => {
                    const isOutOfStock = product.stock === 0;
                    const isSelected = selectedSize === size;

                    // Helpers for dynamic styling
                    const colorValue = selectedColor?.toLowerCase() || 'black';
                    const isLightColor = ['white', 'yellow', 'beige', 'lightgray'].includes(colorValue);

                    return (
                      <button
                        key={size}
                        onClick={() => !isOutOfStock && setSelectedSize(size)}
                        disabled={isOutOfStock}
                        style={isSelected ? {
                          borderColor: colorValue === 'white' ? '#111827' : colorValue,
                          backgroundColor: isLightColor ? '#F9FAFB' : `${colorValue}10`
                        } : {}}
                        className={`h-11 min-w-[3.0rem] px-3 flex items-center justify-center rounded-2xl border-2 transition-all duration-300 ${isSelected
                          ? "shadow-lg scale-105"
                          : "bg-white border-gray-100 text-gray-600 hover:border-gray-300"
                          } ${isOutOfStock ? "opacity-20 cursor-not-allowed border-dashed" : ""}`}
                      >
                        <span
                          className={`text-sm font-black transition-all ${isSelected ? "tracking-widest" : ""}`}
                          style={isSelected ? { color: colorValue === 'white' ? '#111827' : colorValue } : {}}
                        >
                          {size}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Quantity Selector */}
            <div className="space-y-4">
              <h3 className="text-sm font-black text-gray-900 uppercase tracking-widest text-[11px]">
                Quantity
              </h3>
              <div className="flex items-center gap-4">
                <div className="flex items-center bg-gray-50 ">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="w-6 h-6 flex items-center justify-center text-gray-400 hover:text-gray-900 hover:bg-white rounded-xl transition-all shadow-sm active:scale-90"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="w-12 text-center font-black text-gray-950 tabular-nums">{quantity}</span>
                  <button
                    onClick={() => setQuantity(Math.min(10, quantity + 1))}
                    className="w-6 h-6 flex items-center justify-center text-gray-400 hover:text-gray-900 hover:bg-white rounded-xl transition-all shadow-sm active:scale-90"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
                {isLowStock && (
                  <div className="flex items-center gap-2 px-3 py-1 bg-orange-50 text-orange-600 rounded-lg animate-pulse">
                    <span className="text-[10px] font-black uppercase tracking-widest">Only {product.stock} Left</span>
                  </div>
                )}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="pt-4 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <button
                  onClick={handleAddToCart}
                  className="group relative h-14 flex items-center justify-center gap-3 bg-black text-white rounded-2xl font-bold text-base hover:bg-black transition-all duration-300 shadow-xl shadow-black/10 active:scale-[0.98] cursor-pointer"
                >
                  <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity rounded-2xl" />
                  <ShoppingCart className="w-5 h-5 transition-transform fill-white" />
                  ADD TO CART
                </button>
                <button
                  onClick={handleBuyNow}
                  className="h-14 flex items-center justify-center gap-3 bg-yellow-500 text-white rounded-2xl font-bold text-base transition-all duration-300 shadow-xl active:scale-[0.98] cursor-pointer"
                >
                  BUY NOW
                  {/* <ChevronRight className="w-5 h-5" /> */}
                </button>
              </div>

              {/* Trust Badges */}
              <div className="grid grid-cols-3 gap-4 border-y border-gray-100 py-6">
                <div className="flex flex-col items-center text-center space-y-2 group">
                  <div className="w-12 h-12 rounded-2xl bg-gray-50 flex items-center justify-center group-hover:bg-blue-50 transition-colors">
                    <Truck className="w-6 h-6 text-gray-700 group-hover:text-blue-600" />
                  </div>
                  <span className="text-[10px] font-black text-gray-500 uppercase tracking-widest leading-none">Free Delivery</span>
                </div>
                <div className="flex flex-col items-center text-center space-y-2 group">
                  <div className="w-12 h-12 rounded-2xl bg-gray-50 flex items-center justify-center group-hover:bg-blue-50 transition-colors">
                    <ShieldCheck className="w-6 h-6 text-gray-700 group-hover:text-blue-600" />
                  </div>
                  <span className="text-[10px] font-black text-gray-500 uppercase tracking-widest leading-none">Secure Pay</span>
                </div>
                <div className="flex flex-col items-center text-center space-y-2 group">
                  <div className="w-12 h-12 rounded-2xl bg-gray-50 flex items-center justify-center group-hover:bg-blue-50 transition-colors">
                    <RotateCcw className="w-6 h-6 text-gray-700 group-hover:text-blue-600" />
                  </div>
                  <span className="text-[10px] font-black text-gray-500 uppercase tracking-widest leading-none">10 Days Returns</span>
                </div>
              </div>
            </div>

            {/* ================= PRODUCT DETAILS ACCORDION ================= */}
            <div className="pt-4 border-t border-gray-100">

              <h3 className="text-sm font-black text-gray-900 uppercase tracking-widest text-[12px] mb-4">
                Product Information
              </h3>

              {[
                {
                  key: "description",
                  title: "Product Description",
                  content: (
                    <p className="text-sm text-gray-900 leading-relaxed">
                      {product.description?.name ||
                        "Crafted with premium quality materials, designed for comfort and durability. Perfect for everyday wear and special occasions."}
                    </p>
                  ),
                },
                {
                  key: "details",
                  title: "Product Details",
                  content: (
                    <div className="space-y-3 text-sm text-gray-700">
                      <div className="flex justify-between">
                        <span className="text-gray-900">Category</span>
                        <span className="font-medium text-gray-900 capitalize">
                          {product.subcategoryId?.name}
                        </span>
                      </div>

                      <div className="flex justify-between">
                        <span className="text-gray-900">Fabric</span>
                        <span className="font-medium text-gray-900">
                          {product.fabric || "Cotton Blend"}
                        </span>
                      </div>

                      <div className="flex justify-between">
                        <span className="text-gray-900">Available Sizes</span>
                        <span className="font-medium text-gray-900">
                          {product.sizes?.join(", ") || "N/A"}
                        </span>
                      </div>

                      <div className="flex justify-between">
                        <span className="text-gray-900">Available Colors</span>
                        <span className="font-medium text-gray-900">
                          {product.colors?.join(", ") || "N/A"}
                        </span>
                      </div>
                    </div>
                  ),
                },

              ].map((item) => (
                <div key={item.key} className="border-b border-gray-100 last:border-none">

                  {/* Accordion Header */}
                  <button
                    onClick={() =>
                      setOpenAccordion(openAccordion === item.key ? null : item.key)
                    }
                    className="w-full flex items-center justify-between py-4 text-left"
                  >
                    <span className="font-semibold text-gray-900 text-sm">
                      {item.title}
                    </span>

                    <ChevronRight
                      className={`w-5 h-5 text-gray-900 transition-transform ${openAccordion === item.key ? "rotate-90" : ""
                        }`}
                    />
                  </button>

                  {/* Accordion Content */}
                  <div
                    className={`transition-all duration-300 overflow-hidden ${openAccordion === item.key
                      ? "max-h-96 pb-4 opacity-100"
                      : "max-h-0 opacity-0"
                      }`}
                  >
                    {item.content}
                  </div>
                </div>
              ))}
            </div>

            {/* Product Meta Card */}
            <div className="pt-6">
              <div className="bg-white rounded-3xl p-6 shadow-2xl shadow-black/5 border border-gray-100/80 space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* SKU Item */}
                  <div className="flex items-center gap-4 group/meta">
                    <div className="w-10 h-10 rounded-xl bg-gray-50 flex items-center justify-center border border-gray-100 group-hover/meta:border-gray-200 transition-colors">
                      <Hash className="w-5 h-5 text-gray-400 group-hover/meta:text-gray-950 transition-colors" />
                    </div>
                    <div className="flex flex-col">
                      <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Reference SKU</span>
                      <span className="text-sm font-bold text-gray-900 tabular-nums">PROD-{id?.slice(-6).toUpperCase()}</span>
                    </div>
                  </div>

                  {/* Category Item */}
                  <div className="flex items-center gap-4 group/meta">
                    <div className="w-10 h-10 rounded-xl bg-gray-50 flex items-center justify-center border border-gray-100 group-hover/meta:border-gray-200 transition-colors">
                      <Tag className="w-5 h-5 text-gray-400 group-hover/meta:text-gray-950 transition-colors" />
                    </div>
                    <div className="flex flex-col">
                      <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Category</span>
                      <span className="text-sm font-bold text-gray-900 capitalize">{product.subcategoryId?.name}</span>
                    </div>
                  </div>

                  {/* Fabric Item */}
                  {product.fabric && (
                    <div className="flex items-center gap-4 group/meta col-span-full border-t border-gray-50 pt-4">
                      <div className="w-10 h-10 rounded-xl bg-gray-50 flex items-center justify-center border border-gray-100 group-hover/meta:border-gray-200 transition-colors">
                        <Layers className="w-5 h-5 text-gray-400 group-hover/meta:text-gray-950 transition-colors" />
                      </div>
                      <div className="flex flex-col">
                        <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Fabric Material</span>
                        <span className="text-sm font-bold text-gray-900">{product.fabric}</span>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {similarProducts.length > 0 && (
        <section className="mt-20 border-t border-gray-100 bg-[#FAFAFA] pt-16 pb-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-end justify-between mb-8">
              <div>
                <span className="text-[10px] font-black text-blue-600 uppercase tracking-widest leading-none block mb-2">Curated for You</span>
                <h2 className="text-3xl font-black text-gray-900 tracking-tight">You May Also Like</h2>
              </div>
              <Link
                to={`/category/${product.subcategoryId?.slug}`}
                className="group flex items-center gap-2 text-sm font-bold text-gray-900 hover:text-blue-600 transition-colors"
              >
                Discover More
                <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 lg:gap-8">
              {similarProducts.slice(0, 4).map((item) => {
                const discount =
                  item.mrp > item.price
                    ? Math.round(((item.mrp - item.price) / item.mrp) * 100)
                    : 0;

                return (
                  <Link
                    key={item._id}
                    to={`/product/${item._id}`}
                    className="group bg-white rounded-3xl border border-gray-100 overflow-hidden hover:shadow-2xl hover:shadow-gray-200/50 transition-all duration-500"
                  >
                    <div className="relative aspect-[4/5] bg-gray-50 overflow-hidden">
                      <img
                        src={item.images?.[0] || "/placeholder.png"}
                        alt={item.name}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      />
                      {discount > 0 && (
                        <div className="absolute top-3 left-3 px-3 py-1 bg-white/90 backdrop-blur-sm shadow-sm rounded-xl">
                          <span className="text-[10px] font-black text-red-600 uppercase tracking-tighter">-{discount}%</span>
                        </div>
                      )}
                    </div>

                    <div className="p-5 space-y-2">
                      <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest leading-none mb-1">{item.category}</p>
                      <h3 className="font-bold text-gray-950 line-clamp-1 text-sm">{item.name}</h3>
                      <div className="flex items-center gap-2 pt-1">
                        <span className="font-black text-gray-950 text-base">₹{item.price.toLocaleString()}</span>
                        {item.mrp > item.price && (
                          <span className="text-xs text-gray-300 line-through font-medium">₹{item.mrp.toLocaleString()}</span>
                        )}
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>
      )}

  
      {/* Customer Reviews Section */}

      <section ref={reviewSectionRef} className="bg-white border-t border-gray-200 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="grid lg:grid-cols-3 gap-16">

            {/* ================= LEFT COLUMN ================= */}
            <div className="lg:col-span-1 space-y-8">

              {/* Rating Summary */}
              <div>
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">
                  Customer reviews
                </h2>

                <div className="flex items-center gap-3 mb-2">
                  <div className="flex gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-5 h-5 ${i < Math.round(product.rating || 0)
                          ? "text-yellow-400 fill-yellow-400"
                          : "text-gray-300"
                          }`}
                      />
                    ))}
                  </div>
                  <span className="text-lg font-medium">
                    {product.rating?.toFixed(1) || "0.0"} out of 5
                  </span>
                </div>

                <p className="text-sm text-gray-900 mb-6">
                  {reviewTotal} global ratings
                </p>

                {/* Rating Breakdown */}
                <div className="space-y-3">
                  {[5, 4, 3, 2, 1].map((star) => {
                    const count = reviews.filter(r => r.rating === star).length;
                    const percent = reviewTotal ? (count / reviewTotal) * 100 : 0;

                    return (
                      <div key={star} className="flex items-center gap-3 text-sm font-semibold">
                        <span className="w-12 text-gray-600 hover:none cursor-pointer">
                          {star} star
                        </span>

                        <div className="flex-1 bg-gray-200 h-3 rounded-sm overflow-hidden">
                          <div
                            className="bg-yellow-400 h-full"
                            style={{ width: `${percent}%` }}
                          />
                        </div>

                        <span className="w-10 text-right text-gray-600">
                          {Math.round(percent)}%
                        </span>
                      </div>
                    );
                  })}
                </div>

                <div className="pt-6 border-t mt-6">
                  <p className="text-sm font-medium mb-3">Review this product</p>
                  <p className="text-sm text-gray-500 mb-4">
                    Share your thoughts with other customers
                  </p>
                  <button
                    onClick={() => setShowReviewForm(true)}
                    className="w-full border border-yellow-300 rounded-2xl py-3 text-base font-semibold hover:bg-yellow-50 "
                  >
                    Write a product review
                  </button>
                </div>
              </div>
            </div>

            {/* ================= RIGHT COLUMN ================= */}
            <div className="lg:col-span-2 space-y-12">

              {/* Customers Say */}
              <div>
                <h3 className="text-xl font-semibold mb-3">Customers say</h3>
                <p className="text-sm text-gray-700 leading-relaxed">
                  Customers find the quality impressive and mention that the fit is comfortable.
                  Many reviews highlight good fabric and accurate color representation.
                </p>

              </div>

              {/* Reviews with Images */}
              {reviews.some(r => r.images?.length > 0) && (
                <div>
                  <div className="flex justify-between items-center mb-4">
                    <h3 className="text-lg font-semibold">
                      Reviews with images
                    </h3>
                    <button className="text-blue-600 text-sm hover:underline">
                      See all photos
                    </button>
                  </div>

                  <div className="flex gap-4 overflow-x-auto">
                    {reviews
                      .flatMap(r => r.images || [])
                      .slice(0, 8)
                      .map((img, idx) => (
                        <img
                          key={idx}
                          src={img}
                          alt="Review"
                          className="w-28 h-28 object-cover rounded-md border"
                        />
                      ))}
                  </div>
                </div>
              )}

              {/* Top Reviews */}
              <div>
                <h3 className="text-xl font-semibold mb-6">
                  Top reviews from India
                </h3>

                {reviews.map((review) => {
                  const initials =
                    review.user?.username
                      ?.split(" ")
                      .map(n => n[0])
                      .join("")
                      .toUpperCase() || "?";

                  return (
                    <div key={review._id}
                      className="border-b pb-3 mb-6">

                      {/* User */}
                      <div className="flex items-center gap-3 mb-2">
                        <div className="w-8 h-8 bg-gray-300 rounded-full flex items-center justify-center text-sm font-medium">
                          {initials}
                        </div>
                        <span className="text-sm font-medium">
                          {review.user?.username || "ks Customer"}
                        </span>
                      </div>

                      {/* Rating */}
                      <div className="flex items-center gap-2 mb-2">
                        <div className="flex gap-1">
                          {[...Array(5)].map((_, i) => (
                            <Star
                              key={i}
                              className={`w-4 h-4 ${i < review.rating
                                ? "text-yellow-400 fill-yellow-400"
                                : "text-gray-300"
                                }`}
                            />
                          ))}
                        </div>
                        <span className="font-semibold text-sm text-gray-950">
                          {review.rating === 5 ? "Excellent" :
                            review.rating === 4 ? "Very Good" :
                              review.rating === 3 ? "Good" :
                                review.rating === 2 ? "Poor" :
                                  "Disappointing"}
                        </span>
                      </div>

                      {/* Meta Info */}
                      <p className="text-xs text-gray-500 mb-2">
                        Reviewed on{" "}
                        {new Date(review.createdAt).toLocaleDateString()}
                      </p>

                      {/* Comment */}
                      <p className="text-sm font-semibold text-gray-800 leading-relaxed mb-4">
                        {review.comment}
                      </p>

                      {/* Images */}
                      {review.images?.length > 0 && (
                        <div className="flex gap-3 mb-4">
                          {review.images.map((img, i) => (
                            <img
                              key={i}
                              src={img}
                              alt="Review"
                              className="w-20 h-20 object-cover border rounded-md"
                            />
                          ))}
                        </div>
                      )}
                    </div>
                  );
                })}

                {/* Load More */}
                {reviewPage < reviewPages && (
                  <div className="text-center">
                    <button
                      onClick={() => fetchReviews(reviewPage + 1, true)}
                      className="border px-6 py-2 rounded-md hover:bg-gray-50"
                    >
                      See more reviews
                    </button>
                  </div>
                )}
              </div>

            </div>
          </div>
        </div>
      </section>


      {/* Similar Products Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SimilarProducts
          productId={product._id}
          subcategoryId={product.subcategoryId?._id || product.subcategoryId}
        />
      </div>


      {showReviewForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">

          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-black/40 backdrop-blur-sm"
            onClick={() => setShowReviewForm(false)}
          />

          {/* Modal */}
          <div className="relative bg-white w-full max-w-2xl mx-4 rounded-3xl shadow-2xl p-10 animate-in fade-in zoom-in-95 duration-200">

            {/* Title */}
            <h2 className="text-3xl font-semibold text-center text-gray-900 mb-6">
              Write A Review
            </h2>

            {/* Rating Section */}
            <div className="text-center mb-8">
              <p className="text-sm font-semibold text-gray-500 tracking-wide mb-4">
                SELECT YOUR RATING
              </p>
              <p className="text-xs font-bold text-yellow-500 uppercase tracking-[0.2em] mb-4">
                {reviewRating === 5 ? "Exceptional" :
                  reviewRating === 4 ? "Very Good" :
                    reviewRating === 3 ? "Good" :
                      reviewRating === 2 ? "Poor" :
                        reviewRating === 1 ? "Disappointing" : "Choose your experience"}
              </p>

              <div className="flex justify-center gap-4">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setReviewRating(star)}
                    onMouseEnter={() => setReviewHover(star)}
                    onMouseLeave={() => setReviewHover(0)}
                    className="transition-transform hover:scale-110"
                  >
                    <Star
                      className={`w-10 h-10 ${star <= (reviewHover || reviewRating)
                        ? "text-yellow-400 fill-yellow-400"
                        : "text-gray-300"
                        }`}
                    />
                  </button>
                ))}
              </div>
            </div>

            {/* Review Textarea */}
            <div className="space-y-5">

              <textarea
                rows={5}
                value={reviewComment}
                onChange={(e) => setReviewComment(e.target.value)}
                placeholder="Enter your review here"
                className="w-full px-5 py-4 bg-gray-100 rounded-2xl border border-transparent focus:border-gray-400 focus:bg-white outline-none text-sm"
              />

              <input
                type="email"
                value={reviewEmail}
                readOnly
                placeholder="Enter your email address here"
                className="w-full px-5 py-4 bg-gray-50 rounded-2xl border border-transparent outline-none text-sm text-gray-500 cursor-not-allowed"
              />

              <input
                type="text"
                value={reviewName}
                readOnly
                placeholder="Enter your name here"
                className="w-full px-5 py-4 bg-gray-50 rounded-2xl border border-transparent outline-none text-sm text-gray-500 cursor-not-allowed"
              />
            </div>

            {/* Buttons */}
            <div className="flex gap-6 mt-10">
              <button
                onClick={() => setShowReviewForm(false)}
                className="flex-1 py-3 rounded-2xl border border-gray-300 text-white-800 font-semibold hover:bg-black hover:text-white transition"
              >
                Cancel
              </button>

              <button
                onClick={handleSubmitReview}
                disabled={!reviewRating || !reviewComment}
                className="flex-1 py-3 rounded-2xl bg-yellow-400 text-white font-semibold hover:bg-yellow-500 transition"
              >
                Submit
              </button>
            </div>

          </div>
        </div>
      )}
    </main>
  );
};

export default ProductDetails;