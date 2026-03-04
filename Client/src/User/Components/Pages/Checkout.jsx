import { useEffect, useState } from "react";
import { useLocation, useNavigate, Link } from "react-router-dom";
import { useCart } from "../Cartcontext";
import toast from "react-hot-toast";
import { 
  ShieldCheck, 
  Truck, 
  RefreshCcw, 
  CreditCard, 
  Wallet, 
  MapPin,
  ChevronRight,
  Lock
} from "lucide-react";

const API_URL = "http://127.0.0.1:3000/api";

const Checkout = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { clearCart } = useCart();

  const { pathname } = useLocation();

  const isCart = pathname === "/cart";
  const isCheckout = pathname === "/checkout";
  const isPayment = pathname === "/order-status";

  const { cartItems, total } = location.state || {};

  useEffect(() => {
    if (!cartItems || cartItems.length === 0) {
      navigate("/cart");
    }
  }, [cartItems, navigate]);

  const [paymentMethod, setPaymentMethod] = useState("COD");
  const [loading, setLoading] = useState(false);
const [savedAddresses, setSavedAddresses] = useState([]);
const [selectedAddressIndex, setSelectedAddressIndex] = useState(0);
const [useSavedAddress, setUseSavedAddress] = useState(true);
const [showAddressModal, setShowAddressModal] = useState(false);
const [onlineMethod, setOnlineMethod] = useState("UPI");
const [upiId, setUpiId] = useState("");


useEffect(() => {
  console.log("Selected Payment Method:", paymentMethod);
}, [paymentMethod]);

useEffect(() => {
  const fetchOrders = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await fetch(`${API_URL}/orders`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await res.json();
      console.log("Orders API:", data);

      // ✅ Your API returns array directly
     if (res.ok && Array.isArray(data) && data.length > 0) {
  const lastOrder = data[data.length - 1];

  if (lastOrder.shippingAddress) {
    setSavedAddresses([lastOrder.shippingAddress]);
    setSelectedAddressIndex(0);
  }
} else {
  setShowAddressModal(true); // 👈 show form if no address
}

    } catch (error) {
      console.error(error);
    }
  };

  fetchOrders();
}, []);

  const [shippingAddress, setShippingAddress] = useState({
    fullName: "",
    phone: "",
    addressLine1: "",
    addressLine2: "",
    city: "",
    state: "",
    postalCode: "",
    country: "India",
  });

  const handleChange = (e) => {
    setShippingAddress({
      ...shippingAddress,
      [e.target.name]: e.target.value,
    });
  };

  const handleDeleteAddress = (indexToDelete) => {
  setSavedAddresses((prev) => {
    const updated = prev.filter((_, index) => index !== indexToDelete);

    // If deleted selected address, reset selection
    if (selectedAddressIndex === indexToDelete) {
      setSelectedAddressIndex(0);
    }

    return updated;
  });
};


  const placeOrder = async () => {
    try {
      setLoading(true);

     const finalAddress =
  useSavedAddress && savedAddresses.length > 0
    ? savedAddresses[selectedAddressIndex]
    : shippingAddress;



// Validate only if using new address
if (!useSavedAddress) {
  if (
    !finalAddress.fullName ||
    !finalAddress.phone ||
    !finalAddress.addressLine1 ||
    !finalAddress.city ||
    !finalAddress.state ||
    !finalAddress.postalCode
  ) {
    toast.error("Please fill all required fields");
    setLoading(false);
    return;
  }
}

// ✅ UPI Validation
if (paymentMethod === "ONLINE" && onlineMethod === "UPI") {
  if (!upiId || !upiId.includes("@")) {
    toast.error("Enter valid UPI ID");
    setLoading(false);
    return;
  }
}

      const items = cartItems.map((item) => ({
        productId: item._id,
        name: item.name,
        price: item.price,
        quantity: item.quantity,
        sizes: item.selectedSize,
        colors: item.selectedColor,
      }));

      const token = localStorage.getItem("token");

      const res = await fetch(`${API_URL}/orders`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
       body: JSON.stringify({
  items,
  totalAmount: total,
  shippingAddress: finalAddress,
  paymentMethod,
  onlineMethod: paymentMethod === "ONLINE" ? onlineMethod : null,
}),

      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || "Order failed");
      }

     if (paymentMethod === "COD") {
  clearCart();
  toast.success("Order placed successfully");
  navigate(`/order-status/${data.order._id}`);
  return;
}


      openRazorpay(data.razorpayOrder);
    } catch (error) {
      console.error(error);
      toast.error(error.message || "Order failed");
      setLoading(false);
    }
  };

  const openRazorpay = (razorpayOrder) => {
    const token = localStorage.getItem("token");

   const options = {
  key: import.meta.env.VITE_RAZORPAY_KEY,
  amount: razorpayOrder.amount,
  currency: "INR",
  name: "Fashion",
  description: "Order Payment",
  order_id: razorpayOrder.id,

  handler: async function (response) {
    try {
      const verifyRes = await fetch(
        `${API_URL}/orders/verify-payment`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify(response),
        }
      );

      const verifyData = await verifyRes.json();

      if (!verifyRes.ok) {
        throw new Error(verifyData.message || "Payment verification failed");
      }

      clearCart();
      toast.success("Payment successful");
      navigate(`/order-status/${verifyData.order._id}`);
    } catch (err) {
      toast.error(err.message || "Payment verification failed");
      setLoading(false);
    }
  },

  // 👇 IMPORTANT PART
  method: {
    upi: true,
    card: true,
    netbanking: true,
    wallet: true,
  },

  config: {
    display: {
      blocks: {
        banks: {
          name: "Pay using UPI / Cards",
          instruments: [
            { method: "upi" },
            { method: "card" },
            { method: "netbanking" },
          ],
        },
      },
      sequence: ["block.banks"],
      preferences: {
        show_default_blocks: false,
      },
    },
  },

  prefill: {
    name: shippingAddress.fullName,
    contact: shippingAddress.phone,
  },

  theme: {
    color: "#111827",
  },
};

    const rzp = new window.Razorpay(options);

    rzp.on("payment.failed", function () {
      toast.error("Payment failed");
      setLoading(false);
    });

    rzp.open();
  };

  const subtotal = total;
  // const shipping = total > 999 ? 0 : 99;
  const shipping = 0; 
  const grandTotal = subtotal + shipping;

  return (
    <main className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-2xl font-bold tracking-tight text-slate-900">Payment</span>
          </div>
          
          {/* Step Indicator */}
          <div className="hidden sm:flex items-center gap-2 text-sm">
      {/* CART */}
      <Link
        to="/cart"
        className={`${
          isCart
            ? "font-semibold text-slate-900"
            : "text-slate-400 hover:text-slate-600"
        }`}
      >
        Cart
      </Link>

      <ChevronRight size={16} className="text-slate-300" />

      {/* CHECKOUT */}
      <span
        className={`${
          isCheckout
            ? "font-semibold text-slate-900"
            : "text-slate-400"
        }`}
      >
        Checkout
      </span>

      <ChevronRight size={16} className="text-slate-300" />

      {/* PAYMENT */}
      <span
        className={`${
          isPayment
            ? "font-semibold text-slate-900"
            : "text-slate-400"
        }`}
      >
        Payment
      </span>
    </div>

          <div className="flex items-center gap-4 text-slate-600">
            <ShieldCheck size={20} className="text-emerald-600" />
            <span className="text-sm hidden sm:inline">Secure Checkout</span>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
        <div className="lg:grid lg:grid-cols-12 lg:gap-12">
          
          {/* Left Column - Forms */}
          <div className="lg:col-span-7 space-y-6">

          {/* Previously Used Address */}
{savedAddresses.length > 0 &&
  savedAddresses.map((address, index) => (
    <div
      key={index}
      className="relative bg-white border border-slate-200 rounded-2xl p-6 shadow-sm"
    >
      <div className="flex items-start gap-4">

        {/* 🔘 Radio Button */}
        <input
          type="radio"
          checked={selectedAddressIndex === index}
          onChange={() => {
            setSelectedAddressIndex(index);
            setUseSavedAddress(true);
          }}
          className="mt-2 w-5 h-5 accent-slate-900 cursor-pointer"
        />

        {/* Address Info */}
        <div className="flex-1">
          <h3 className="font-bold text-slate-900">
            {address.fullName}
          </h3>

          <p className="text-sm text-slate-600 mt-1">
            {address.addressLine1}
          </p>

          <p className="text-sm text-slate-600">
            {address.city}, {address.state} - {address.postalCode}
          </p>

          <p className="text-sm text-slate-600 mt-1">
            📞 {address.phone}
          </p>

          {/* Delete Button */}
          <button
            onClick={() => handleDeleteAddress(index)}
            className="mt-3 text-sm text-red-600 font-semibold hover:underline"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  ))}



  
{/* ✅ Add New Address Button */}
{savedAddresses.length > 0 && (
  <button
    onClick={() => setShowAddressModal(true)}
    className="w-full border-2 border-dashed border-indigo-300 rounded-2xl p-6 text-center hover:border-indigo-500 hover:bg-indigo-50 transition-all"
  >
    <div className="flex flex-col items-center gap-2">
      <div className="w-12 h-12 bg-indigo-100 rounded-full flex items-center justify-center">
        <MapPin size={22} className="text-indigo-600" />
      </div>
      <p className="font-semibold text-indigo-600">Add New Address</p>
    </div>
  </button>
)}


       {/* Shipping Address */}
            {/* {(!useSavedAddress || !savedAddress) && (
            <section className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
              <div className="px-6 py-5 border-b border-slate-100 bg-slate-50/50">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-indigo-100 flex items-center justify-center">
                    <MapPin size={20} className="text-indigo-600" />
                  </div>
                  <div>
                    <h2 className="text-lg font-bold text-slate-900">Shipping Address</h2>
                    <p className="text-sm text-slate-500">Enter your delivery details</p>
                  </div>
                </div>
              </div>
              
              <div className="p-6 space-y-5">
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">
                      Full Name <span className="text-rose-500">*</span>
                    </label>
                    <input 
                      name="fullName" 
                      value={shippingAddress.fullName} 
                      onChange={handleChange} 
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 outline-none transition-all"
                      placeholder="John Doe"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">
                      Phone Number <span className="text-rose-500">*</span>
                    </label>
                    <input 
                      name="phone" 
                      value={shippingAddress.phone} 
                      onChange={handleChange} 
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 outline-none transition-all"
                      placeholder="+91 98765 43210"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Address Line 1 <span className="text-rose-500">*</span>
                  </label>
                  <input 
                    name="addressLine1" 
                    value={shippingAddress.addressLine1} 
                    onChange={handleChange} 
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 outline-none transition-all"
                    placeholder="House No., Building, Street"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Address Line 2 <span className="text-slate-400 font-normal">(Optional)</span>
                  </label>
                  <input 
                    name="addressLine2" 
                    value={shippingAddress.addressLine2} 
                    onChange={handleChange} 
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 outline-none transition-all"
                    placeholder="Apartment, Suite, Landmark"
                  />
                </div>

                <div className="grid sm:grid-cols-3 gap-5">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">
                      City <span className="text-rose-500">*</span>
                    </label>
                    <input 
                      name="city" 
                      value={shippingAddress.city} 
                      onChange={handleChange} 
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 outline-none transition-all"
                      placeholder="Mumbai"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">
                      State <span className="text-rose-500">*</span>
                    </label>
                    <input 
                      name="state" 
                      value={shippingAddress.state} 
                      onChange={handleChange} 
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 outline-none transition-all"
                      placeholder="Maharashtra"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">
                      Postal Code <span className="text-rose-500">*</span>
                    </label>
                    <input 
                      name="postalCode" 
                      value={shippingAddress.postalCode} 
                      onChange={handleChange} 
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 outline-none transition-all"
                      placeholder="400001"
                    />
                  </div>
                </div>
              </div>
            </section>
            )} */}
              {showAddressModal && (
  <div className="fixed inset-0 z-50 flex items-center justify-center p-4">

    {/* Overlay */}
    <div
      className="absolute inset-0 bg-black/40 backdrop-blur-sm"
      onClick={() => setShowAddressModal(false)}
    ></div>

    {/* Modal Box */}
    <div className="relative bg-white w-full max-w-2xl rounded-2xl shadow-2xl overflow-y-auto max-h-[90vh]">

      {/* Header */}
      <div className="px-6 py-4 border-b border-slate-200 flex justify-between items-center">
        <h2 className="text-lg font-bold text-slate-900">
          Add New Address
        </h2>
        <button
          onClick={() => setShowAddressModal(false)}
          className="text-slate-500 hover:text-slate-900 text-xl"
        >
          ✕
        </button>
      </div>

      {/* Form */}
      <div className="p-6 space-y-5">

        <div className="grid sm:grid-cols-2 gap-5">
          <input
            name="fullName"
            value={shippingAddress.fullName}
            onChange={handleChange}
            placeholder="Full Name"
            className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200"
          />

          <input
            name="phone"
            value={shippingAddress.phone}
            onChange={handleChange}
            placeholder="Phone Number"
            className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200"
          />
        </div>

        <input
          name="addressLine1"
          value={shippingAddress.addressLine1}
          onChange={handleChange}
          placeholder="Address Line 1"
          className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200"
        />

        <input
          name="addressLine2"
          value={shippingAddress.addressLine2}
          onChange={handleChange}
          placeholder="Address Line 2 (Optional)"
          className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200"
        />

        <div className="grid sm:grid-cols-3 gap-5">
          <input
            name="city"
            value={shippingAddress.city}
            onChange={handleChange}
            placeholder="City"
            className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200"
          />

          <input
            name="state"
            value={shippingAddress.state}
            onChange={handleChange}
            placeholder="State"
            className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200"
          />

          <input
            name="postalCode"
            value={shippingAddress.postalCode}
            onChange={handleChange}
            placeholder="Postal Code"
            className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200"
          />
        </div>

        {/* Buttons */}
        <div className="flex gap-3 pt-4">
          <button
            onClick={() => setShowAddressModal(false)}
            className="flex-1 border border-slate-300 py-3 rounded-xl font-semibold"
          >
            Cancel
          </button>

         <button
  onClick={() => {
  setSavedAddresses((prev) => {
    const updated = [...prev, shippingAddress];
    setSelectedAddressIndex(updated.length - 1);
    return updated;
  });

  setUseSavedAddress(true);
  setShowAddressModal(false);

  setShippingAddress({
    fullName: "",
    phone: "",
    addressLine1: "",
    addressLine2: "",
    city: "",
    state: "",
    postalCode: "",
    country: "India",
  });
}}
  className="flex-1 bg-slate-900 text-white py-3 rounded-xl font-semibold hover:bg-slate-800"
>
  Save Address
</button>

        </div>

      </div>
    </div>
  </div>
)}


            {/* Payment Method */}
            <section className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
              <div className="px-6 py-5 border-b border-slate-100 bg-slate-50/50">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-emerald-100 flex items-center justify-center">
                    <CreditCard size={20} className="text-emerald-600" />
                  </div>
                  <div>
                    <h2 className="text-lg font-bold text-slate-900">Payment Method</h2>
                    <p className="text-sm text-slate-500">Choose how you want to pay</p>
                  </div>
                </div>
              </div>

              <div className="p-6 space-y-4">
                <label 
                  onClick={() => setPaymentMethod("COD")}
                  className={`flex items-center gap-4 p-4 rounded-xl border-2 cursor-pointer transition-all ${
                    paymentMethod === "COD" 
                      ? "border-indigo-500 bg-indigo-50/50" 
                      : "border-slate-200 hover:border-slate-300"
                  }`}
                >
                  <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                    paymentMethod === "COD" ? "border-indigo-500" : "border-slate-300"
                  }`}>
                    {paymentMethod === "COD" && <div className="w-2.5 h-2.5 rounded-full bg-indigo-500" />}
                  </div>
                  <div className="w-12 h-12 rounded-lg bg-slate-100 flex items-center justify-center">
                    <Wallet size={24} className="text-slate-600" />
                  </div>
                  <div className="flex-1">
                    <p className="font-semibold text-slate-900">Cash on Delivery</p>
                    <p className="text-sm text-slate-500">Pay when you receive</p>
                  </div>
                </label>

              {/* ONLINE PAYMENT */}
<label
  onClick={() => setPaymentMethod("ONLINE")}
  className={`flex items-center gap-4 p-4 rounded-xl border-2 cursor-pointer transition-all ${
    paymentMethod === "ONLINE"
      ? "border-indigo-500 bg-indigo-50/50"
      : "border-slate-200 hover:border-slate-300"
  }`}
>
  <div
    className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
      paymentMethod === "ONLINE"
        ? "border-indigo-500"
        : "border-slate-300"
    }`}
  >
    {paymentMethod === "ONLINE" && (
      <div className="w-2.5 h-2.5 rounded-full bg-indigo-500" />
    )}
  </div>

  <div className="w-12 h-12 rounded-lg bg-slate-100 flex items-center justify-center">
    <CreditCard size={24} className="text-slate-600" />
  </div>

  <div className="flex-1">
    <p className="font-semibold text-slate-900">Online Payment</p>
    <p className="text-sm text-slate-500">UPI or Card</p>
  </div>
</label>


              </div>
            </section>
            {paymentMethod === "ONLINE" && (
  <div className="ml-12 mt-4 space-y-3">

    {/* UPI OPTION */}
    <div
      onClick={() => setOnlineMethod("UPI")}
      className={`flex items-center gap-3 p-3 rounded-lg border cursor-pointer ${
        onlineMethod === "UPI"
          ? "border-indigo-500 bg-indigo-50"
          : "border-slate-200"
      }`}
    >
      <div className="w-4 h-4 border-2 rounded-full flex items-center justify-center">
        {onlineMethod === "UPI" && (
          <div className="w-2 h-2 bg-indigo-500 rounded-full" />
        )}
      </div>
      <span className="font-medium">UPI</span>
    </div>

    {/* CARD OPTION */}
    <div
      onClick={() => setOnlineMethod("CARD")}
      className={`flex items-center gap-3 p-3 rounded-lg border cursor-pointer ${
        onlineMethod === "CARD"
          ? "border-indigo-500 bg-indigo-50"
          : "border-slate-200"
      }`}
    >
      <div className="w-4 h-4 border-2 rounded-full flex items-center justify-center">
        {onlineMethod === "CARD" && (
          <div className="w-2 h-2 bg-indigo-500 rounded-full" />
        )}
      </div>
      <span className="font-medium">Debit / Credit Card</span>
    </div>

    {/* UPI INPUT FIELD */}
    {onlineMethod === "UPI" && (
      <input
        type="text"
        placeholder="Enter UPI ID (example@upi)"
        value={upiId}
        onChange={(e) => setUpiId(e.target.value)}
        className="w-full px-4 py-2 border border-slate-200 rounded-lg"
      />
    )}
  </div>
)}


            {/* Trust Badges */}
            <div className="grid grid-cols-3 gap-4 py-4">
              <div className="flex flex-col items-center text-center gap-2">
                <div className="w-12 h-12 rounded-full bg-emerald-100 flex items-center justify-center">
                  <ShieldCheck size={24} className="text-emerald-600" />
                </div>
                <span className="text-xs font-medium text-slate-600">Secure Payment</span>
              </div>
              <div className="flex flex-col items-center text-center gap-2">
                <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center">
                  <Truck size={24} className="text-blue-600" />
                </div>
                <span className="text-xs font-medium text-slate-600">Free Shipping</span>
              </div>
              <div className="flex flex-col items-center text-center gap-2">
                <div className="w-12 h-12 rounded-full bg-amber-100 flex items-center justify-center">
                  <RefreshCcw size={24} className="text-amber-600" />
                </div>
                <span className="text-xs font-medium text-slate-600">Easy Returns</span>
              </div>
            </div>
          </div>

          {/* Right Column - Order Summary */}
          <div className="lg:col-span-5 mt-8 lg:mt-0">
            <div className="sticky top-24 space-y-6">
              
              {/* Order Items */}
              <section className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
                <div className="px-6 py-5 border-b border-slate-100 bg-slate-50/50">
                  <h2 className="text-lg font-bold text-slate-900">Order Summary</h2>
                  <p className="text-sm text-slate-500">{cartItems?.length || 0} items</p>
                </div>

                <div className="p-6 max-h-96 overflow-y-auto">
                  <div className="space-y-4">
                    {cartItems?.map((item) => (
                      <div key={item._id} className="flex gap-4">
                        <div className="w-20 h-24 bg-slate-100 rounded-lg overflow-hidden flex-shrink-0">
                          {item.images?.[0] ? (
                            <img src={item.images[0]} alt={item.name} className="w-full h-full object-cover" />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center text-slate-400">
                              <span className="text-xs">No Image</span>
                            </div>
                          )}
                        </div>
                        <div className="flex-1 min-w-0">
                          <h3 className="font-medium text-slate-900 truncate">{item.name}</h3>
                          <p className="text-sm text-slate-500 mt-1">
                            Size: {item.selectedSize} • {item.selectedColor}
                          </p>
                          <div className="flex items-center justify-between mt-2">
                            <span className="text-sm text-slate-500">Qty: {item.quantity}</span>
                            <span className="font-semibold text-slate-900">₹{item.price * item.quantity}</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Price Breakdown */}
                <div className="px-6 py-5 border-t border-slate-100 space-y-3 bg-slate-50/30">
                  <div className="flex justify-between text-sm">
                    <span className="text-slate-600">Subtotal</span>
                    <span className="font-medium text-slate-900">₹{subtotal}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-slate-600">Shipping</span>
                    <span className={shipping === 0 ? "text-emerald-600 font-medium" : "font-medium text-slate-900"}>
                      {shipping === 0 ? "FREE" : `₹${shipping}`}
                    </span>
                  </div>
                  {shipping > 0 && (
                    <p className="text-xs text-slate-500">Free shipping on orders above ₹999</p>
                  )}
                  <div className="h-px bg-slate-200 my-3"></div>
                  <div className="flex justify-between">
                    <span className="font-bold text-slate-900">Total</span>
                    <span className="font-bold text-xl text-slate-900">₹{grandTotal}</span>
                  </div>
                  <p className="text-xs text-slate-500">Including all taxes</p>
                </div>
              </section>

              {/* Place Order Button */}
              <button
                onClick={placeOrder}
                disabled={loading}
                className="w-full bg-slate-900 hover:bg-slate-800 text-white py-4 rounded-xl font-bold text-lg shadow-lg shadow-slate-900/20 disabled:opacity-70 disabled:cursor-not-allowed transition-all flex items-center justify-center gap-3"
              >
                {loading ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                    Processing...
                  </>
                ) : (
                  <>
                    <Lock size={20} />
                    Place Order
                  </>
                )}
              </button>

              <p className="text-center text-xs text-slate-500">
                By placing this order, you agree to our Terms of Service and Privacy Policy
              </p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};

export default Checkout;