import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { 
  CheckCircle, 
  ShoppingBag, 
  Package, 
  MapPin, 
  CreditCard, 
  Truck, 
  ChevronRight,
  Clock
} from "lucide-react";

const API_URL = "https://fashion-spot.onrender.com/api";

const OrderStatus = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const fetchOrder = async () => {
      try {
        const token = localStorage.getItem("token");
        const res = await fetch(`${API_URL}/orders/${id}`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        const data = await res.json();

        if (!res.ok) {
          navigate("/");
          return;
        }

        setOrder(data);
        // Trigger entrance animation
        setTimeout(() => setIsVisible(true), 100);
      } catch (error) {
        navigate("/");
      } finally {
        setLoading(false);
      }
    };

    fetchOrder();
  }, [id, navigate]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-rose-50 via-white to-slate-50 flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 border-4 border-rose-200 border-t-rose-500 rounded-full animate-spin"></div>
          <p className="text-slate-500 text-sm font-medium">Loading your order...</p>
        </div>
      </div>
    );
  }

  if (!order) return null;

  const estimatedDelivery = new Date();
  estimatedDelivery.setDate(estimatedDelivery.getDate() + 4);

  return (
    <main className="min-h-screen bg-gradient-to-br from-rose-50/50 via-white to-slate-50/50 py-8 md:py-12 px-4">
      <div className={`max-w-4xl mx-auto transition-all duration-700 ease-out transform ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
      }`}>
        
        {/* Success Banner */}
        <div className="bg-white rounded-3xl shadow-xl shadow-emerald-100/50 overflow-hidden mb-6">
          <div className="bg-gradient-to-r from-emerald-50 via-teal-50 to-emerald-50 p-8 md:p-10 text-center relative overflow-hidden">
            {/* Decorative circles */}
            <div className="absolute top-0 left-0 w-32 h-32 bg-emerald-100/30 rounded-full -translate-x-1/2 -translate-y-1/2"></div>
            <div className="absolute bottom-0 right-0 w-40 h-40 bg-teal-100/30 rounded-full translate-x-1/3 translate-y-1/3"></div>
            
            <div className="relative z-10">
              <div className="inline-flex items-center justify-center w-20 h-20 bg-white rounded-full shadow-lg shadow-emerald-200 mb-6 animate-bounce-subtle">
                <CheckCircle className="w-10 h-10 text-emerald-500" strokeWidth={1.5} />
              </div>
              
              <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-3 tracking-tight">
                Thank you for your order!
              </h1>
              
              <p className="text-slate-600 text-lg mb-4">
                Your order has been placed successfully.
              </p>
              
              <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-6 mt-6">
                <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/80 backdrop-blur rounded-full shadow-sm">
                  <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Order ID</span>
                  <span className="text-sm font-bold text-slate-900">#{order._id.slice(-8).toUpperCase()}</span>
                </div>
                
                <div className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-100/50 rounded-full">
                  <Truck className="w-4 h-4 text-emerald-600" />
                  <span className="text-sm font-medium text-emerald-700">
                    Est. Delivery: {estimatedDelivery.toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {/* Left Column - Order Details */}
          <div className="md:col-span-2 space-y-6">
            
            {/* Shipping Address Card */}
            <div className="bg-white rounded-2xl shadow-lg shadow-slate-200/50 p-6 hover:shadow-xl transition-shadow duration-300">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 bg-rose-50 rounded-xl">
                  <MapPin className="w-5 h-5 text-rose-500" />
                </div>
                <h2 className="text-lg font-bold text-slate-900">Shipping Address</h2>
              </div>
              
              <div className="bg-slate-50 rounded-xl p-5">
                <p className="font-bold text-slate-900 text-lg mb-1">
                  {order.shippingAddress?.fullName || "Customer"}
                </p>
                <p className="text-slate-600 mb-1">
                  {order.shippingAddress?.addressLine1}
                </p>
                {order.shippingAddress?.addressLine2 && (
                  <p className="text-slate-600">{order.shippingAddress.addressLine2}</p>
                )}
                <p className="text-slate-600 mt-2">
                  {order.shippingAddress?.city}, {order.shippingAddress?.state} {order.shippingAddress?.postalCode}
                </p>
                <p className="text-slate-500 text-sm mt-2">
                  {order.shippingAddress?.country}
                </p>
                {order.shippingAddress?.phone && (
                  <div className="flex items-center gap-2 mt-3 pt-3 border-t border-slate-200">
                    <span className="text-sm text-slate-500">📞 {order.shippingAddress.phone}</span>
                  </div>
                )}
              </div>
            </div>

            {/* Order Items */}
            <div className="bg-white rounded-2xl shadow-lg shadow-slate-200/50 p-6 hover:shadow-xl transition-shadow duration-300">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 bg-indigo-50 rounded-xl">
                  <Package className="w-5 h-5 text-indigo-500" />
                </div>
                <h2 className="text-lg font-bold text-slate-900">Order Items</h2>
                <span className="ml-auto text-sm text-slate-500">{order.items.length} items</span>
              </div>

              <div className="space-y-4">
                {order.items.map((item, index) => (
                  <div 
                    key={item._id} 
                    className="flex gap-4 p-4 bg-slate-50/50 rounded-2xl hover:bg-white hover:shadow-md transition-all duration-300 group"
                    style={{ animationDelay: `${index * 100}ms` }}
                  >
                    <div className="w-24 h-32 bg-white rounded-xl shadow-sm overflow-hidden flex-shrink-0 group-hover:shadow-md transition-shadow">
                      {item.productId?.images?.[0] ? (
                        <img
                          src={item.productId.images[0]}
                          alt={item.name}
                          className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center bg-slate-100 text-slate-400">
                          <ShoppingBag className="w-8 h-8" />
                        </div>
                      )}
                    </div>

                    <div className="flex-1 flex flex-col justify-between py-1">
                      <div>
                        <h3 className="font-bold text-slate-900 text-lg leading-tight group-hover:text-indigo-600 transition-colors">
                          {item.name}
                        </h3>
                        
                        <div className="flex flex-wrap gap-2 mt-2">
                          <span className="inline-flex items-center px-2.5 py-1 bg-white rounded-lg text-xs font-medium text-slate-600 shadow-sm">
                            Size: {item.sizes}
                          </span>
                          <span className="inline-flex items-center px-2.5 py-1 bg-white rounded-lg text-xs font-medium text-slate-600 shadow-sm">
                            Color: {item.colors}
                          </span>
                          <span className="inline-flex items-center px-2.5 py-1 bg-white rounded-lg text-xs font-medium text-slate-600 shadow-sm">
                            Qty: {item.quantity}
                          </span>
                        </div>
                      </div>

                      <div className="flex items-center justify-between mt-3">
                        <span className="text-xs text-slate-400">Item #{index + 1}</span>
                        <p className="font-bold text-slate-900 text-lg">
                          ₹{(item.price * item.quantity).toLocaleString()}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column - Order Summary */}
          <div className="space-y-6">
            <div className="bg-white rounded-2xl shadow-lg shadow-slate-200/50 p-6 sticky top-6">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 bg-emerald-50 rounded-xl">
                  <CreditCard className="w-5 h-5 text-emerald-500" />
                </div>
                <h2 className="text-lg font-bold text-slate-900">Order Summary</h2>
              </div>

              <div className="space-y-4">
                <div className="flex justify-between text-sm">
                  <span className="text-slate-500">Subtotal</span>
                  <span className="font-medium text-slate-900">₹{order.totalAmount.toLocaleString()}</span>
                </div>
                
                <div className="flex justify-between text-sm">
                  <span className="text-slate-500">Shipping</span>
                  <span className="font-medium text-emerald-600">Free</span>
                </div>
                
                <div className="flex justify-between text-sm">
                  <span className="text-slate-500">Tax</span>
                  <span className="font-medium text-slate-900">Included</span>
                </div>

                <div className="h-px bg-slate-100 my-4"></div>

                <div className="flex justify-between items-center">
                  <span className="font-bold text-slate-900 text-lg">Total Paid</span>
                  <span className="font-bold text-slate-900 text-2xl">₹{order.totalAmount.toLocaleString()}</span>
                </div>

                <div className="mt-4 p-3 bg-slate-50 rounded-xl">
                  <div className="flex items-center gap-2 text-sm">
                    <span className="text-slate-500">Payment Method:</span>
                    <span className="font-semibold text-slate-900 flex items-center gap-1">
                      {order.paymentMethod === "cod" ? (
                        <>
                          <span className="w-2 h-2 bg-amber-400 rounded-full"></span>
                          Cash on Delivery
                        </>
                      ) : (
                        <>
                          <span className="w-2 h-2 bg-emerald-400 rounded-full"></span>
                          Online Payment
                        </>
                      )}
                    </span>
                  </div>
                </div>

                <div className="mt-4 p-3 bg-indigo-50 rounded-xl flex items-center gap-2">
                  <Clock className="w-4 h-4 text-indigo-500" />
                  <span className="text-xs text-indigo-700 font-medium">
                    Order confirmed at {new Date(order.createdAt).toLocaleTimeString(undefined, { hour: '2-digit', minute: '2-digit' })}
                  </span>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="space-y-3">
              <button
                onClick={() => navigate("/")}
                className="w-full bg-slate-900 hover:bg-slate-800 text-white py-4 rounded-2xl font-semibold flex items-center justify-center gap-2 shadow-lg shadow-slate-200 hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300 group"
              >
                <ShoppingBag className="w-5 h-5 group-hover:scale-110 transition-transform" />
                Continue Shopping
                <ChevronRight className="w-4 h-4 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
              </button>
              
              <button
                onClick={() => navigate("/orders")}
                className="w-full bg-white hover:bg-slate-50 text-slate-700 py-4 rounded-2xl font-semibold border-2 border-slate-200 hover:border-slate-300 flex items-center justify-center gap-2 transition-all duration-300 group"
              >
                <Package className="w-5 h-5 text-slate-500 group-hover:text-indigo-500 transition-colors" />
                View My Orders
              </button>
            </div>

            {/* Trust Badges */}
            <div className="flex items-center justify-center gap-4 text-slate-400 text-xs">
              <span className="flex items-center gap-1">
                <div className="w-4 h-4 rounded-full bg-emerald-100 flex items-center justify-center">
                  <CheckCircle className="w-2.5 h-2.5 text-emerald-600" />
                </div>
                Secure Payment
              </span>
              <span className="flex items-center gap-1">
                <div className="w-4 h-4 rounded-full bg-emerald-100 flex items-center justify-center">
                  <Truck className="w-2.5 h-2.5 text-emerald-600" />
                </div>
                Fast Delivery
              </span>
            </div>
          </div>
        </div>

        {/* Footer Note */}
        <div className="text-center mt-12 mb-6">
          <p className="text-slate-400 text-sm">
            Need help? Contact our support team at{' '}
            <a href="mailto:support@example.com" className="text-indigo-600 hover:text-indigo-700 font-medium">
              support@example.com
            </a>
          </p>
        </div>
      </div>

      {/* Add custom animation styles */}
      <style>{`
        @keyframes bounce-subtle {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-5px); }
        }
        .animate-bounce-subtle {
          animation: bounce-subtle 2s ease-in-out infinite;
        }
      `}</style>
    </main>
  );
};

export default OrderStatus;