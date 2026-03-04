import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  User,
  ShoppingBag,
  MapPin,
  LogOut,
  Heart,
  ChevronRight,
  Package,
  Phone,
  Mail,
  Calendar,
  CreditCard,
  Truck,
  CheckCircle,
  Clock,
  X
} from "lucide-react";
import toast from "react-hot-toast";
import { useWishlist } from "../WishlistContext";


const API_URL = "https://fashion-spot.onrender.com/api";

const Profile = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [orders, setOrders] = useState([]);
  const [addresses, setAddresses] = useState([]);
  const [activeTab, setActiveTab] = useState("profile");
  const [expandedOrder, setExpandedOrder] = useState(null);
  const [isMobile, setIsMobile] = useState(false);
  const [isTablet, setIsTablet] = useState(false);
  const { wishlistItems, removeFromWishlist } = useWishlist();


  /* ================= RESPONSIVE DETECTION ================= */
  useEffect(() => {
    const checkScreen = () => {
      const width = window.innerWidth;
      setIsMobile(width < 768);
      setIsTablet(width >= 768 && width < 1024);
    };

    checkScreen();
    window.addEventListener("resize", checkScreen);
    return () => window.removeEventListener("resize", checkScreen);
  }, []);

  /* ================= LOAD USER ================= */
  useEffect(() => {
    const searchParams = new URLSearchParams(window.location.search);
    const urlToken = searchParams.get("token");

    const storedUser = localStorage.getItem("user");
    const localToken = localStorage.getItem("token");

    const token = urlToken || localToken;

    if (!token) {
      navigate("/login");
      return;
    }

    if (urlToken) {
      localStorage.setItem("token", urlToken);
      // Remove token from URL to keep it clean
      window.history.replaceState({}, document.title, window.location.pathname);
      fetchUserProfile(urlToken);
    } else if (storedUser) {
      setUser(JSON.parse(storedUser));
      fetchOrders(token);
    } else {
      fetchUserProfile(token);
    }
  }, [navigate]);

  /* ================= FETCH USER PROFILE ================= */
  const fetchUserProfile = async (token) => {
    try {
      const res = await fetch(`http://localhost:3000/api/profile`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      if (res.ok) {
        localStorage.setItem("user", JSON.stringify(data));
        setUser(data);
        fetchOrders(token);
      } else {
        localStorage.removeItem("token");
        navigate("/login");
      }
    } catch (error) {
      console.error("Profile fetch error:", error);
      navigate("/login");
    }
  };

  /* ================= FETCH ORDERS ================= */
  const fetchOrders = async (token) => {
    try {
      const res = await fetch(`${API_URL}/orders`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      const data = await res.json();

      if (res.ok && Array.isArray(data)) {
        setOrders(data);

        const uniqueAddresses = [];
        data.forEach((order) => {
          if (order.shippingAddress) {
            const exists = uniqueAddresses.some(
              (addr) =>
                addr.addressLine1 === order.shippingAddress.addressLine1 &&
                addr.postalCode === order.shippingAddress.postalCode
            );
            if (!exists) uniqueAddresses.push(order.shippingAddress);
          }
        });

        setAddresses(uniqueAddresses);
      }
    } catch (error) {
      console.error(error);
    }
  };

  /* ================= LOGOUT ================= */
  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    toast.success("Logged out successfully");
    navigate("/");
  };

  /* ================= HELPERS ================= */
  const getStatusColor = (status) => {
    const colors = {
      Delivered: "bg-emerald-100 text-emerald-700",
      Shipped: "bg-blue-100 text-blue-700",
      Processing: "bg-amber-100 text-amber-700",
      Pending: "bg-slate-100 text-slate-700",
      Cancelled: "bg-red-100 text-red-700"
    };
    return colors[status] || colors.Pending;
  };

  const getStatusIcon = (status) => {
    if (status === "Delivered") return <CheckCircle className="w-3 h-3" />;
    if (status === "Shipped") return <Truck className="w-3 h-3" />;
    return <Clock className="w-3 h-3" />;
  };

  if (!user) return null;

  /* ================= MOBILE LAYOUT ================= */
  if (isMobile) {
    return (
      <main className="min-h-screen bg-slate-50 pb-20">
        {/* Mobile Header */}
        <div className="bg-white px-4 py-6 shadow-sm">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 bg-gradient-to-br from-indigo-500 to-violet-600 rounded-2xl flex items-center justify-center shadow-lg">
              <span className="text-white text-2xl font-bold">
                {user.username?.[0]?.toUpperCase() || "U"}
              </span>
            </div>
            <div>
              <h1 className="text-lg font-bold text-slate-900">{user.username}</h1>
              {/* <p className="text-sm text-slate-500">{user.email}</p> */}
            </div>
          </div>
        </div>

        {/* Mobile Tabs */}
        <div className="px-4 py-4">
          <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
            {[
              { id: "profile", label: "Profile", icon: User },
              { id: "orders", label: "Orders", icon: ShoppingBag },
              { id: "addresses", label: "Addresses", icon: MapPin },
              { id: "wishlist", label: "Wishlist", icon: Heart },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-full text-sm font-semibold whitespace-nowrap transition-all ${activeTab === tab.id
                    ? "bg-indigo-600 text-white shadow-md shadow-indigo-200"
                    : "bg-white text-slate-600 border border-slate-200"
                  }`}
              >
                <tab.icon className="w-4 h-4" />
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Mobile Content */}
        <div className="px-4 space-y-4">
          {/* Profile Tab */}
          {activeTab === "profile" && (
            <>
              <div className="bg-white rounded-2xl p-5 shadow-sm">
                <h2 className="font-bold text-slate-900 mb-4 flex items-center gap-2">
                  <Mail className="w-4 h-4 text-indigo-500" />
                  Contact Information
                </h2>
                <div className="space-y-3">
                  <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-xl">
                    <div className="w-10 h-10 bg-indigo-100 rounded-lg flex items-center justify-center">
                      <Mail className="w-4 h-4 text-indigo-600" />
                    </div>
                    <div>
                      <p className="text-xs text-slate-500">Email</p>
                      <p className="text-sm font-semibold text-slate-900">{user.email}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-xl">
                    <div className="w-10 h-10 bg-emerald-100 rounded-lg flex items-center justify-center">
                      <Phone className="w-4 h-4 text-emerald-600" />
                    </div>
                    <div>
                      <p className="text-xs text-slate-500">Phone</p>
                      <p className="text-sm font-semibold text-slate-900">
                        {addresses[0]?.phone || "Not provided"}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-2xl p-5 shadow-sm">
                <h2 className="font-bold text-slate-900 mb-4 flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-indigo-500" />
                  Saved Addresses
                </h2>
                {addresses.length === 0 ? (
                  <p className="text-sm text-slate-500 text-center py-4">No saved addresses</p>
                ) : (
                  addresses.map((address, index) => (
                    <div key={index} className="border border-slate-200 rounded-xl p-4 mb-3 bg-slate-50/50">
                      <p className="font-bold text-slate-900">{address.fullName}</p>
                      <p className="text-sm text-slate-600 mt-1">{address.addressLine1}</p>
                      <p className="text-sm text-slate-600">{address.city}, {address.state}</p>
                      <div className="flex items-center gap-2 mt-2 text-sm text-slate-500">
                        <Phone className="w-3 h-3" />
                        {address.phone}
                      </div>
                    </div>
                  ))
                )}
              </div>
            </>
          )}

          {/* Orders Tab */}
          {activeTab === "orders" && (
            <div className="space-y-3">
              {orders.length === 0 ? (
                <div className="bg-white p-8 rounded-2xl shadow-sm text-center">
                  <ShoppingBag className="mx-auto mb-3 text-slate-300" size={48} />
                  <p className="text-slate-500 font-medium">No orders yet</p>
                </div>
              ) : (
                orders.map((order) => (
                  <div key={order._id} className="bg-white rounded-2xl shadow-sm overflow-hidden">
                    <div
                      className="p-4 cursor-pointer"
                      onClick={() => setExpandedOrder(expandedOrder === order._id ? null : order._id)}
                    >
                      <div className="flex justify-between items-start mb-2">
                        <div>
                          <p className="font-bold text-slate-900">#{order._id.slice(-6).toUpperCase()}</p>
                          <p className="text-xs text-slate-500 flex items-center gap-1 mt-1">
                            <Calendar className="w-3 h-3" />
                            {new Date(order.createdAt).toLocaleDateString()}
                          </p>
                        </div>
                        <div className="text-right">
                          <p className="font-bold text-slate-900">₹{order.totalAmount}</p>
                          <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-semibold mt-1 ${getStatusColor(order.status)}`}>
                            {getStatusIcon(order.status)}
                            {order.status}
                          </span>
                        </div>
                      </div>
                      <div className="flex items-center justify-between mt-3 pt-3 border-t border-slate-100">
                        <p className="text-xs text-slate-500">{order.items.length} items</p>
                        <ChevronRight className={`w-5 h-5 text-slate-400 transition-transform ${expandedOrder === order._id ? 'rotate-90' : ''}`} />
                      </div>
                    </div>

                    {/* Expanded Items */}
                    {expandedOrder === order._id && (
                      <div className="px-4 pb-4 space-y-3 bg-slate-50/50">
                        {order.items.map((item) => (
                          <div key={item._id} className="flex gap-3 py-2">
                            <div className="w-14 h-14 bg-white rounded-lg overflow-hidden shadow-sm flex-shrink-0">
                              {item.productId?.images?.[0] ? (
                                <img src={item.productId.images[0]} alt={item.name} className="w-full h-full object-cover" />
                              ) : (
                                <div className="w-full h-full bg-slate-200 flex items-center justify-center">
                                  <Package className="w-5 h-5 text-slate-400" />
                                </div>
                              )}
                            </div>
                            <div className="flex-1 min-w-0">
                              <p className="text-sm font-semibold text-slate-900 truncate">{item.name}</p>
                              <p className="text-xs text-slate-500 mt-0.5">Qty: {item.quantity}</p>
                              <p className="text-sm font-bold text-slate-900 mt-1">₹{item.price * item.quantity}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                ))
              )}
            </div>
          )}

          {/* Addresses Tab */}
          {activeTab === "addresses" && (
            <div className="bg-white rounded-2xl p-5 shadow-sm">
              <h2 className="font-bold text-slate-900 mb-4">Saved Addresses</h2>
              {addresses.length === 0 ? (
                <div className="text-center py-8">
                  <MapPin className="mx-auto mb-3 text-slate-300" size={48} />
                  <p className="text-slate-500">No addresses saved</p>
                </div>
              ) : (
                addresses.map((address, index) => (
                  <div key={index} className="border border-slate-200 rounded-xl p-4 mb-3 relative">
                    <div className="absolute top-3 right-3 flex gap-2">
                      <button className="p-1.5 hover:bg-slate-100 rounded-lg text-slate-400">
                        <span className="sr-only">Edit</span>
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" /></svg>
                      </button>
                    </div>
                    <p className="font-bold text-slate-900 pr-8">{address.fullName}</p>
                    <p className="text-sm text-slate-600 mt-1">{address.addressLine1}</p>
                    {address.addressLine2 && <p className="text-sm text-slate-600">{address.addressLine2}</p>}
                    <p className="text-sm text-slate-600 mt-1">{address.city}, {address.state} {address.postalCode}</p>
                    <div className="flex items-center gap-2 mt-3 pt-3 border-t border-slate-100 text-sm text-slate-600">
                      <Phone className="w-4 h-4" />
                      {address.phone}
                    </div>
                  </div>
                ))
              )}
              <button className="w-full mt-4 py-3 border-2 border-dashed border-slate-300 rounded-xl text-slate-500 font-semibold hover:border-indigo-500 hover:text-indigo-600 transition-colors flex items-center justify-center gap-2">
                <MapPin className="w-4 h-4" />
                Add New Address
              </button>
            </div>
          )}

          {activeTab === "wishlist" && (
            <div className="space-y-4">
              {wishlistItems.length === 0 ? (
                <div className="bg-white p-8 rounded-2xl shadow-sm text-center">
                  <Heart className="mx-auto mb-3 text-slate-300" size={48} />
                  <p className="text-slate-500 font-medium">Your wishlist is empty</p>
                </div>
              ) : (
                wishlistItems.map((item) => (
                  <div
                    key={item._id}
                    className="bg-white rounded-2xl shadow-sm p-4 flex gap-3"
                  >
                    <img
                      src={item.images?.[0]}
                      alt={item.name}
                      className="w-20 h-24 object-cover rounded-xl"
                    />
                    <div className="flex-1">
                      <h3 className="font-semibold text-slate-900 text-sm">
                        {item.name}
                      </h3>
                      <p className="font-bold mt-1">₹{item.price}</p>

                      <button
                        onClick={() => removeFromWishlist(item._id)}
                        className="mt-2 text-xs text-red-600 font-semibold"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          )}

          {/* Logout Button */}
          <button
            onClick={handleLogout}
            className="w-full bg-white border border-red-200 text-red-600 py-4 rounded-2xl font-semibold flex items-center justify-center gap-2 hover:bg-red-50 transition-colors shadow-sm"
          >
            <LogOut className="w-5 h-5" />
            Logout
          </button>
        </div>
      </main>
    );
  }

  /* ================= TABLET LAYOUT ================= */
  if (isTablet) {
    return (
      <main className="min-h-screen bg-slate-50 pb-10">
        <div className="max-w-4xl mx-auto px-4 py-6">

          {/* Tablet Header */}
          <div className="bg-white rounded-2xl shadow-sm p-6 mb-6">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 bg-gradient-to-br from-indigo-500 to-violet-600 rounded-2xl flex items-center justify-center shadow-lg">
                <span className="text-white text-2xl font-bold">
                  {user.username?.[0]?.toUpperCase() || "U"}
                </span>
              </div>
              <div>
                <h1 className="text-xl font-bold text-slate-900">{user.username}</h1>
                {/* <p className="text-sm text-slate-500">{user.email}</p> */}
              </div>
            </div>
          </div>

          {/* Tablet Tabs - Horizontal Scrollable */}
          <div className="flex gap-2 overflow-x-auto pb-4 mb-6 scrollbar-hide">
            {[
              { id: "profile", label: "My Profile", icon: User },
              { id: "orders", label: "My Orders", icon: ShoppingBag },
              { id: "addresses", label: "Saved Addresses", icon: MapPin },
              { id: "wishlist", label: "Wishlist", icon: Heart },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold whitespace-nowrap transition-all ${activeTab === tab.id
                    ? "bg-indigo-600 text-white shadow-md shadow-indigo-200"
                    : "bg-white text-slate-600 border border-slate-200 hover:border-indigo-300"
                  }`}
              >
                <tab.icon className="w-4 h-4" />
                {tab.label}
              </button>
            ))}
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold text-red-600 bg-red-50 hover:bg-red-100 whitespace-nowrap transition-colors"
            >
              <LogOut className="w-4 h-4" />
              Logout
            </button>
          </div>

          {/* Tablet Content */}
          <div className="space-y-4">
            {/* Profile */}
            {activeTab === "profile" && (
              <div className="bg-white rounded-2xl shadow-sm p-6">
                <h2 className="font-bold text-slate-900 mb-6 text-lg">Contact Information</h2>
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="p-4 bg-slate-50 rounded-xl">
                    <p className="text-xs text-slate-500 uppercase tracking-wide mb-1">Email</p>
                    <p className="font-semibold text-slate-900">{user.email}</p>
                  </div>
                  <div className="p-4 bg-slate-50 rounded-xl">
                    <p className="text-xs text-slate-500 uppercase tracking-wide mb-1">Phone</p>
                    <p className="font-semibold text-slate-900">{addresses[0]?.phone || "Not provided"}</p>
                  </div>
                </div>
              </div>
            )}

            {/* Orders */}
            {activeTab === "orders" && (
              <div className="space-y-4">
                {orders.length === 0 ? (
                  <div className="bg-white p-12 rounded-2xl shadow-sm text-center">
                    <ShoppingBag className="mx-auto mb-4 text-slate-300" size={64} />
                    <p className="text-slate-500 font-medium text-lg">No orders placed yet</p>
                  </div>
                ) : (
                  orders.map((order) => (
                    <div key={order._id} className="bg-white rounded-2xl shadow-sm p-5">
                      <div className="flex justify-between items-start mb-4">
                        <div>
                          <div className="flex items-center gap-3">
                            <p className="font-bold text-slate-900">#{order._id.slice(-6).toUpperCase()}</p>
                            <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold ${getStatusColor(order.status)}`}>
                              {getStatusIcon(order.status)}
                              {order.status}
                            </span>
                          </div>
                          <p className="text-sm text-slate-500 mt-1 flex items-center gap-1">
                            <Calendar className="w-3.5 h-3.5" />
                            {new Date(order.createdAt).toLocaleDateString()}
                          </p>
                        </div>
                        <p className="font-bold text-lg text-slate-900">₹{order.totalAmount}</p>
                      </div>

                      <div className="grid grid-cols-2 gap-3">
                        {order.items.map((item) => (
                          <div key={item._id} className="flex gap-3 p-3 bg-slate-50 rounded-xl">
                            <div className="w-14 h-14 bg-white rounded-lg overflow-hidden shadow-sm flex-shrink-0">
                              {item.productId?.images?.[0] ? (
                                <img src={item.productId.images[0]} alt={item.name} className="w-full h-full object-cover" />
                              ) : (
                                <div className="w-full h-full bg-slate-200 flex items-center justify-center">
                                  <Package className="w-5 h-5 text-slate-400" />
                                </div>
                              )}
                            </div>
                            <div className="flex-1 min-w-0">
                              <p className="font-semibold text-slate-900 text-sm truncate">{item.name}</p>
                              <p className="text-xs text-slate-500 mt-0.5">Qty: {item.quantity}</p>
                              <p className="font-bold text-slate-900 mt-1 text-sm">₹{item.price * item.quantity}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))
                )}
              </div>
            )}

            {/* Addresses */}
            {activeTab === "addresses" && (
              <div className="grid md:grid-cols-2 gap-4">
                {addresses.length === 0 ? (
                  <div className="md:col-span-2 bg-white p-12 rounded-2xl shadow-sm text-center">
                    <MapPin className="mx-auto mb-4 text-slate-300" size={64} />
                    <p className="text-slate-500 font-medium text-lg">No saved addresses</p>
                  </div>
                ) : (
                  addresses.map((address, index) => (
                    <div key={index} className="bg-white rounded-2xl shadow-sm p-5 border border-slate-100 hover:border-indigo-200 transition-colors">
                      <div className="flex items-start justify-between">
                        <div className="p-2 bg-indigo-50 rounded-lg">
                          <MapPin className="w-4 h-4 text-indigo-600" />
                        </div>
                        <div className="flex gap-2">
                          <button className="p-2 hover:bg-slate-100 rounded-lg text-slate-400 hover:text-indigo-600 transition-colors">
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" /></svg>
                          </button>
                        </div>
                      </div>
                      <p className="font-bold text-slate-900 mt-3">{address.fullName}</p>
                      <p className="text-sm text-slate-600 mt-1">{address.addressLine1}</p>
                      <p className="text-sm text-slate-600">{address.city}, {address.state} {address.postalCode}</p>
                      <div className="flex items-center gap-2 mt-3 pt-3 border-t border-slate-100 text-sm text-slate-600">
                        <Phone className="w-4 h-4" />
                        {address.phone}
                      </div>
                    </div>
                  ))
                )}
              </div>
            )}

            {/* Wishlist Placeholder */}
            {activeTab === "wishlist" && (
              <div className="space-y-4">
                {wishlistItems.length === 0 ? (
                  <div className="bg-white p-8 rounded-2xl shadow-sm text-center">
                    <Heart className="mx-auto mb-3 text-slate-300" size={48} />
                    <p className="text-slate-500 font-medium">Your wishlist is empty</p>
                  </div>
                ) : (
                  wishlistItems.map((item) => (
                    <div
                      key={item._id}
                      className="bg-white rounded-2xl shadow-sm p-4 flex gap-3"
                    >
                      <img
                        src={item.images?.[0]}
                        alt={item.name}
                        className="w-20 h-24 object-cover rounded-xl"
                      />
                      <div className="flex-1">
                        <h3 className="font-semibold text-slate-900 text-sm">
                          {item.name}
                        </h3>
                        <p className="font-bold mt-1">₹{item.price}</p>

                        <button
                          onClick={() => removeFromWishlist(item._id)}
                          className="mt-2 text-xs text-red-600 font-semibold"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            )}
          </div>
        </div>
      </main>
    );
  }

  /* ================= DESKTOP LAYOUT ================= */
  return (
    <main className="min-h-screen bg-slate-50">
      <div className="max-w-7xl mx-auto px-6 py-10">
        <div className="flex gap-8">

          {/* Left Sidebar */}
          <aside className="w-72 flex-shrink-0">
            <div className="bg-white rounded-2xl shadow-sm p-6 sticky top-6">
              {/* User Profile Card */}
              <div className="text-center pb-6 border-b border-slate-100">
                <div className="w-20 h-20 bg-gradient-to-br from-indigo-500 to-violet-600 rounded-2xl flex items-center justify-center mx-auto shadow-lg shadow-indigo-200 mb-4">
                  <span className="text-white text-3xl font-bold">
                    {user.username?.[0]?.toUpperCase() || "U"}
                  </span>
                </div>
                <h1 className="font-bold text-slate-900 text-lg">{user.username}</h1>
                {/* <p className="text-sm text-slate-500 mt-1">{user.email}</p> */}
              </div>

              {/* Navigation */}
              <nav className="mt-6 space-y-1">
                {[
                  { id: "profile", label: "My Profile", icon: User },
                  { id: "orders", label: "My Orders", icon: ShoppingBag },
                  { id: "addresses", label: "Saved Addresses", icon: MapPin },
                  { id: "wishlist", label: "Wishlist", icon: Heart },
                ].map((item) => (
                  <button
                    key={item.id}
                    onClick={() => setActiveTab(item.id)}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all ${activeTab === item.id
                        ? "bg-indigo-600 text-white shadow-md shadow-indigo-200"
                        : "text-slate-600 hover:bg-slate-50"
                      }`}
                  >
                    <item.icon className={`w-5 h-5 ${activeTab === item.id ? 'text-white' : 'text-slate-400'}`} />
                    {item.label}
                    {activeTab === item.id && <ChevronRight className="w-4 h-4 ml-auto" />}
                  </button>
                ))}

                <div className="h-px bg-slate-100 my-4"></div>

                <button
                  onClick={handleLogout}
                  className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold text-red-600 hover:bg-red-50 transition-colors"
                >
                  <LogOut className="w-5 h-5" />
                  Logout
                </button>
              </nav>
            </div>
          </aside>

          {/* Right Content */}
          <div className="flex-1 min-w-0">

            {/* Profile Tab */}
            {activeTab === "profile" && (
              <div className="space-y-6">
                <div className="bg-white rounded-2xl shadow-sm p-8">
                  <h2 className="text-xl font-bold text-slate-900 mb-6 flex items-center gap-2">
                    <div className="p-2 bg-indigo-50 rounded-lg">
                      <User className="w-5 h-5 text-indigo-600" />
                    </div>
                    Contact Information
                  </h2>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="p-5 bg-slate-50 rounded-2xl border border-slate-100">
                      <div className="flex items-center gap-3 mb-3">
                        <div className="w-10 h-10 bg-white rounded-xl shadow-sm flex items-center justify-center">
                          <Mail className="w-5 h-5 text-indigo-600" />
                        </div>
                        <div>
                          <p className="text-xs text-slate-500 uppercase tracking-wide font-semibold">Email Address</p>
                          <p className="font-semibold text-slate-900">{user.email}</p>
                        </div>
                      </div>
                    </div>

                    <div className="p-5 bg-slate-50 rounded-2xl border border-slate-100">
                      <div className="flex items-center gap-3 mb-3">
                        <div className="w-10 h-10 bg-white rounded-xl shadow-sm flex items-center justify-center">
                          <Phone className="w-5 h-5 text-emerald-600" />
                        </div>
                        <div>
                          <p className="text-xs text-slate-500 uppercase tracking-wide font-semibold">Phone Number</p>
                          <p className="font-semibold text-slate-900">{addresses[0]?.phone || "Not provided"}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded-2xl shadow-sm p-8">
                  <h2 className="text-xl font-bold text-slate-900 mb-6 flex items-center gap-2">
                    <div className="p-2 bg-indigo-50 rounded-lg">
                      <MapPin className="w-5 h-5 text-indigo-600" />
                    </div>
                    Saved Addresses
                  </h2>

                  {addresses.length === 0 ? (
                    <div className="text-center py-12 bg-slate-50 rounded-2xl border border-dashed border-slate-200">
                      <MapPin className="mx-auto mb-3 text-slate-300" size={48} />
                      <p className="text-slate-500 font-medium">No saved addresses yet</p>
                      <button className="mt-4 px-6 py-2 bg-indigo-600 text-white rounded-xl text-sm font-semibold hover:bg-indigo-700 transition-colors">
                        Add New Address
                      </button>
                    </div>
                  ) : (
                    <div className="grid md:grid-cols-2 gap-4">
                      {addresses.map((address, index) => (
                        <div
                          key={index}
                          className="p-5 border border-slate-200 rounded-2xl hover:border-indigo-300 hover:shadow-md transition-all duration-300 group"
                        >
                          <div className="flex items-start justify-between mb-3">
                            <div className="p-2 bg-indigo-50 rounded-lg group-hover:bg-indigo-100 transition-colors">
                              <MapPin className="w-5 h-5 text-indigo-600" />
                            </div>
                            <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                              <button className="p-2 hover:bg-slate-100 rounded-lg text-slate-400 hover:text-indigo-600 transition-colors">
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" /></svg>
                              </button>
                              <button className="p-2 hover:bg-red-50 rounded-lg text-slate-400 hover:text-red-600 transition-colors">
                                <X className="w-4 h-4" />
                              </button>
                            </div>
                          </div>
                          <p className="font-bold text-slate-900 text-lg">{address.fullName}</p>
                          <p className="text-slate-600 mt-2">{address.addressLine1}</p>
                          {address.addressLine2 && <p className="text-slate-600">{address.addressLine2}</p>}
                          <p className="text-slate-600 mt-1">{address.city}, {address.state} {address.postalCode}</p>
                          <p className="text-slate-500 mt-1">{address.country}</p>
                          <div className="flex items-center gap-2 mt-4 pt-4 border-t border-slate-100">
                            <Phone className="w-4 h-4 text-slate-400" />
                            <span className="text-sm font-medium text-slate-700">{address.phone}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Orders Tab */}
            {activeTab === "orders" && (
              <div className="space-y-6">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-xl font-bold text-slate-900">My Orders</h2>
                  <span className="text-sm text-slate-500">{orders.length} orders</span>
                </div>

                {orders.length === 0 ? (
                  <div className="bg-white rounded-2xl shadow-sm p-16 text-center">
                    <ShoppingBag className="mx-auto mb-4 text-slate-300" size={80} />
                    <p className="text-slate-500 font-medium text-lg">No orders placed yet</p>
                    <button
                      onClick={() => navigate("/")}
                      className="mt-6 px-8 py-3 bg-indigo-600 text-white rounded-xl font-semibold hover:bg-indigo-700 transition-colors shadow-lg shadow-indigo-200"
                    >
                      Start Shopping
                    </button>
                  </div>
                ) : (
                  orders.map((order) => (
                    <div key={order._id} className="bg-white rounded-2xl shadow-sm p-6 hover:shadow-md transition-shadow">
                      {/* Order Header */}
                      <div className="flex items-center justify-between pb-5 border-b border-slate-100">
                        <div className="flex items-center gap-4">
                          <div className="p-3 bg-indigo-50 rounded-xl">
                            <Package className="w-6 h-6 text-indigo-600" />
                          </div>
                          <div>
                            <div className="flex items-center gap-3">
                              <p className="font-bold text-slate-900 text-lg">Order #{order._id.slice(-6).toUpperCase()}</p>
                              <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(order.status)}`}>
                                {getStatusIcon(order.status)}
                                {order.status}
                              </span>
                            </div>
                            <p className="text-sm text-slate-500 mt-1 flex items-center gap-2">
                              <Calendar className="w-4 h-4" />
                              Placed on {new Date(order.createdAt).toLocaleDateString(undefined, { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
                            </p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="text-2xl font-bold text-slate-900">₹{order.totalAmount}</p>
                          <p className="text-sm text-slate-500 mt-1 flex items-center justify-end gap-1">
                            <CreditCard className="w-4 h-4" />
                            {order.paymentMethod === "cod" ? "Cash on Delivery" : "Online Payment"}
                          </p>
                        </div>
                      </div>

                      {/* Order Items */}
                      <div className="mt-5 space-y-4">
                        {order.items.map((item) => (
                          <div key={item._id} className="flex gap-5 p-4 bg-slate-50 rounded-xl hover:bg-white hover:shadow-md transition-all duration-300 border border-transparent hover:border-slate-100">
                            <div className="w-24 h-32 bg-white rounded-xl overflow-hidden shadow-sm flex-shrink-0">
                              {item.productId?.images?.[0] ? (
                                <img
                                  src={item.productId.images[0]}
                                  alt={item.name}
                                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                                />
                              ) : (
                                <div className="w-full h-full bg-slate-200 flex items-center justify-center">
                                  <Package className="w-8 h-8 text-slate-400" />
                                </div>
                              )}
                            </div>
                            <div className="flex-1 flex flex-col justify-between py-1">
                              <div>
                                <h3 className="font-bold text-slate-900 text-lg hover:text-indigo-600 transition-colors cursor-pointer">
                                  {item.name}
                                </h3>
                                <div className="flex gap-3 mt-2">
                                  <span className="px-3 py-1 bg-white rounded-lg text-xs font-medium text-slate-600 shadow-sm border border-slate-100">
                                    Size: {item.sizes}
                                  </span>
                                  <span className="px-3 py-1 bg-white rounded-lg text-xs font-medium text-slate-600 shadow-sm border border-slate-100">
                                    Color: {item.colors}
                                  </span>
                                  <span className="px-3 py-1 bg-white rounded-lg text-xs font-medium text-slate-600 shadow-sm border border-slate-100">
                                    Qty: {item.quantity}
                                  </span>
                                </div>
                              </div>
                              <div className="flex items-center justify-between">
                                <p className="text-sm text-slate-500">Item #{item._id.slice(-4)}</p>
                                <p className="text-xl font-bold text-slate-900">₹{item.price * item.quantity}</p>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>

                      {/* Order Footer */}
                      <div className="mt-5 pt-5 border-t border-slate-100 flex items-center justify-between">
                        <div className="flex items-center gap-2 text-sm text-slate-500">
                          <Truck className="w-4 h-4" />
                          Delivered to: {order.shippingAddress?.city}
                        </div>
                        <button className="px-6 py-2.5 bg-slate-900 text-white rounded-xl text-sm font-semibold hover:bg-slate-800 transition-colors flex items-center gap-2">
                          Track Order
                          <ChevronRight className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            )}

            {/* Addresses Tab */}
            {activeTab === "addresses" && (
              <div className="bg-white rounded-2xl shadow-sm p-8">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
                    <div className="p-2 bg-indigo-50 rounded-lg">
                      <MapPin className="w-5 h-5 text-indigo-600" />
                    </div>
                    Saved Addresses
                  </h2>
                  <button className="px-5 py-2.5 bg-indigo-600 text-white rounded-xl text-sm font-semibold hover:bg-indigo-700 transition-colors shadow-lg shadow-indigo-200 flex items-center gap-2">
                    <MapPin className="w-4 h-4" />
                    Add New Address
                  </button>
                </div>

                {addresses.length === 0 ? (
                  <div className="text-center py-16 bg-slate-50 rounded-2xl border border-dashed border-slate-200">
                    <MapPin className="mx-auto mb-4 text-slate-300" size={64} />
                    <p className="text-slate-500 font-medium text-lg">No saved addresses yet</p>
                    <p className="text-slate-400 text-sm mt-2">Add your delivery address for faster checkout</p>
                  </div>
                ) : (
                  <div className="grid md:grid-cols-2 gap-6">
                    {addresses.map((address, index) => (
                      <div
                        key={index}
                        className="p-6 border-2 border-slate-100 rounded-2xl hover:border-indigo-200 hover:shadow-lg transition-all duration-300 group relative"
                      >
                        <div className="absolute top-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                          <button className="p-2 bg-white shadow-sm rounded-lg text-slate-400 hover:text-indigo-600 transition-colors">
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" /></svg>
                          </button>
                          <button className="p-2 bg-white shadow-sm rounded-lg text-slate-400 hover:text-red-600 transition-colors">
                            <X className="w-4 h-4" />
                          </button>
                        </div>

                        <div className="flex items-start gap-4">
                          <div className="p-3 bg-indigo-50 rounded-xl group-hover:bg-indigo-100 transition-colors">
                            <MapPin className="w-6 h-6 text-indigo-600" />
                          </div>
                          <div className="flex-1 pr-16">
                            <p className="font-bold text-slate-900 text-lg">{address.fullName}</p>
                            <p className="text-slate-600 mt-2 leading-relaxed">{address.addressLine1}</p>
                            {address.addressLine2 && <p className="text-slate-600">{address.addressLine2}</p>}
                            <p className="text-slate-600 mt-1">{address.city}, {address.state} {address.postalCode}</p>
                            <p className="text-slate-500">{address.country}</p>

                            <div className="flex items-center gap-3 mt-4 pt-4 border-t border-slate-100">
                              <div className="flex items-center gap-2 px-3 py-1.5 bg-slate-100 rounded-lg">
                                <Phone className="w-4 h-4 text-slate-500" />
                                <span className="text-sm font-medium text-slate-700">{address.phone}</span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Wishlist Tab */}
            {activeTab === "wishlist" && (
              <div className="space-y-6">
                {wishlistItems.length === 0 ? (
                  <div className="bg-white rounded-2xl shadow-sm p-16 text-center">
                    <Heart className="mx-auto mb-4 text-slate-200" size={80} />
                    <h2 className="text-xl font-bold text-slate-900 mb-2">
                      Your Wishlist is Empty
                    </h2>
                    <p className="text-slate-500 mb-8">
                      Save items you love and they'll appear here
                    </p>
                    <button
                      onClick={() => navigate("/")}
                      className="px-8 py-3 bg-indigo-600 text-white rounded-xl font-semibold hover:bg-indigo-700 transition-colors shadow-lg shadow-indigo-200"
                    >
                      Explore Products
                    </button>
                  </div>
                ) : (
                  <div className="grid md:grid-cols-3 gap-6">
                    {wishlistItems.map((item) => (
                      <div
                        key={item._id}
                        className="bg-white rounded-2xl shadow-sm p-4 hover:shadow-md transition"
                      >
                        <img
                          src={item.images?.[0]}
                          alt={item.name}
                          className="w-full h-48 object-cover rounded-xl mb-4"
                        />

                        <h3 className="font-semibold text-slate-900">
                          {item.name}
                        </h3>

                        <p className="text-lg font-bold mt-2">
                          ₹{item.price}
                        </p>

                        <button
                          onClick={() => removeFromWishlist(item._id)}
                          className="mt-4 w-full bg-red-50 text-red-600 py-2 rounded-xl font-semibold hover:bg-red-100 transition"
                        >
                          Remove
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </main>
  );
};

export default Profile;