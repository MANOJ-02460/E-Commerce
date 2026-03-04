import { useState, useEffect, useRef } from "react";
import { Link, NavLink, useNavigate, useLocation } from "react-router-dom";
import {
  Search,
  ShoppingBag,
  User,
  Menu,
  X,
  ChevronDown,
  LogOut,
  Heart,
  MapPin,
  Phone,
  Mail,
  ArrowRight,
} from "lucide-react";
import { useCart } from "./Cartcontext";
import toast from "react-hot-toast";

/* ================= ANNOUNCEMENT BAR ================= */
const announcements = [
  "Free shipping on orders above ₹4999",
  "Premium everyday styles for every occasion",
  "New arrivals: Spring Collection 2026",
  "No returns & exchanges",
];

const AnnouncementBar = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % announcements.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="bg-gray-900 text-white text-xs sm:text-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative h-9 flex items-center justify-center overflow-hidden">
          {announcements.map((text, index) => (
            <div
              key={index}
              className={`absolute inset-0 flex items-center justify-center transition-all duration-500 ${
                index === currentIndex
                  ? "opacity-100 translate-y-0"
                  : index < currentIndex
                  ? "opacity-0 -translate-y-full"
                  : "opacity-0 translate-y-full"
              }`}
            >
              <span className="font-medium tracking-wide">{text}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

/* ================= MEGA MENU DATA ================= */
const menuData = {

  "Saree": {
    image: "https://images.openai.com/static-rsc-3/SfesirUoZ1fb5pFbAI9QmciZPHun3LQS-8q0Wkce47LwoUsy22-sY_NmPSIA1xFn5n6wkuhNrHMMtjhCESJAAhG1x7lraRr1prRNT35ZHnk?purpose=fullsize&v=1",
    columns: [
      {
        title: "Types of Sarees",
        items: [
          "Pattu Sarees",
          "Silk Sarees",
          "Cotton Sarees",
          "Banarasi Sarees",
          "Bandhani Sarees"
        ],
      },
    ],
  },

  "1gm Gold": {
    image: "https://i.pinimg.com/736x/6d/3b/67/6d3b67f6a6caa5dfb4f7c9c9fce1e2f2.jpg", // You can change image if needed
    columns: [
      {
        title: "Gold Collection",
        items: [
          "1gm Gold Necklaces",
          "1gm Gold Earrings",
          "1gm Gold Bangles",
          "1gm Gold Chains",
          "1gm Gold Bridal Sets"
        ],
      },
    ],
  },

  "Maggam Work": {
    image: "https://i.pinimg.com/736x/65/04/e9/6504e97481ae2c30cbd47fce8a20a272.jpg",
    columns: [
      {
        title: "Work Types",
        items: [
          "Cut Work",
          "Normal Work"
        ],
      },
    ],
  },

  "Computer Work": {
    image: "https://kapdashop.com/cdn/shop/articles/d40fe31e93a41f6fb6e0eb98710ee9f3_520x500_923587c8-3ce0-4fba-bb62-b5a8284d18b6.jpg?v=1770033121&width=2048",
    columns: [
      {
        title: "Work Types",
        items: [
          "Cut Work",
          "Normal Work"
        ],
      },
    ],
  },

  "Stitching Blouse": {
    image: "https://www.thesprucecrafts.com/thmb/w-eA3Krt9ibgMa4EWNCR2X2XwYQ%3D/1500x0/filters%3Ano_upscale%28%29%3Amax_bytes%28150000%29%3Astrip_icc%28%29/close-up-picture-workspace-of--embroidery-machine-843488278-9128a2c096844857ba45780ac755fdba.jpg",
    columns: [
      {
        title: "Blouse Services",
        items: [
          "Customize Blouse"
        ],
      },
    ],
  },

};

const slugify = (text) => text.toLowerCase().replace(/\s+/g, "-");

/* ================= NAVBAR COMPONENT ================= */
const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { cartItems } = useCart();
  const dropdownRef = useRef(null);
  const mobileMenuRef = useRef(null);
  const headerRef = useRef(null);


  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeMegaMenu, setActiveMegaMenu] = useState(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState(null);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Check auth status
  useEffect(() => {
    const token = localStorage.getItem("token");
    const storedUser = localStorage.getItem("user");
    setIsLoggedIn(!!token);
    if (storedUser) {
      try {
        setUser(JSON.parse(storedUser));
      } catch (e) {
        console.error("Failed to parse user");
      }
    }
  }, [location]);

  // Close dropdowns on click outside
  useEffect(() => {
    const handler = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setUserMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileOpen(false);
    setActiveMegaMenu(null);
  }, [location]);

  useEffect(() => {
  document.body.style.overflow = mobileOpen ? "hidden" : "";
  return () => (document.body.style.overflow = "");
}, [mobileOpen]);

  
const handleLogout = () => {
  localStorage.removeItem("token");
  localStorage.removeItem("user");
  setIsLoggedIn(false);
  setUser(null);
  setUserMenuOpen(false);
  navigate("/");

  toast.success("Logged out successfully");
};


  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery)}`);
      setSearchOpen(false);
      setSearchQuery("");
    }
  };

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
    setMobileOpen(false);
  };

  return (
<header ref={headerRef} className="fixed top-0 left-0 right-0 z-50">
      {/* Announcement Bar */}
      <AnnouncementBar />

      {/* Main Navbar */}
     <nav
  className={`hidden lg:block bg-white transition-all duration-300 ${
    isScrolled ? "shadow-lg" : "shadow-sm"
  }`}
>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
<div className="flex items-center justify-between h-16 md:h-18 lg:h-20">
            
            {/* Left: Logo */}
            {/* <Link to="/" className="flex items-center gap-3 group">
              <div className="relative w-10 h-10 rounded-full bg-gray-900 flex items-center justify-center overflow-hidden group-hover:scale-105 transition-transform">
                <img
                  src="/logo2.png"
                  alt="Logo"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="hidden sm:block">
                <span className="block text-lg font-bold text-gray-900 leading-tight">
                  The Fashion Spot
                </span>
                <span className="block text-[10px] text-gray-500 uppercase tracking-widest">
                  Premium Styles
                </span>
              </div>
            </Link> */}

            <Link to="/" className="flex items-center">
  <img
    src="/logo3.png"
    alt="KS Stitch Studio"
    className="h-30 w-60 object-contain"
  />
</Link>

            {/* Center: Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-8">
              {Object.entries(menuData).map(([category, data]) => (
                <div
                  key={category}
                  className="relative"
                  onMouseEnter={() => setActiveMegaMenu(category)}
                  onMouseLeave={() => setActiveMegaMenu(null)}
                >
                  <button
                    className={`flex items-center gap-1 py-2 text-sm font-medium transition-colors ${
                      activeMegaMenu === category
                        ? "text-gray-900"
                        : "text-gray-600 hover:text-gray-900"
                    }`}
                  >
                    {category}
                    <ChevronDown
                      className={`w-4 h-4 transition-transform duration-200 ${
                        activeMegaMenu === category ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  {/* Mega Dropdown */}
                  <div
                    className={`absolute left-1/2 -translate-x-1/2 top-full pt-4 transition-all duration-200 ${
                      activeMegaMenu === category
                        ? "opacity-100 visible translate-y-0"
                        : "opacity-0 invisible -translate-y-2"
                    }`}
                  >
                    <div className="bg-white rounded-2xl shadow-2xl border border-gray-100 overflow-hidden w-[450px]">
                      <div className="grid grid-cols-5">
                        {/* Featured Image */}
                        <div className="col-span-2 relative">
                          <img
                            src={data.image}
                            alt={category}
                            className="absolute inset-0 w-full h-full object-cover"
                          />
                          <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-transparent" />
                          <div className="absolute bottom-6 left-6 text-white">
                            <p className="text-xs uppercase tracking-widest mb-1 opacity-80">
                              New Collection
                            </p>
                            <h3 className="text-2xl font-bold mb-3">{category}</h3>
                            <Link
                              to={`/category/${slugify(category)}`}
                              className="inline-flex items-center gap-2 text-sm font-semibold hover:gap-3 transition-all"
                            >
                              Shop All <ArrowRight className="w-4 h-4" />
                            </Link>
                          </div>
                        </div>

                        {/* Menu Columns */}
                        <div className="col-span-3 p-8 grid grid-cols-2 gap-8">
                          {data.columns.map((column, idx) => (
                            <div key={idx}>
                              <h4 className="font-semibold text-gray-900 mb-4 text-sm uppercase tracking-wide">
                                {column.title}
                              </h4>
                              <ul className="space-y-2 whitespace-nowrap">
                                {column.items.map((item) => (
                                  <li key={item}>
                                    <NavLink
                                      to={`/category/${slugify(item)}`}
                                      className="text-sm text-gray-600 hover:text-gray-900 transition-all inline-block whitespace-nowrap"                                    >
                                      {item}
                                    </NavLink>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}

              <NavLink
                to="/contact"
                className={({ isActive }) =>
                  `py-2 text-sm font-medium transition-colors ${
                    isActive ? "text-gray-900" : "text-gray-600 hover:text-gray-900"
                  }`
                }
              >
                Contact
              </NavLink>
            </div>

            {/* Right: Actions */}
            <div className="flex items-center gap-2 sm:gap-4">
              {/* Search */}
              <div className="relative">
                <button
                  onClick={() => setSearchOpen(!searchOpen)}
                  className="p-2 hover:bg-gray-100 rounded-full transition-colors"
                  aria-label="Search"
                >
                  <Search className="w-5 h-5 text-gray-700" />
                </button>

                {/* Search Dropdown */}
                {searchOpen && (
                  <div className="absolute right-0 top-full mt-2 w-screen max-w-md bg-white rounded-2xl shadow-2xl border border-gray-100 p-4">
                    <form onSubmit={handleSearch} className="relative">
                      <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                      <input
                        type="text"
                        placeholder="Search products..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full pl-12 pr-4 py-3 bg-gray-50 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-gray-900"
                        autoFocus
                      />
                      <button
                        type="button"
                        onClick={() => setSearchOpen(false)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 p-1 hover:bg-gray-200 rounded-full"
                      >
                        <X className="w-4 h-4 text-gray-500" />
                      </button>
                    </form>
                    <div className="mt-4 pt-4 border-t border-gray-100">
                      <p className="text-xs text-gray-500 mb-2">Popular Searches</p>
                      <div className="flex flex-wrap gap-2">
{[
  "Maggam ",
  "Designer Saree",
  "Computer Maggam",
  "Custom Stitching"
].map((term) => (                          <button
                            key={term}
                            onClick={() => {
                              navigate(`/search?q=${term}`);
                              setSearchOpen(false);
                            }}
                            className="px-3 py-1.5 bg-gray-50 text-sm text-gray-600 rounded-lg hover:bg-gray-100 transition-colors"
                          >
                            {term}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Wishlist */}
              <Link
                to="/wishlist"
                className="hidden sm:flex p-2 hover:bg-gray-100 rounded-full transition-colors"
                aria-label="Wishlist"
              >
                <Heart className="w-5 h-5 text-gray-700" />
              </Link>

              {/* Cart */}
              <Link
                to="/cart"
                className="relative p-2 hover:bg-gray-100 rounded-full transition-colors"
                aria-label="Cart"
              >
                <ShoppingBag className="w-5 h-5 text-gray-700" />
                {totalItems > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] px-1 bg-gray-900 text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                    {totalItems > 9 ? "9+" : totalItems}
                  </span>
                )}
              </Link>

          {/* User (Desktop) */}
<div className="hidden lg:block relative" ref={dropdownRef}>
  {!isLoggedIn ? (
    <Link
      to="/login"
className="flex items-center gap-2 px-3 py-2 hover:bg-gray-100 rounded-full transition-colors"
aria-label="Login"
    >
      <User className="w-5 h-5 text-gray-700" />
    </Link>
  ) : (
    <>
      <button
        onClick={() => setUserMenuOpen(!userMenuOpen)}
        className="flex items-center gap-2 px-3 py-2 hover:bg-gray-100 rounded-full transition-colors"
      >
        <div className="w-8 h-8 bg-gray-900 rounded-full flex items-center justify-center">
          <span className="text-white text-sm font-bold">
            {user?.username?.[0]?.toUpperCase() || "U"}
          </span>
        </div>
        <ChevronDown
          className={`w-4 h-4 text-gray-600 transition-transform ${
            userMenuOpen ? "rotate-180" : ""
          }`}
        />
      </button>

      {/* Dropdown Menu */}
      {userMenuOpen && (
        <div className="absolute right-0 mt-3 w-56 bg-white rounded-xl shadow-xl border border-gray-100 overflow-hidden z-50">
          
          <div className="px-4 py-3 border-b border-gray-100">
            <p className="text-sm font-semibold text-gray-900">
              {user?.username}
            </p>
            {/* <p className="text-xs text-gray-500 truncate">
              {user?.email}
            </p> */}
          </div>

          <Link
            to="/profile"
            className="flex items-center gap-3 px-4 py-3 text-sm hover:bg-gray-50 transition"
          >
            <User size={16} />
            My Profile
          </Link>

          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-3 text-sm text-red-600 hover:bg-red-50 transition"
          >
            <LogOut size={16} />
            Logout
          </button>
        </div>
      )}
    </>
  )}
</div>



              {/* Mobile Menu Button */}
              <button
                onClick={() => setMobileOpen(!mobileOpen)}
                className="lg:hidden p-2 hover:bg-gray-100 rounded-full transition-colors"
                aria-label="Menu"
              >
                {mobileOpen ? (
                  <X className="w-6 h-6 text-gray-700" />
                ) : (
                  <Menu className="w-6 h-6 text-gray-700" />
                )}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
<div className="lg:hidden fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-gray-200 shadow-[0_-4px_20px_rgba(0,0,0,0.05)]">
  <div className="grid grid-cols-5 h-16">

    {/* Home */}
    <Link
      to="/"
      className={`flex flex-col items-center justify-center text-xs ${
        location.pathname === "/" ? "text-black" : "text-gray-400"
      }`}
    >
      <ShoppingBag className="w-5 h-5 mb-1" />
      Home
    </Link>

    {/* Wishlist */}
    <Link
      to="/wishlist"
      className={`flex flex-col items-center justify-center text-xs ${
        location.pathname === "/wishlist" ? "text-black" : "text-gray-400"
      }`}
    >
      <Heart className="w-5 h-5 mb-1" />
      Wishlist
    </Link>

    {/* Cart */}
    <Link
      to="/cart"
      className="relative flex flex-col items-center justify-center text-xs text-gray-400"
    >
      <div className="relative">
        <ShoppingBag className="w-6 h-6 mb-1" />
        {totalItems > 0 && (
          <span className="absolute -top-1 -right-2 min-w-[16px] h-[16px] px-1 bg-black text-white text-[9px] font-bold rounded-full flex items-center justify-center">
            {totalItems > 9 ? "9+" : totalItems}
          </span>
        )}
      </div>
      Cart
    </Link>

    {/* Search */}
    <button
      onClick={() => setSearchOpen(true)}
      className="flex flex-col items-center justify-center text-xs text-gray-400"
    >
      <Search className="w-5 h-5 mb-1" />
      Search
    </button>

    {/* Account */}
    {isLoggedIn ? (
      <Link
        to="/profile"
        className="flex flex-col items-center justify-center text-xs text-gray-400"
      >
        <User className="w-5 h-5 mb-1" />
        Account
      </Link>
    ) : (
      <Link
        to="/login"
        className="flex flex-col items-center justify-center text-xs text-gray-400"
      >
        <User className="w-5 h-5 mb-1" />
        Login
      </Link>
    )}
  </div>
</div>


      {/* Overlay for mobile menu */}
   {mobileOpen && (
  <div
    className="lg:hidden fixed inset-x-0 bottom-0 bg-black/20 backdrop-blur-sm z-40"
    style={{ top: headerRef.current?.offsetHeight || 0 }}
    onClick={() => setMobileOpen(false)}
  />
)}
    </header>
  );
};

export default Navbar;