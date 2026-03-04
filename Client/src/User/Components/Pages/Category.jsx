import { useEffect, useState, useCallback } from "react";
import { useParams, Link } from "react-router-dom";
import {
  Search,
  X,
  ChevronDown,
  SlidersHorizontal,
  Grid3X3,
  LayoutList,
  Heart,
  ShoppingBag,
  Star,
  Filter
} from "lucide-react";
import { useCart } from "../Cartcontext";
import toast, { Toaster } from "react-hot-toast";
import Breadcrumb from "../Breadcrumb";
import ProductCard from "../ProductCard";
// import { Toaster } from "react-hot-toast";
import { useWishlist } from "../WishlistContext";

// Color options with hex codes for visual swatches
const colorOptions = [
  { name: "Black", hex: "#000000" },
  { name: "White", hex: "#FFFFFF" },
  { name: "Navy", hex: "#1e3a8a" },
  { name: "Gray", hex: "#6b7280" },
  { name: "Blue", hex: "#3b82f6" },
  { name: "Red", hex: "#ef4444" },
  { name: "Green", hex: "#22c55e" },
  { name: "Yellow", hex: "#eab308" },
  { name: "Pink", hex: "#ec4899" },
  { name: "Beige", hex: "#d4c4b5" },
];

const sizeOptions = ["XS", "S", "M", "L", "XL", "XXL"];
const fabricOptions = ["Cotton", "Polyester", "Linen", "Silk", "Wool", "Denim"];

const Category = () => {
  const { slug } = useParams();
  const { addToCart } = useCart();

  const { wishlistItems, addToWishlist, removeFromWishlist } = useWishlist();

  const isWishlisted = (productId) =>
    wishlistItems.some((item) => item._id === productId);

  const categoryName = slug?.replace(/-/g, " ") || "Category";
  const formattedTitle =
    categoryName.charAt(0).toUpperCase() + categoryName.slice(1);

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);
  const [viewMode, setViewMode] = useState("grid"); // grid or list
  const [sortBy, setSortBy] = useState("featured");

  // Filter states
  const [searchQuery, setSearchQuery] = useState("");
  const [priceRange, setPriceRange] = useState([0, 30000]);
  const [selectedColors, setSelectedColors] = useState([]);
  const [selectedSizes, setSelectedSizes] = useState([]);
  const [selectedFabrics, setSelectedFabrics] = useState([]);
  const [isFiltersDirty, setIsFiltersDirty] = useState(false);

  // Active filters count
  const activeFiltersCount = selectedColors.length + selectedSizes.length + selectedFabrics.length +
    (priceRange[1] !== 30000 ? 1 : 0) + (searchQuery ? 1 : 0);



  useEffect(() => {
    if (!slug) return;

    const fetchProducts = async () => {
      setLoading(true);

      try {
        const res = await fetch(
          "https://fashion-spot.onrender.com/api/products"
        );
        const data = await res.json();

        if (!data.success) {
          setProducts([]);
          return;
        }

        const formattedSlug = slug
          ?.replace(/-/g, " ")
          ?.toLowerCase()
          ?.trim();

        // 🔥 FILTER DIRECTLY FROM PRODUCTS
        const filtered = data.data.filter((product) => {
          const subName = product?.subcategoryId?.name
            ?.toLowerCase()
            ?.trim();

          return subName === formattedSlug;
        });

        setProducts(filtered);

      } catch (error) {
        console.error(error);
        setProducts([]);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [slug]);

  // Check if filters are dirty
  useEffect(() => {
    const hasActiveFilters = selectedColors.length > 0 || selectedSizes.length > 0 ||
      selectedFabrics.length > 0 || priceRange[1] !== 5000 || searchQuery !== "";
    setIsFiltersDirty(hasActiveFilters);
  }, [selectedColors, selectedSizes, selectedFabrics, priceRange, searchQuery]);

  // Filter logic
  // 🔥 Filter by category slug (based on subcategory name)
  // Normalize slug once
  const filteredProducts = products.filter((product) => {
    const name = (product?.name || "").toLowerCase();
    const price = Number(product?.price) || 0;

    if (searchQuery && !name.includes(searchQuery.toLowerCase())) {
      return false;
    }

    if (price < priceRange[0] || price > priceRange[1]) {
      return false;
    }

    if (selectedColors.length > 0) {
      const productColors = (product?.colors || []).map(c =>
        c.toLowerCase()
      );
      if (!selectedColors.some(c =>
        productColors.includes(c.toLowerCase())
      )) {
        return false;
      }
    }

    if (selectedSizes.length > 0) {
      const productSizes = (product?.sizes || []).map(s =>
        s.toUpperCase()
      );
      if (!selectedSizes.some(s =>
        productSizes.includes(s.toUpperCase())
      )) {
        return false;
      }
    }

    return true;
  });

  // Sort products
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    switch (sortBy) {
      case "price-low":
        return a.price - b.price;
      case "price-high":
        return b.price - a.price;
      case "rating":
        return (b.rating || 0) - (a.rating || 0);
      case "newest":
        return new Date(b.timestamp) - new Date(a.timestamp);
      default:
        return 0;
    }
  });

  const clearAllFilters = () => {
    setSearchQuery("");
    setPriceRange([0, 30000]);
    setSelectedColors([]);
    setSelectedSizes([]);
    setSelectedFabrics([]);
  };

  const toggleColor = (color) => {
    setSelectedColors(prev =>
      prev.includes(color)
        ? prev.filter(c => c !== color)
        : [...prev, color]
    );
  };

  const toggleSize = (size) => {
    setSelectedSizes(prev =>
      prev.includes(size)
        ? prev.filter(s => s !== size)
        : [...prev, size]
    );
  };

  const toggleFabric = (fabric) => {
    setSelectedFabrics(prev =>
      prev.includes(fabric)
        ? prev.filter(f => f !== fabric)
        : [...prev, fabric]
    );
  };

  const handleAddToCart = (e, product) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product);
    toast.success("Added to cart!", {
      icon: "🛍️",
      style: {
        borderRadius: "12px",
        background: "#333",
        color: "#fff",
      },
    });
  };

  const FilterSection = ({ title, children, defaultOpen = true }) => {
    const [isOpen, setIsOpen] = useState(defaultOpen);
    return (
      <div className="border-b border-gray-100 last:border-0">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="w-full flex items-center justify-between py-4 text-sm font-semibold text-gray-900 hover:text-gray-600 transition-colors"
        >
          {title}
          <ChevronDown
            className={`w-4 h-4 transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
          />
        </button>
        {isOpen && <div className="pb-4">{children}</div>}
      </div>
    );
  };

  return (
    <main className="bg-gray-50 min-h-screen">
      <Toaster position="bottom-right" />

      {/* Breadcrumb & Header */}
      <div className="bg-white border-b border-gray-200 sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="py-4">
            <Breadcrumb />
          </div>
        </div>
      </div>

      {/* Page Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <h1 className="text-3xl md:text-4xl font-bold text-gray-900 capitalize">
                {formattedTitle}
              </h1>
              <p className="text-gray-500 mt-2 text-sm md:text-base">
                Discover {filteredProducts.length} premium {categoryName} styles curated for you
              </p>
            </div>

            {/* Mobile Filter Toggle */}
            <button
              onClick={() => setIsMobileFilterOpen(true)}
              className="md:hidden flex items-center gap-2 px-4 py-2 bg-gray-900 text-white rounded-lg font-medium"
            >
              <Filter className="w-4 h-4" />
              Filters {activeFiltersCount > 0 && `(${activeFiltersCount})`}
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex gap-8">
          {/* Desktop Sidebar Filters */}
          <aside className="hidden md:block w-64 flex-shrink-0">
            <div className="sticky top-24 space-y-2">
              {/* Filter Header */}
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                  <SlidersHorizontal className="w-5 h-5" />
                  Filters
                </h2>
                {isFiltersDirty && (
                  <button
                    onClick={clearAllFilters}
                    className="text-sm text-blue-600 hover:text-blue-700 font-medium"
                  >
                    Clear all
                  </button>
                )}
              </div>

              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-5 space-y-1">
                {/* Search */}
                <FilterSection title="Search">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input
                      type="text"
                      placeholder={`Search in ${categoryName}...`}
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="w-full pl-9 pr-8 py-2.5 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:border-transparent transition-all"
                    />
                    {searchQuery && (
                      <button
                        onClick={() => setSearchQuery("")}
                        className="absolute right-3 top-1/2 -translate-y-1/2"
                      >
                        <X className="w-4 h-4 text-gray-400 hover:text-gray-600" />
                      </button>
                    )}
                  </div>
                </FilterSection>

                {/* Price Range */}
                <FilterSection title="Price Range">
                  <div className="space-y-4">
                    <div className="flex items-center gap-2">
                      <input
                        type="number"
                        value={priceRange[0]}
                        onChange={(e) => setPriceRange([Number(e.target.value), priceRange[1]])}
                        className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm"
                        placeholder="Min"
                      />
                      <span className="text-gray-400">-</span>
                      <input
                        type="number"
                        value={priceRange[1]}
                        onChange={(e) => setPriceRange([priceRange[0], Number(e.target.value)])}
                        className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm"
                        placeholder="Max"
                      />
                    </div>
                    <input
                      type="range"
                      min="0"
                      max="30000"
                      step="100"
                      value={priceRange[1]}
                      onChange={(e) => setPriceRange([priceRange[0], Number(e.target.value)])}
                      className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-yellow-400"
                    />
                    <div className="flex justify-between text-xs text-gray-500 font-medium">
                      <span>₹{priceRange[0]}</span>
                      <span>₹{priceRange[1]}</span>
                    </div>
                  </div>
                </FilterSection>

                {/* Colors */}
                <FilterSection title="Colors">
                  <div className="grid grid-cols-5 gap-2">
                    {colorOptions.map((color) => (
                      <button
                        key={color.name}
                        onClick={() => toggleColor(color.name)}
                        className={`group relative w-8 h-8 rounded-full border-2 transition-all ${selectedColors.includes(color.name)
                            ? "border-gray-900 scale-110"
                            : "border-gray-200 hover:border-gray-400"
                          }`}
                        style={{ backgroundColor: color.hex }}
                        title={color.name}
                      >
                        {selectedColors.includes(color.name) && (
                          <span className="absolute inset-0 flex items-center justify-center">
                            <svg className="w-4 h-4 text-white drop-shadow-md" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                            </svg>
                          </span>
                        )}
                        {color.name === "White" && !selectedColors.includes(color.name) && (
                          <span className="absolute inset-0 rounded-full border border-gray-300" />
                        )}
                      </button>
                    ))}
                  </div>
                  <div className="mt-3 flex flex-wrap gap-1">
                    {selectedColors.map(color => (
                      <span key={color} className="inline-flex items-center gap-1 px-2 py-1 bg-gray-100 rounded-md text-xs font-medium text-gray-700">
                        {color}
                        <button onClick={() => toggleColor(color)} className="hover:text-gray-900">
                          <X className="w-3 h-3" />
                        </button>
                      </span>
                    ))}
                  </div>
                </FilterSection>

                {/* Sizes */}
                <FilterSection title="Size">
                  <div className="flex flex-wrap gap-2">
                    {sizeOptions.map((size) => (
                      <button
                        key={size}
                        onClick={() => toggleSize(size)}
                        className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${selectedSizes.includes(size)
                            ? "bg-gray-900 text-white"
                            : "bg-gray-50 text-gray-700 hover:bg-gray-100 border border-gray-200"
                          }`}
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                </FilterSection>

                {/* Fabric */}
                <FilterSection title="Fabric">
                  <div className="space-y-2">
                    {fabricOptions.map((fabric) => (
                      <label
                        key={fabric}
                        className="flex items-center gap-3 cursor-pointer group"
                      >
                        <div className={`w-5 h-5 rounded border-2 flex items-center justify-center transition-all ${selectedFabrics.includes(fabric)
                            ? "bg-gray-900 border-gray-900"
                            : "border-gray-300 group-hover:border-gray-400"
                          }`}>
                          {selectedFabrics.includes(fabric) && (
                            <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                            </svg>
                          )}
                        </div>
                        <input
                          type="checkbox"
                          checked={selectedFabrics.includes(fabric)}
                          onChange={() => toggleFabric(fabric)}
                          className="hidden"
                        />
                        <span className={`text-sm ${selectedFabrics.includes(fabric) ? "text-gray-900 font-medium" : "text-gray-600"}`}>
                          {fabric}
                        </span>
                      </label>
                    ))}
                  </div>
                </FilterSection>
              </div>
            </div>
          </aside>

          {/* Product Grid */}
          <div className="flex-1 min-w-0">
            {/* Toolbar */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 bg-white p-4 rounded-xl shadow-sm border border-gray-200">
              <span className="text-sm text-gray-600">
                Showing <span className="font-semibold text-gray-900">{sortedProducts.length}</span> products
              </span>

              <div className="flex items-center gap-4">
                {/* Sort Dropdown */}
                <div className="relative">
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="appearance-none bg-gray-50 border border-gray-200 text-gray-700 py-2 pl-4 pr-10 rounded-lg text-sm font-medium focus:outline-none focus:ring-2 focus:ring-yellow-400 cursor-pointer"
                  >
                    <option value="featured">Featured</option>
                    <option value="newest">Newest First</option>
                    <option value="price-low">Price: Low to High</option>
                    <option value="price-high">Price: High to Low</option>
                    <option value="rating">Top Rated</option>
                  </select>
                  <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500 pointer-events-none" />
                </div>

                {/* View Toggle */}
                <div className="hidden sm:flex items-center bg-gray-100 rounded-lg p-1">
                  <button
                    onClick={() => setViewMode("grid")}
                    className={`p-2 rounded-md transition-all ${viewMode === "grid" ? "bg-white shadow-sm text-gray-900" : "text-gray-500 hover:text-gray-700"}`}
                  >
                    <Grid3X3 className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => setViewMode("list")}
                    className={`p-2 rounded-md transition-all ${viewMode === "list" ? "bg-white shadow-sm text-gray-900" : "text-gray-500 hover:text-gray-700"}`}
                  >
                    <LayoutList className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* Active Filters Pills */}
            {activeFiltersCount > 0 && (
              <div className="flex flex-wrap items-center gap-2 mb-6">
                <span className="text-sm text-gray-500 mr-2">Active filters:</span>
                {searchQuery && (
                  <span className="inline-flex items-center gap-1 px-3 py-1.5 bg-gray-100 rounded-full text-sm text-gray-700">
                    Search: {searchQuery}
                    <button onClick={() => setSearchQuery("")} className="hover:text-gray-900">
                      <X className="w-3 h-3" />
                    </button>
                  </span>
                )}
                {priceRange[1] !== 5000 && (
                  <span className="inline-flex items-center gap-1 px-3 py-1.5 bg-gray-100 rounded-full text-sm text-gray-700">
                    Price: ₹{priceRange[0]} - ₹{priceRange[1]}
                    <button onClick={() => setPriceRange([0, 5000])} className="hover:text-gray-900">
                      <X className="w-3 h-3" />
                    </button>
                  </span>
                )}
                {selectedColors.map(color => (
                  <span key={color} className="inline-flex items-center gap-1 px-3 py-1.5 bg-gray-100 rounded-full text-sm text-gray-700">
                    {color}
                    <button onClick={() => toggleColor(color)} className="hover:text-gray-900">
                      <X className="w-3 h-3" />
                    </button>
                  </span>
                ))}
                {selectedSizes.map(size => (
                  <span key={size} className="inline-flex items-center gap-1 px-3 py-1.5 bg-gray-100 rounded-full text-sm text-gray-700">
                    Size {size}
                    <button onClick={() => toggleSize(size)} className="hover:text-gray-900">
                      <X className="w-3 h-3" />
                    </button>
                  </span>
                ))}
                {selectedFabrics.map(fabric => (
                  <span key={fabric} className="inline-flex items-center gap-1 px-3 py-1.5 bg-gray-100 rounded-full text-sm text-gray-700">
                    {fabric}
                    <button onClick={() => toggleFabric(fabric)} className="hover:text-gray-900">
                      <X className="w-3 h-3" />
                    </button>
                  </span>
                ))}
                <button
                  onClick={clearAllFilters}
                  className="text-sm text-blue-600 hover:text-blue-700 font-medium ml-2"
                >
                  Clear all
                </button>
              </div>
            )}

            {/* Loading State */}
            {loading && (
              <div className={`grid gap-6 ${viewMode === "grid" ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3" : "grid-cols-1"}`}>
                {[...Array(6)].map((_, i) => (
                  <div key={i} className="bg-white rounded-xl overflow-hidden border border-gray-100">
                    <div className="aspect-[3/4] bg-gray-200 animate-pulse" />
                    <div className="p-4 space-y-3">
                      <div className="h-4 bg-gray-200 rounded animate-pulse w-3/4" />
                      <div className="h-4 bg-gray-200 rounded animate-pulse w-1/2" />
                      <div className="flex gap-2">
                        <div className="h-6 bg-gray-200 rounded animate-pulse w-20" />
                        <div className="h-6 bg-gray-200 rounded animate-pulse w-16" />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Empty State */}
            {!loading && sortedProducts.length === 0 && (
              <div className="text-center py-16 bg-white rounded-xl border border-gray-200">
                <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Search className="w-8 h-8 text-gray-400" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">No products found</h3>
                <p className="text-gray-500 mb-6 max-w-md mx-auto">
                  Try adjusting your filters or search query to find what you're looking for.
                </p>
                <button
                  onClick={clearAllFilters}
                  className="px-6 py-2.5 bg-gray-900 text-white rounded-lg font-medium hover:bg-gray-800 transition-colors"
                >
                  Clear all filters
                </button>
              </div>
            )}

            {/* Product Grid */}
            {!loading && sortedProducts.length > 0 && (
              <div className={`grid gap-6 ${viewMode === "grid" ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3" : "grid-cols-1"}`}>
                {sortedProducts.map((product) => (
                  viewMode === "grid" ? (
                    <ProductCard key={product._id} product={product} />
                  ) : (
                    <Link
                      key={product._id}
                      to={`/product/${product._id}`}
                      className="group bg-white rounded-xl overflow-hidden border border-gray-200 hover:shadow-lg transition-all duration-300 flex flex-col sm:flex-row"
                    >
                      {/* List View Image */}
                      <div className="relative overflow-hidden bg-gray-100 sm:w-48 sm:h-48 w-full aspect-square">
                        <img
                          src={product.images?.[0] || "/placeholder.png"}
                          alt={product.name || product.title}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                        {/* Badges and actions same as before for List View */}
                      </div>
                      {/* ... rest of existing list view content ... */}
                      <div className="p-4 flex-1 flex flex-col justify-center">
                        <div className="flex items-center gap-1 mb-2">
                          {[...Array(5)].map((_, i) => (
                            <Star key={i} className={`w-3.5 h-3.5 ${i < Math.floor(product.rating || 4) ? "fill-yellow-400 text-yellow-400" : "text-gray-200"}`} />
                          ))}
                          <span className="text-xs text-gray-500 ml-1">({product.reviews || 0})</span>
                        </div>
                        <h3 className="font-medium text-gray-900 line-clamp-2 group-hover:text-blue-600 transition-colors mb-2">
                          {product.name || product.title}
                        </h3>
                        <div className="flex flex-col">
                          <span className="text-lg font-bold text-gray-900">₹{product.price}</span>
                          {product.mrp > product.price && (
                            <div className="flex items-center gap-2">
                              <span className="text-sm text-gray-400 line-through">₹{product.mrp}</span>
                              <span className="text-xs font-semibold text-green-600">{product.discountPercent}% OFF</span>
                            </div>
                          )}
                        </div>
                        <div className="mt-4 flex items-center gap-4">
                          <button onClick={(e) => handleAddToCart(e, product)} className="px-6 py-2.5 bg-gray-900 text-white rounded-lg font-medium hover:bg-gray-800 transition-colors flex items-center gap-2">
                            <ShoppingBag className="w-4 h-4" /> Add to Cart
                          </button>
                        </div>
                      </div>
                    </Link>
                  )
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Filter Drawer */}
      {isMobileFilterOpen && (
        <div className="fixed inset-0 z-50 md:hidden">
          <div
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            onClick={() => setIsMobileFilterOpen(false)}
          />
          <div className="absolute right-0 top-0 h-full w-full max-w-sm bg-white shadow-2xl overflow-y-auto">
            <div className="sticky top-0 bg-white border-b border-gray-200 p-4 flex items-center justify-between z-10">
              <h2 className="text-lg font-semibold flex items-center gap-2">
                <SlidersHorizontal className="w-5 h-5" />
                Filters {activeFiltersCount > 0 && `(${activeFiltersCount})`}
              </h2>
              <button
                onClick={() => setIsMobileFilterOpen(false)}
                className="p-2 hover:bg-gray-100 rounded-full transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-4 space-y-6">
              {/* Mobile filters content - same as desktop */}
              <div>
                <label className="font-semibold text-sm mb-3 block">Search</label>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search products..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-9 pr-8 py-2.5 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-yellow-400"
                  />
                </div>
              </div>

              <div className="border-t pt-6">
                <label className="font-semibold text-sm mb-3 block">Price Range</label>
                <input
                  type="range"
                  min="0"
                  max="5000"
                  step="100"
                  value={priceRange[1]}
                  onChange={(e) => setPriceRange([0, Number(e.target.value)])}
                  className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-yellow-400 mb-4"
                />
                <div className="flex justify-between text-sm text-gray-600 font-medium">
                  <span>₹0</span>
                  <span>₹{priceRange[1]}</span>
                </div>
              </div>

              <div className="border-t pt-6">
                <label className="font-semibold text-sm mb-3 block">Colors</label>
                <div className="flex flex-wrap gap-2">
                  {colorOptions.map((color) => (
                    <button
                      key={color.name}
                      onClick={() => toggleColor(color.name)}
                      className={`w-10 h-10 rounded-full border-2 transition-all ${selectedColors.includes(color.name) ? "border-gray-900 scale-110" : "border-gray-200"
                        }`}
                      style={{ backgroundColor: color.hex }}
                      title={color.name}
                    >
                      {selectedColors.includes(color.name) && (
                        <svg className="w-5 h-5 text-white drop-shadow-md mx-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                        </svg>
                      )}
                    </button>
                  ))}
                </div>
              </div>

              <div className="border-t pt-6">
                <label className="font-semibold text-sm mb-3 block">Sizes</label>
                <div className="flex flex-wrap gap-2">
                  {sizeOptions.map((size) => (
                    <button
                      key={size}
                      onClick={() => toggleSize(size)}
                      className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${selectedSizes.includes(size)
                          ? "bg-gray-900 text-white"
                          : "bg-gray-100 text-gray-700"
                        }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              <div className="border-t pt-6">
                <label className="font-semibold text-sm mb-3 block">Fabric</label>
                <div className="space-y-2">
                  {fabricOptions.map((fabric) => (
                    <label key={fabric} className="flex items-center gap-3">
                      <input
                        type="checkbox"
                        checked={selectedFabrics.includes(fabric)}
                        onChange={() => toggleFabric(fabric)}
                        className="w-5 h-5 rounded border-gray-300 text-yellow-400 focus:ring-yellow-400"
                      />
                      <span className="text-gray-700">{fabric}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="sticky bottom-0 bg-white border-t border-gray-200 pt-4 pb-safe">
                <div className="flex gap-3">
                  <button
                    onClick={() => {
                      clearAllFilters();
                      setIsMobileFilterOpen(false);
                    }}
                    className="flex-1 px-4 py-3 border border-gray-300 rounded-lg font-medium text-gray-700 hover:bg-gray-50"
                  >
                    Clear All
                  </button>
                  <button
                    onClick={() => setIsMobileFilterOpen(false)}
                    className="flex-1 px-4 py-3 bg-gray-900 text-white rounded-lg font-medium hover:bg-gray-800"
                  >
                    Show {sortedProducts.length} Results
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  );
};

export default Category;