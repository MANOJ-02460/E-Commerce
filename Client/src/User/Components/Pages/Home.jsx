import { useState, useEffect, useRef } from "react";
import {
  ArrowRight,
  Star,
  TrendingUp,
  Shield,
  Truck,
  ChevronLeft,
  ChevronRight,
  ShoppingBag,
  Heart,
  ArrowUpRight,
  Mail,
  Sparkles
} from "lucide-react";
import { Link } from "react-router-dom";
import ProductCard from "../ProductCard";

/* ================= HERO SLIDES ================= */
const heroSlides = [
  {
    image: "https://www.architectandinteriorsindia.com/cloud/2021/11/15/a.gif",
    title: "Elevate Your",
    titleAccent: "Everyday Style",
    subtitle: "Discover premium fashion crafted for comfort, confidence, and timeless elegance",
    cta: "Shop New Arrivals",
    link: "/category/new-arrivals",
  },
  {
    image: "https://i.pinimg.com/736x/bc/67/50/bc675066a936289352719517d0b3dda5.jpg",
    title: "Modern",
    titleAccent: "Clothing Boutique",
    subtitle: "Curated collections for men, women & kids who appreciate quality",
    cta: "Explore Collection",
    link: "/category/all",
  },
  {
    image: "https://i.pinimg.com/736x/0e/70/ab/0e70ab07c98d29a3339296f94cad5cf8.jpg",
    title: "Designed for",
    titleAccent: "Every Moment",
    subtitle: "Trendy fits • Premium fabrics • Perfect finish",
    cta: "Shop Now",
    link: "/category/trending",
  },
];

/* ================= HERO CAROUSEL ================= */
function HeroCarousel() {
  const [index, setIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const [touchStart, setTouchStart] = useState(null);
  const [touchEnd, setTouchEnd] = useState(null);

  const minSwipeDistance = 50;

  useEffect(() => {
    const interval = setInterval(() => {
      handleNext();
    }, 6000);
    return () => clearInterval(interval);
  }, [index]);

  const handleNext = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setIndex((prev) => (prev + 1) % heroSlides.length);
    setTimeout(() => setIsAnimating(false), 800);
  };

  const handlePrev = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setIndex((prev) => (prev - 1 + heroSlides.length) % heroSlides.length);
    setTimeout(() => setIsAnimating(false), 800);
  };

  const onTouchStart = (e) => {
    setTouchEnd(null);
    setTouchStart(e.targetTouches[0].clientX);
  };

  const onTouchMove = (e) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const onTouchEnd = () => {
    if (!touchStart || !touchEnd) return;
    const distance = touchStart - touchEnd;
    const isLeftSwipe = distance > minSwipeDistance;
    const isRightSwipe = distance < -minSwipeDistance;

    if (isLeftSwipe) handleNext();
    if (isRightSwipe) handlePrev();
  };

  return (
    <div
      className="relative w-full h-[85vh] min-h-[600px] max-h-[900px] overflow-hidden bg-gray-900"
      onTouchStart={onTouchStart}
      onTouchMove={onTouchMove}
      onTouchEnd={onTouchEnd}
    >
      {heroSlides.map((slide, i) => {
        const isActive = i === index;

        return (
          <div
            key={i}
            className={`absolute inset-0 transition-all duration-700 ease-out ${isActive ? "opacity-100 z-10" : "opacity-0 z-0"
              }`}
          >
            {/* Background Image with Parallax */}
            <div className="absolute inset-0 overflow-hidden">
              <img
                src={slide.image}
                alt={slide.title}
                className={`w-full h-full object-cover transition-transform duration-[2000ms] ${isActive ? "scale-100" : "scale-110"
                  }`}
              />
            </div>

            {/* Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />

            {/* Content */}
            <div className="absolute inset-0 flex items-center z-20">
              <div className="max-w-7xl mx-auto w-full px-6 lg:px-8">
                <div className="max-w-2xl space-y-6">
                  {/* Animated Badge */}
                  <div
                    className={`inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full border border-white/20 transition-all duration-700 delay-100 ${isActive ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
                      }`}
                  >
                    <span className="w-2 h-2 bg-yellow-400 rounded-full animate-pulse" />
                    <span className="text-white/90 text-sm font-medium tracking-wide uppercase">New Season 2025</span>
                  </div>

                  {/* Title with Split Animation */}
                  <div className="space-y-1">
                    <h1
                      className={`text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-[1.1] transition-all duration-700 delay-200 ${isActive ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-8"
                        }`}
                    >
                      {slide.title}
                    </h1>
                    <h1
                      className={`text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.1] text-yellow-300 transition-all duration-700 delay-300 ${isActive ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-8"
                        }`}
                    >
                      {slide.titleAccent}
                    </h1>
                  </div>

                  {/* Subtitle */}
                  <p
                    className={`text-lg sm:text-xl text-white/80 max-w-lg leading-relaxed transition-all duration-700 delay-400 ${isActive ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
                      }`}
                  >
                    {slide.subtitle}
                  </p>

                  {/* CTA Button */}
                  <div
                    className={`pt-4 transition-all duration-700 delay-500 ${isActive ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
                      }`}
                  >
                    <Link
                      to={slide.link}
                      className="group inline-flex items-center gap-3 bg-white text-black px-8 py-4 rounded-full font-semibold hover:bg-yellow-300 transition-all duration-300 hover:scale-105 hover:shadow-2xl"
                    >
                      <span>{slide.cta}</span>
                      <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      })}

      {/* Navigation Arrows */}
      <button
        onClick={handlePrev}
        className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 z-30 w-12 h-12 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center text-white hover:bg-white/20 transition-all duration-300 hover:scale-110 group hidden md:flex"
        aria-label="Previous slide"
      >
        <ChevronLeft className="w-6 h-6 group-hover:-translate-x-0.5 transition-transform" />
      </button>
      <button
        onClick={handleNext}
        className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 z-30 w-12 h-12 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center text-white hover:bg-white/20 transition-all duration-300 hover:scale-110 group hidden md:flex"
        aria-label="Next slide"
      >
        <ChevronRight className="w-6 h-6 group-hover:translate-x-0.5 transition-transform" />
      </button>

      {/* Progress Indicators */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-30 flex items-center gap-3">
        {heroSlides.map((_, i) => (
          <button
            key={i}
            onClick={() => {
              if (!isAnimating && i !== index) {
                setIsAnimating(true);
                setIndex(i);
                setTimeout(() => setIsAnimating(false), 800);
              }
            }}
            className="group relative h-1 rounded-full overflow-hidden bg-white/30 transition-all duration-300"
            style={{ width: i === index ? "40px" : "12px" }}
            aria-label={`Go to slide ${i + 1}`}
          >
            {i === index && (
              <div className="absolute inset-0 bg-white origin-left animate-progress" />
            )}
          </button>
        ))}
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 right-8 z-30 hidden lg:flex flex-col items-center gap-2 text-white/60">
        <span className="text-xs tracking-widest uppercase rotate-90 origin-center translate-x-4">Scroll</span>
        <div className="w-px h-12 bg-gradient-to-b from-white/60 to-transparent" />
      </div>

      <style>{`
        @keyframes progress {
          from { transform: scaleX(0); }
          to { transform: scaleX(1); }
        }
        .animate-progress {
          animation: progress 6s linear infinite;
        }
      `}</style>
    </div>
  );
}

/* ================= FEATURES SECTION ================= */
const features = [
  {
    icon: Truck,
    title: "Free Shipping",
    desc: "On orders above ₹4999",
    color: "text-blue-600",
    bgColor: "bg-blue-50",
  },
  {
    icon: Shield,
    title: "Secure Payment",
    desc: "100% encrypted checkout",
    color: "text-green-600",
    bgColor: "bg-green-50",
  },
  {
    icon: TrendingUp,
    title: "Premium Quality",
    desc: "Handpicked fabrics",
    color: "text-purple-600",
    bgColor: "bg-purple-50",
  },
  {
    icon: Star,
    title: "Top Rated",
    desc: "4.9/5 customer reviews",
    color: "text-yellow-600",
    bgColor: "bg-yellow-50",
  },
];

function FeaturesSection() {
  return (
    <section className="bg-gray-50 py-12 border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
          {features.map((f, i) => (
            <div
              key={i}
              className="group flex items-center gap-4 p-4 rounded-xl hover:bg-white hover:shadow-lg transition-all duration-300 cursor-default"
            >
              <div className={`w-12 h-12 ${f.bgColor} rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300`}>
                <f.icon className={`w-6 h-6 ${f.color}`} />
              </div>
              <div>
                <p className="font-semibold text-gray-900 text-sm md:text-base">{f.title}</p>
                <p className="text-xs md:text-sm text-gray-500 mt-0.5">{f.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ================= CATEGORIES ================= */
const categories = [
  {
    name: "Maggam Work Blouses",
    slug: "maggam-work-blouses",
    image: "https://i.etsystatic.com/25022863/r/il/e2e554/5223470253/il_570xN.5223470253_t42d.jpg",
    count: "1,200+ Designs",
    gradient: "from-rose-900/80 to-rose-600/40",
  },
  {
    name: "Designer Sarees",
    slug: "designer-sarees",
    image: "https://www.shreekama.com/cdn/shop/articles/a-photo-shoot-of-a-model-wearing-a-designer-saree--C4XyFQs4StSAIekUKMi1eg-IIZiSsLSQIa9_4lbdkHaQA.jpg?v=1727240572",
    count: "2,500+ Collections",
    gradient: "from-purple-900/80 to-purple-600/40",
  },
  {
    name: "Computer Work Designs",
    slug: "computer-work-designs",
    image: "https://i.pinimg.com/736x/40/36/a4/4036a45d83368ef132280a8362840276.jpg",
    count: "1,100+ Styles",
    gradient: "from-indigo-900/80 to-indigo-600/40",
  },
  {
    name: "Custom Blouse Stitching",
    slug: "custom-blouse-stitching",
    image: "https://images.openai.com/static-rsc-3/KApjf2ayXoXQwTm5XtqX_5R_H6sflTD54cOwEPFbDXcnfOJOSBGhS0aVOFZDTiYGQXKTA0Wyb7bK2aCgyharqGznVypLiXulujThHl18zD8?purpose=fullsize&v=1",
    count: "600+ Patterns",
    gradient: "from-amber-900/80 to-amber-600/40",
  },
];

function CategoriesSection() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="text-sm font-semibold text-yellow-600 tracking-widest uppercase mb-2 block">Browse Collection</span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">Shop by Category</h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {categories.map((cat, i) => (
            <Link
              key={cat.slug}
              to={`/category/${cat.slug}`}
              className="group relative aspect-[3/4] md:aspect-[4/5] rounded-2xl overflow-hidden"
            >
              {/* Image */}
              <img
                src={cat.image}
                alt={cat.name}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />

              {/* Gradient Overlay */}
              <div className={`absolute inset-0 bg-gradient-to-t ${cat.gradient} opacity-60 group-hover:opacity-80 transition-opacity duration-500`} />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

              {/* Content */}
              <div className="absolute inset-0 p-6 flex flex-col justify-end">
                <span className="text-white/70 text-xs font-medium uppercase tracking-wider mb-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform translate-y-2 group-hover:translate-y-0">
                  {cat.count}
                </span>
                <h3 className="text-2xl md:text-3xl font-bold text-white mb-2">{cat.name}</h3>
                <div className="flex items-center gap-2 text-white/90 text-sm font-medium opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-4 group-hover:translate-y-0">
                  <span>Shop Now</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>

              {/* Hover Border Effect */}
              <div className="absolute inset-0 rounded-2xl border-2 border-white/0 group-hover:border-white/20 transition-colors duration-300" />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ================= FEATURED PRODUCTS ================= */
// const featuredProducts = [
//   {
//     id: 1,
//     name: "Tops",
//     image: "https://images.unsplash.com/photo-1521334884684-d80222895322?w=400&q=80",
//     price: 1499,
//     originalPrice: 2999,
//     rating: 4.5,
//     reviews: 120,
//     isNew: true,
//   },
//   {
//     id: 2,
//     name: "Dresses",
//     image: "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?w=400&q=80",
//     price: 2499,
//     originalPrice: 4999,
//     rating: 4.8,
//     reviews: 85,
//     isNew: false,
//   },
//   {
//     id: 3,
//     name: "Bottomwear",
//     image: "https://images.unsplash.com/photo-1519457431-44ccd64a579b?w=400&q=80",
//     price: 999,
//     originalPrice: 1999,
//     rating: 4.2,
//     reviews: 60,
//     isNew: true,
//   },
//   {
//     id: 4,
//     name: "Ethinic",
//     image: "https://rukminim2.flixcart.com/image/480/640/xif0q/ethnic-set/k/q/v/m-roman-silk-tasrika-original-imahy5gm9ukeqzy8.jpeg?q=90",
//     price: 1999,
//     originalPrice: 3999,
//     rating: 4.7,
//     reviews: 150,
//     isNew: false,
//   },

// ]

function FeaturedProductsSection() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-12 gap-4">
          <div>
            <span className="text-sm font-semibold text-yellow-600 tracking-widest uppercase mb-2 block">Trending Now</span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">Featured Products</h2>
          </div>
          <Link
            to="/shop"
            className="group inline-flex items-center gap-2 text-sm font-semibold text-gray-900 hover:text-yellow-600 transition-colors"
          >
            View All Products
            <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {featuredProducts.map((p, i) => (
            <ProductCard key={p.id} product={p} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

/* ================= PROMO BANNER ================= */
function PromoSection() {
  return (
    <section className="relative py-20 md:py-28 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gray-900" />
      <img
        src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1920&q=80"
        alt="Promo background"
        className="absolute inset-0 w-full h-full object-cover opacity-40"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-gray-900 via-gray-900/80 to-transparent" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="text-center md:text-left">
            <span className="inline-block px-4 py-1.5 bg-yellow-400/20 text-yellow-300 text-sm font-medium rounded-full mb-6 border border-yellow-400/30">
              Limited Time Offer
            </span>

            <h2 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-4">
              40% <span className="text-yellow-300">OFF</span>
            </h2>

            <p className="text-lg text-white/70 mb-8 max-w-md mx-auto md:mx-0">
              Flash Sale on our Premium Collection. Elevate your wardrobe with exclusive styles at unbeatable prices.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
              <Link
                to="/sale"
                className="inline-flex items-center justify-center gap-2 bg-yellow-300 text-black px-8 py-4 rounded-full font-semibold hover:bg-yellow-400 transition-all duration-300 hover:scale-105 hover:shadow-xl"
              >
                Shop The Sale
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link
                to="/new-arrivals"
                className="inline-flex items-center justify-center gap-2 bg-white/10 text-white px-8 py-4 rounded-full font-semibold hover:bg-white/20 transition-all duration-300 border border-white/20"
              >
                New Arrivals
              </Link>
            </div>
          </div>

          {/* Decorative Element */}
          <div className="hidden md:block relative">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-yellow-300/20 rounded-full blur-3xl" />
            <div className="relative bg-white/5 backdrop-blur-sm rounded-3xl p-8 border border-white/10">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-4">
                  <div className="aspect-[3/4] rounded-2xl overflow-hidden">
                    <img src="https://images.openai.com/static-rsc-3/SfesirUoZ1fb5pFbAI9QmciZPHun3LQS-8q0Wkce47LwoUsy22-sY_NmPSIA1xFn5n6wkuhNrHMMtjhCESJAAhG1x7lraRr1prRNT35ZHnk?purpose=fullsize&v=1" alt="Fashion" className="w-full h-full object-cover" />
                  </div>
                  <div className="aspect-square rounded-2xl overflow-hidden">
                    <img src="https://i.etsystatic.com/25022863/r/il/1b8879/5180670027/il_1080xN.5180670027_odd5.jpg" alt="Fashion" className="w-full h-full object-cover" />
                  </div>
                </div>
                <div className="space-y-4 pt-8">
                  <div className="aspect-square rounded-2xl overflow-hidden">
                    <img src="https://i.pinimg.com/736x/40/36/a4/4036a45d83368ef132280a8362840276.jpg" alt="Fashion" className="w-full h-full object-cover" />
                  </div>
                  <div className="aspect-[3/4] rounded-2xl overflow-hidden">
                    <img src="https://i.etsystatic.com/19196972/r/il/3e00f5/4194257585/il_fullxfull.4194257585_5sus.jpg" alt="Fashion" className="w-full h-full object-cover" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ================= NEWSLETTER ================= */
function NewsletterSection() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("idle"); // idle, loading, success

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email) return;
    setStatus("loading");
    // Simulate API call
    setTimeout(() => {
      setStatus("success");
      setEmail("");
      setTimeout(() => setStatus("idle"), 3000);
    }, 1000);
  };

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 rounded-3xl overflow-hidden shadow-2xl bg-gray-900">
          {/* Content Side */}
          <div className="p-8 md:p-12 lg:p-16 flex flex-col justify-center">
            <div className="max-w-md">
              <div className="w-12 h-12 bg-yellow-300 rounded-xl flex items-center justify-center mb-6">
                <Mail className="w-6 h-6 text-gray-900" />
              </div>

              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                Join The Fashion Spot
              </h2>

              <p className="text-gray-400 mb-8">
                Subscribe to receive exclusive offers, early access to new collections, and styling tips delivered to your inbox.
              </p>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="relative">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email address"
                    className="w-full px-6 py-4 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-yellow-300 transition-colors"
                    required
                  />
                </div>

                <button
                  type="submit"
                  disabled={status === "loading" || status === "success"}
                  className={`w-full py-4 rounded-xl font-semibold transition-all duration-300 flex items-center justify-center gap-2 ${status === "success"
                      ? "bg-green-500 text-white"
                      : "bg-yellow-300 text-gray-900 hover:bg-yellow-400 hover:scale-[1.02]"
                    }`}
                >
                  {status === "loading" ? (
                    <span className="w-5 h-5 border-2 border-gray-900/30 border-t-gray-900 rounded-full animate-spin" />
                  ) : status === "success" ? (
                    "Subscribed Successfully!"
                  ) : (
                    <>
                      Subscribe Now
                      <ArrowRight className="w-5 h-5" />
                    </>
                  )}
                </button>
              </form>

              <p className="text-xs text-gray-500 mt-4">
                By subscribing, you agree to our Privacy Policy. Unsubscribe anytime.
              </p>
            </div>
          </div>

          {/* Image Side */}
          <div className="relative hidden md:block">
            <img
              src="/logo3.png"
              alt="Newsletter"
              className="absolute inset-0 w-full h-full object-fill"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-gray-900 via-gray-900/20 to-transparent" />
          </div>
        </div>
      </div>
    </section>
  );
}

function ProductSkeletonCard() {
  return (
    <div className="animate-pulse bg-white rounded-2xl overflow-hidden border border-gray-100">
      {/* Image Skeleton */}
      <div className="aspect-[3/4] bg-gray-200" />

      {/* Content Skeleton */}
      <div className="p-4 space-y-3">
        <div className="h-3 bg-gray-200 rounded w-20" />
        <div className="h-4 bg-gray-200 rounded w-3/4" />
        <div className="h-4 bg-gray-200 rounded w-1/2" />
      </div>
    </div>
  );
}

function ProductsSkeletonSection({ title }) {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="mb-12">
          <h2 className="text-3xl font-bold text-gray-900">{title}</h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {[...Array(8)].map((_, i) => (
            <ProductSkeletonCard key={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function DynamicProductsSection({ title, products }) {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="flex justify-between items-end mb-12">
          <h2 className="text-3xl font-bold text-gray-900">{title}</h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {products.map((product) => (
            <ProductCard
              key={product._id}
              product={{
                ...product,
                originalPrice: product.mrp,
                image: product.images?.[0],
              }}
            />
          ))}
        </div>
      </div>
    </section>
  );
}


/* ================= MAIN HOME COMPONENT ================= */
export default function Home() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await fetch("https://fashion-spot.onrender.com/api/products");
        const data = await res.json();
        setProducts(data.data || data);
      } catch (error) {
        console.error("Failed to fetch products", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  const trendingProducts = products.slice(0, 8);
  const newArrivals = [...products]
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    .slice(0, 8);

  return (
    <main className="bg-white min-h-screen">
      {/* Hero Section */}
      <HeroCarousel />

      {/* Features Bar */}
      <FeaturesSection />

      {/* Shop by Category */}
      <CategoriesSection />

      {/* Featured Products */}
      {loading ? (
        <>
          <ProductsSkeletonSection title="Trending Products" />
          <ProductsSkeletonSection title="New Arrivals" />
        </>
      ) : (
        <>
          <DynamicProductsSection
            title={
              <div className="flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-orange-500" />
                <span>Trending Products</span>
              </div>
            }
            products={trendingProducts}
          />

          <DynamicProductsSection
            title={
              <div className="flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-yellow-500" />
                <span>New Arrivals</span>
              </div>
            }
            products={newArrivals}
          />
        </>
      )}



      {/* Promotional Banner */}
      <PromoSection />

      {/* Newsletter */}
      <NewsletterSection />
    </main>
  );
}