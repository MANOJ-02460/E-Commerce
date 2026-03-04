import React, { useEffect, useState } from "react";
import { 
  Search, 
  Download, 
  Package, 
  ChevronLeft, 
  ChevronRight,
  Calendar,
  CreditCard,
  User,
  X,
  ShoppingBag,
  MapPin,
  Phone,
  Mail
} from "lucide-react";

const API_BASE = "https://fashion-spot.onrender.com/api";
const API_ORDERS = `${API_BASE}/orders`;

export default function OrdersPage() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState("ALL");
  const [selectedOrder, setSelectedOrder] = useState(null);

  const fetchOrders = async () => {
    try {
      setLoading(true);
      const res = await fetch(API_ORDERS);
      const data = await res.json();
      setOrders(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error("Fetch orders failed", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const filteredOrders =
    activeTab === "ALL"
      ? orders
      : orders.filter((o) => o.orderStatus === activeTab);

  const getCount = (status) => 
    status === "ALL" 
      ? orders.length 
      : orders.filter(o => o.orderStatus === status).length;

  return (
    <div className="min-h-screen bg-slate-50 p-4 sm:p-6 lg:p-8 font-sans text-slate-900">
      <div className="max-w-9xl mx-auto space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Orders</h1>
            <p className="text-slate-500 mt-1">Manage and track your customer orders</p>
          </div>
          
          <div className="flex items-center gap-3">
            <button className="inline-flex items-center gap-2 px-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm font-medium text-slate-700 hover:bg-slate-50 hover:border-slate-300 transition-all shadow-sm">
              <Download size={18} />
              Export
            </button>
            {/* <button className="inline-flex items-center gap-2 px-4 py-2.5 bg-indigo-600 text-white rounded-xl text-sm font-medium hover:bg-indigo-700 shadow-lg shadow-indigo-200 transition-all hover:shadow-xl hover:-translate-y-0.5">
              <span className="text-lg leading-none">+</span> Create Order
            </button> */}
          </div>
        </div>

        <div className="bg-white p-2 rounded-2xl border border-slate-200 shadow-sm flex flex-col lg:flex-row justify-between items-center gap-4">
          <div className="flex overflow-x-auto w-full lg:w-auto pb-2 lg:pb-0 gap-1 no-scrollbar">
            {["ALL", "PLACED", "CONFIRMED", "SHIPPED", "DELIVERED", "CANCELLED"].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`
                  relative px-4 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200 whitespace-nowrap flex items-center gap-2
                  ${activeTab === tab
                    ? "bg-indigo-600 text-white shadow-md shadow-indigo-200"
                    : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                  }
                `}
              >
                {tab.charAt(0) + tab.slice(1).toLowerCase()}
                <span className={`
                  py-0.5 px-2 rounded-full text-xs font-bold
                  ${activeTab === tab ? "bg-white/20 text-white" : "bg-slate-200 text-slate-600"}
                `}>
                  {getCount(tab)}
                </span>
              </button>
            ))}
          </div>

          <div className="relative w-full lg:w-80 px-2">
            <div className="absolute inset-y-0 left-5 flex items-center pointer-events-none">
              <Search className="h-5 w-5 text-slate-400" />
            </div>
            <input
              type="text"
              className="block w-full pl-12 pr-4 py-2.5 border border-slate-200 rounded-xl leading-5 bg-slate-50 placeholder-slate-400 focus:outline-none focus:bg-white focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 transition-all text-sm"
              placeholder="Search by order ID or customer..."
            />
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
          {loading ? (
            <div className="flex flex-col items-center justify-center py-24">
              <div className="animate-spin rounded-full h-12 w-12 border-4 border-indigo-100 border-t-indigo-600 mb-4"></div>
              <p className="text-slate-500 font-medium">Loading orders...</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50/80 border-b border-slate-200">
                    <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Order ID</th>
                    <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Customer</th>
                    <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Items</th>
                    <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Date</th>
                    <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Total</th>
                    <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Payment</th>
                    <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Status</th>
                    <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filteredOrders.map((order) => (
                    <OrderRow 
                      key={order._id} 
                      order={order} 
                      onView={() => setSelectedOrder(order)} 
                    />
                  ))}

                  {filteredOrders.length === 0 && (
                    <tr>
                      <td colSpan="8" className="px-6 py-20 text-center">
                        <div className="flex flex-col items-center justify-center text-slate-400">
                          <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center mb-4">
                            <Package className="h-10 w-10 text-slate-300" />
                          </div>
                          <p className="text-lg font-semibold text-slate-900 mb-1">No orders found</p>
                          <p className="text-sm text-slate-500">Try adjusting your filters or search query</p>
                        </div>
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          )}

          {!loading && filteredOrders.length > 0 && (
            <div className="px-6 py-4 border-t border-slate-200 bg-slate-50/50 flex items-center justify-between">
              <span className="text-sm text-slate-500">
                Showing <span className="font-semibold text-slate-900">1</span> to <span className="font-semibold text-slate-900">{Math.min(filteredOrders.length, 10)}</span> of <span className="font-semibold text-slate-900">{filteredOrders.length}</span> results
              </span>
              <div className="flex gap-2">
                <button className="p-2.5 border border-slate-200 rounded-xl bg-white text-slate-400 hover:text-slate-700 hover:border-slate-300 hover:bg-slate-50 disabled:opacity-40 transition-all" disabled>
                  <ChevronLeft size={18} />
                </button>
                <button className="p-2.5 border border-slate-200 rounded-xl bg-white text-slate-400 hover:text-slate-700 hover:border-slate-300 hover:bg-slate-50 disabled:opacity-40 transition-all" disabled>
                  <ChevronRight size={18} />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {selectedOrder && (
        <OrderDetailsModal 
          order={selectedOrder} 
          onClose={() => setSelectedOrder(null)} 
        />
      )}
    </div>
  );
}

function OrderRow({ order, onView }) {
  const statusStyles = {
    PLACED: "bg-slate-100 text-slate-700 ring-slate-200",
    CONFIRMED: "bg-amber-50 text-amber-700 ring-amber-200",
    SHIPPED: "bg-blue-50 text-blue-700 ring-blue-200",
    DELIVERED: "bg-emerald-50 text-emerald-700 ring-emerald-200",
    CANCELLED: "bg-rose-50 text-rose-700 ring-rose-200",
  };

  const statusDot = {
    PLACED: "bg-slate-500",
    CONFIRMED: "bg-amber-500",
    SHIPPED: "bg-blue-500",
    DELIVERED: "bg-emerald-500",
    CANCELLED: "bg-rose-500",
  };

  const paymentStyles = {
    COD: "bg-slate-100 text-slate-600 ring-slate-200",
    UPI: "bg-indigo-50 text-indigo-700 ring-indigo-200",
    CARD: "bg-purple-50 text-purple-700 ring-purple-200",
  };

  return (
    <tr className="group hover:bg-slate-50/60 transition-all duration-200">
      <td className="px-6 py-4 whitespace-nowrap">
        <span className="inline-flex items-center font-mono text-sm font-bold text-slate-700 bg-slate-100 px-3 py-1.5 rounded-lg ring-1 ring-slate-200">
          #{order._id.slice(-6).toUpperCase()}
        </span>
      </td>

      <td className="px-6 py-4 whitespace-nowrap">
        <div className="flex items-center">
          <div className="h-10 w-10 rounded-full bg-gradient-to-br from-indigo-100 to-purple-100 flex items-center justify-center text-indigo-600 mr-3 ring-2 ring-white shadow-sm">
            <User size={18} />
          </div>
          <div>
           <div className="text-sm font-semibold text-slate-900">
  {order.userId?.username || "Guest User"}
</div>

            <div className="text-xs text-slate-500 mt-0.5">
              {order.userId?.email || "No email provided"}
            </div>
          </div>
        </div>
      </td>

      <td className="px-6 py-4 whitespace-nowrap">
        <div className="flex items-center text-sm text-slate-600 font-medium">
          <ShoppingBag size={16} className="mr-2 text-slate-400" />
          {order.items.length} items
        </div>
      </td>

      <td className="px-6 py-4 whitespace-nowrap">
        <div className="flex items-center text-sm text-slate-600">
          <Calendar size={16} className="mr-2 text-slate-400" />
          {new Date(order.createdAt).toLocaleDateString('en-US', { 
            month: 'short', 
            day: 'numeric', 
            year: 'numeric' 
          })}
        </div>
      </td>

      <td className="px-6 py-4 whitespace-nowrap">
        <div className="text-sm font-bold text-slate-900">
          ₹{order.totalAmount.toLocaleString()}
        </div>
      </td>

      <td className="px-6 py-4 whitespace-nowrap">
        <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold ring-1 ${paymentStyles[order.paymentMethod] || "bg-slate-100 text-slate-800 ring-slate-200"}`}>
          <CreditCard size={12} className="mr-1.5" />
          {order.paymentMethod}
        </span>
      </td>

      <td className="px-6 py-4 whitespace-nowrap">
        <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold ring-1 ${statusStyles[order.orderStatus]}`}>
          <span className={`w-1.5 h-1.5 rounded-full mr-2 ${statusDot[order.orderStatus]}`}></span>
          {order.orderStatus}
        </span>
      </td>

      <td className="px-6 py-4 whitespace-nowrap text-right">
        <button
          onClick={onView}
          className="inline-flex items-center px-4 py-2 text-sm font-semibold text-indigo-600 bg-indigo-50 hover:bg-indigo-100 rounded-xl transition-colors"
        >
          View
        </button>
      </td>
    </tr>
  );
}

function OrderDetailsModal({ order, onClose }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
      <div 
        className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm transition-opacity" 
        onClick={onClose}
      />
      
      <div className="relative bg-white rounded-3xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-hidden flex flex-col animate-in fade-in zoom-in-95 duration-200">
        <div className="px-8 py-6 border-b border-slate-100 bg-slate-50/50 flex justify-between items-start">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 bg-indigo-100 rounded-2xl flex items-center justify-center text-indigo-600">
              <ShoppingBag size={28} />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-slate-900">
                Order #{order._id.slice(-6).toUpperCase()}
              </h2>
              <p className="text-slate-500 mt-1 flex items-center gap-2">
                <Calendar size={14} />
                {new Date(order.createdAt).toLocaleDateString('en-US', { 
                  weekday: 'long', 
                  year: 'numeric', 
                  month: 'long', 
                  day: 'numeric' 
                })}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-slate-200 rounded-xl text-slate-400 hover:text-slate-600 transition-colors"
          >
            <X size={24} />
          </button>
        </div>

        <div className="p-8 overflow-y-auto">
          <div className="grid grid-cols-2 gap-6 mb-8">
            <div className="bg-slate-50 rounded-2xl p-5 border border-slate-100">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center text-slate-400 shadow-sm">
                  <User size={20} />
                </div>
                <span className="text-sm font-semibold text-slate-500 uppercase tracking-wide">Customer</span>
              </div>
              <p className="font-semibold text-slate-900 text-lg">{order.userId?.name || "Guest User"}</p>
              <p className="text-slate-500 text-sm mt-1 flex items-center gap-2">
                <Mail size={14} /> {order.userId?.email || "—"}
              </p>
            </div>

            <div className="bg-slate-50 rounded-2xl p-5 border border-slate-100">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center text-slate-400 shadow-sm">
                  <CreditCard size={20} />
                </div>
                <span className="text-sm font-semibold text-slate-500 uppercase tracking-wide">Payment</span>
              </div>
              <p className="font-semibold text-slate-900 text-lg">{order.paymentMethod}</p>
              <p className="text-slate-500 text-sm mt-1">Total: ₹{order.totalAmount.toLocaleString()}</p>
            </div>
          </div>

          <h3 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
            <Package size={20} className="text-slate-400" />
            Order Items ({order.items.length})
          </h3>

          <div className="space-y-3">
            {order.items.map((item, index) => (
              <div
                key={index}
                className="flex justify-between items-center bg-white border border-slate-200 rounded-2xl p-5 hover:border-indigo-200 hover:shadow-md transition-all duration-200"
              >
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 bg-slate-100 rounded-xl flex items-center justify-center text-slate-400">
                    <Package size={24} />
                  </div>
                  <div>
                    <p className="font-bold text-slate-900 text-lg">{item.name}</p>
                    <div className="flex items-center gap-3 mt-2 text-sm text-slate-500">
                      {item.sizes && (
                        <span className="bg-slate-100 px-2 py-1 rounded-lg font-medium">Size: {item.sizes}</span>
                      )}
                      {item.colors && (
                        <span className="bg-slate-100 px-2 py-1 rounded-lg font-medium">Color: {item.colors}</span>
                      )}
                      <span className="bg-indigo-50 text-indigo-700 px-2 py-1 rounded-lg font-medium">Qty: {item.quantity}</span>
                    </div>
                  </div>
                </div>

                <div className="text-right">
                  <p className="font-bold text-slate-900 text-xl">₹{item.price}</p>
                  <p className="text-sm text-slate-400 mt-1">
                    ₹{item.price * item.quantity} total
                  </p>
                </div>
              </div>
            ))}

            {order.items.length === 0 && (
              <div className="text-center py-12 bg-slate-50 rounded-2xl border border-dashed border-slate-200">
                <p className="text-slate-500 font-medium">No items found in this order</p>
              </div>
            )}
          </div>

          <div className="mt-8 pt-6 border-t border-slate-100 flex justify-between items-center">
            <div className="text-slate-500 text-sm">
              Order Status: <span className="font-semibold text-slate-900">{order.orderStatus}</span>
            </div>
            <div className="text-right">
              <p className="text-sm text-slate-500 mb-1">Grand Total</p>
              <p className="text-3xl font-bold text-slate-900">₹{order.totalAmount.toLocaleString()}</p>
            </div>
          </div>
        </div>

        <div className="px-8 py-5 border-t border-slate-100 bg-slate-50 flex justify-end">
          <button
            onClick={onClose}
            className="px-8 py-3 bg-slate-900 hover:bg-slate-800 text-white rounded-xl font-semibold transition-colors shadow-lg shadow-slate-200"
          >
            Close Details
          </button>
        </div>
      </div>
    </div>
  );
}