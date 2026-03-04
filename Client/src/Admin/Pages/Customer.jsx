import React, { useEffect, useState } from "react";

/* ================= INLINE ICONS ================= */
const Icons = {
  Search: () => (
    <svg className="w-5 h-5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
    </svg>
  ),
  Export: () => (
    <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
    </svg>
  ),
  Users: () => (
    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
    </svg>
  ),
  Activity: () => (
    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
    </svg>
  ),
  TrendingUp: () => (
    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
    </svg>
  ),
  Dollar: () => (
    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  ),
  Mail: () => (
    <svg className="w-4 h-4 mr-1.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
    </svg>
  ),
  X: () => (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
    </svg>
  ),
  Empty: () => (
    <svg className="w-20 h-20 text-slate-300 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
    </svg>
  ),
  Package: () => (
    <svg className="w-4 h-4 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
    </svg>
  ),
  Calendar: () => (
    <svg className="w-3 h-3 text-slate-400 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
    </svg>
  ),
  ArrowRight: () => (
    <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
    </svg>
  ),
};

/* ================= SKELETON COMPONENTS ================= */
function SkeletonCard() {
  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 animate-pulse">
      <div className="flex items-start justify-between">
        <div className="space-y-3">
          <div className="h-4 w-28 bg-slate-200 rounded-lg"></div>
          <div className="h-8 w-20 bg-slate-200 rounded-lg"></div>
        </div>
        <div className="w-12 h-12 bg-slate-200 rounded-xl"></div>
      </div>
    </div>
  );
}

function SkeletonRow() {
  return (
    <tr className="border-b border-slate-50">
      <td className="py-4 px-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-slate-200 rounded-full animate-pulse"></div>
          <div className="space-y-2">
            <div className="h-4 w-32 bg-slate-200 rounded animate-pulse"></div>
            <div className="h-3 w-20 bg-slate-200 rounded animate-pulse"></div>
          </div>
        </div>
      </td>
      <td className="py-4 px-4"><div className="h-4 w-36 bg-slate-200 rounded animate-pulse"></div></td>
      <td className="py-4 px-4"><div className="h-6 w-16 bg-slate-200 rounded-full animate-pulse"></div></td>
      <td className="py-4 px-4"><div className="h-4 w-20 bg-slate-200 rounded animate-pulse"></div></td>
      <td className="py-4 px-4"><div className="h-6 w-20 bg-slate-200 rounded-full animate-pulse"></div></td>
      <td className="py-4 px-6"><div className="h-4 w-24 bg-slate-200 rounded animate-pulse"></div></td>
    </tr>
  );
}

export default function CustomersPage() {
  const [customers, setCustomers] = useState([]);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState("");

  const [selectedCustomer, setSelectedCustomer] = useState(null);
  const [isViewOpen, setIsViewOpen] = useState(false);
  const [isEmailOpen, setIsEmailOpen] = useState(false);

  /* ================= FETCH ================= */
  useEffect(() => {
    fetchCustomers();
    fetchStats();
  }, []);

  const fetchCustomers = async (searchValue = "") => {
    try {
      setLoading(true);
      const res = await fetch(`http://127.0.0.1:3000/api/customers?search=${searchValue}`);
      const data = await res.json();
      if (data.success) {
        setCustomers(data.data);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const fetchStats = async () => {
    try {
      const res = await fetch("https://fashion-spot.onrender.com/api/customers");
      const data = await res.json();
      if (data.success) {
        setStats(data.stats);
      }
    } catch (err) {
      console.error(err);
    }
  };

  /* ================= SEARCH DEBOUNCE ================= */
  useEffect(() => {
    const delayDebounce = setTimeout(() => {
      fetchCustomers(search);
    }, 400);
    return () => clearTimeout(delayDebounce);
  }, [search]);

  /* ================= HANDLERS ================= */
  const handleView = async (customer) => {
    try {
      const res = await fetch(`https://fashion-spot.onrender.com/api/orders?userId=${customer._id}`);
      const orders = await res.json();
      setSelectedCustomer({
        ...customer,
        recentOrders: Array.isArray(orders) ? orders.slice(0, 3) : []
      });
      setIsViewOpen(true);
    } catch (err) {
      console.error(err);
    }
  };

  const handleEmail = (customer) => {
    setSelectedCustomer(customer);
    setIsEmailOpen(true);
  };

  /* ================= HELPERS ================= */
  const getInitials = (name) => {
    return name?.split(" ").map((n) => n[0]).join("").toUpperCase().slice(0, 2) || "?";
  };

  const getAvatarColor = (name) => {
    const colors = ["bg-indigo-500", "bg-violet-500", "bg-purple-500", "bg-fuchsia-500", "bg-blue-500", "bg-slate-500"];
    const index = name?.charCodeAt(0) % colors.length || 0;
    return colors[index];
  };

  return (
    <div className="min-h-screen bg-[#f8fafc]">
      <main className="max-w-7xl mx-auto p-6 lg:p-8">
        
        {/* ================= PAGE HEADER ================= */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-10">
          <div>
            <h1 className="text-3xl font-bold text-slate-900 tracking-tight">
              Customers Management
            </h1>
            <p className="text-sm text-slate-500 mt-1">
              Manage and monitor your customer base
            </p>
          </div>
          <button className="inline-flex items-center justify-center px-5 py-2.5 bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-700 hover:to-violet-700 text-white text-sm font-semibold rounded-xl transition-all duration-200 shadow-lg shadow-indigo-200 hover:shadow-xl hover:-translate-y-0.5">
            <Icons.Export />
            Export
          </button>
        </div>

        {/* ================= STATS CARDS ================= */}
        {loading && !stats ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
            {[1, 2, 3, 4].map((i) => <SkeletonCard key={i} />)}
          </div>
        ) : stats ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
            <StatCard
              title="Total Customers"
              value={stats.totalCustomers}
              icon={<Icons.Users />}
              gradient="from-indigo-500 to-indigo-600"
            />
            <StatCard
              title="Active This Month"
              value={stats.activeThisMonth}
              icon={<Icons.Activity />}
              gradient="from-violet-500 to-violet-600"
            />
            <StatCard
              title="New This Week"
              value={stats.newThisWeek}
              icon={<Icons.TrendingUp />}
              gradient="from-fuchsia-500 to-fuchsia-600"
            />
            <StatCard
              title="Avg Order Value"
              value={`$${stats.avgOrderValue}`}
              icon={<Icons.Dollar />}
              gradient="from-emerald-500 to-emerald-600"
            />
          </div>
        ) : null}

        {/* ================= SEARCH SECTION ================= */}
        <div className="mb-8">
          <div className="relative max-w-xl">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <Icons.Search />
            </div>
            <input
              type="text"
              placeholder="Search customers by name, email..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-11 pr-4 py-3.5 bg-white border border-slate-200 rounded-2xl text-sm text-slate-700 placeholder-slate-400 focus:outline-none focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 transition-all shadow-sm"
            />
          </div>
        </div>

        {/* ================= CUSTOMERS TABLE ================= */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-slate-50/80 border-b border-slate-100">
                <tr>
                  <th className="text-left py-4 px-6 text-xs font-semibold text-slate-500 uppercase tracking-wider">Customer</th>
                  <th className="text-left py-4 px-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Email</th>
                  <th className="text-left py-4 px-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Orders</th>
                  <th className="text-left py-4 px-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Total Spent</th>
                  <th className="text-left py-4 px-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Status</th>
                  <th className="text-left py-4 px-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Joined</th>
                  <th className="text-left py-4 px-6 text-xs font-semibold text-slate-500 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {loading ? (
                  Array.from({ length: 5 }).map((_, i) => <SkeletonRow key={i} />)
                ) : customers.length === 0 ? (
                  <tr>
                    <td colSpan="6" className="py-20 text-center">
                      <Icons.Empty />
                      <p className="text-slate-500 font-medium text-lg">No customers found</p>
                      <p className="text-sm text-slate-400 mt-1">Try adjusting your search terms</p>
                    </td>
                  </tr>
                ) : (
                  customers.map((customer) => (
                    <tr key={customer._id} className="hover:bg-slate-50/60 transition-colors duration-200 group">
                      <td className="py-4 px-6">
                        <div className="flex items-center gap-3">
                          <div className={`w-10 h-10 rounded-full ${getAvatarColor(customer.name)} flex items-center justify-center text-white font-semibold text-sm shadow-md`}>
                            {getInitials(customer.name)}
                          </div>
                          <div>
                            <p className="font-semibold text-slate-900 text-sm">{customer.name}</p>
                            <p className="text-xs text-slate-400">ID: #{customer._id?.slice(-6).toUpperCase()}</p>
                          </div>
                        </div>
                      </td>
                      <td className="py-4 px-4 text-sm text-slate-600">{customer.email}</td>
                      <td className="py-4 px-4">
                        <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-indigo-50 text-indigo-700">
                          {customer.orders}
                        </span>
                      </td>
                      <td className="py-4 px-4 text-sm font-bold text-slate-900">${customer.totalSpent?.toLocaleString()}</td>
                      <td className="py-4 px-4">
                        <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold ${
                          customer.status === "Active" 
                            ? "bg-emerald-50 text-emerald-700" 
                            : "bg-slate-100 text-slate-600"
                        }`}>
                          <span className={`w-1.5 h-1.5 rounded-full mr-2 ${customer.status === "Active" ? "bg-emerald-500" : "bg-slate-400"}`}></span>
                          {customer.status}
                        </span>
                      </td>
                      <td>
                         <div className=" rounded-xl p-3">
                    {/* <p className="text-[10px] font-semibold text-slate-400 uppercase tracking-wide mb-1">Joined</p> */}
                    <p className="text-sm font-medium text-slate-900">
                      {customer.createdAt
                        ? new Date(selectedCustomer.createdAt).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })
                        : "—"}
                    </p>
                  </div>
                      </td>
                      <td className="py-4 px-6">
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => handleView(customer)}
                            className="text-sm font-semibold text-indigo-600 hover:text-indigo-700 hover:bg-indigo-50 px-4 py-2 rounded-xl transition-all"
                          >
                            View
                          </button>
                          <button
                            onClick={() => handleEmail(customer)}
                            className="text-sm font-semibold text-slate-600 hover:text-slate-700 hover:bg-slate-100 px-4 py-2 rounded-xl transition-all flex items-center"
                          >
                            <Icons.Mail />
                            Email
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* ================= COMPACT CUSTOMER VIEW POPUP ================= */}
        {isViewOpen && selectedCustomer && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 animate-fade-in">
            {/* Backdrop */}
            <div 
              className="absolute inset-0 bg-slate-900/30 backdrop-blur-sm transition-opacity" 
              onClick={() => setIsViewOpen(false)}
            />
            
            {/* Popup */}
            <div className="relative bg-white w-full max-w-[520px] rounded-2xl shadow-2xl transform transition-all scale-100 animate-scale-in max-h-[85vh] overflow-y-auto">
              
              {/* Header */}
              <div className="flex items-center justify-between p-5 border-b border-slate-100">
                <div className="flex items-center gap-3">
                  <div className={`w-12 h-12 rounded-xl ${getAvatarColor(selectedCustomer.name)} flex items-center justify-center text-white text-lg font-bold shadow-md`}>
                    {getInitials(selectedCustomer.name)}
                  </div>
                  <div>
                    <h2 className="text-lg font-bold text-slate-900 leading-tight">{selectedCustomer.name}</h2>
                    <p className="text-xs text-slate-500">ID: #{selectedCustomer._id?.slice(-8).toUpperCase()}</p>
                  </div>
                </div>
                <button 
                  onClick={() => setIsViewOpen(false)} 
                  className="p-2 hover:bg-slate-100 rounded-lg transition-colors text-slate-400 hover:text-slate-600"
                >
                  <Icons.X />
                </button>
              </div>

              {/* Content */}
              <div className="p-5 space-y-5">
                
                {/* Quick Info Grid */}
                <div className="grid grid-cols-2 gap-3">
                  <div className="bg-slate-50 rounded-xl p-3">
                    <p className="text-[10px] font-semibold text-slate-400 uppercase tracking-wide mb-1">FullName</p>
                    <p className="text-sm font-medium text-slate-900 truncate">{selectedCustomer.recentOrders?.[0]?.shippingAddress?.fullName || "—"}</p>
                  </div>
                  <div className="bg-slate-50 rounded-xl p-3">
                    <p className="text-[10px] font-semibold text-slate-400 uppercase tracking-wide mb-1">Phone</p>
                    <p className="text-sm font-medium text-slate-900">
                      {selectedCustomer.recentOrders?.[0]?.shippingAddress?.phone || "—"}
                    </p>
                  </div>
                  {/* <div className="bg-slate-50 rounded-xl p-3">
                    <p className="text-[10px] font-semibold text-slate-400 uppercase tracking-wide mb-1">Status</p>
                    <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-semibold ${
                      selectedCustomer.status === "Active" 
                        ? "bg-emerald-100 text-emerald-700" 
                        : "bg-slate-100 text-slate-600"
                    }`}>
                      <span className={`w-1.5 h-1.5 rounded-full mr-1.5 ${selectedCustomer.status === "Active" ? "bg-emerald-500" : "bg-slate-400"}`}></span>
                      {selectedCustomer.status}
                    </span>
                  </div> */}
                </div>

               {/* Shipping Address */}
{selectedCustomer.recentOrders?.[0]?.shippingAddress ? (
  <div className="bg-slate-50 rounded-xl p-4 space-y-2">
    <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide">
      Shipping Address
    </p>

    <div className="text-sm text-slate-700 leading-relaxed">
      {/* <p className="font-semibold text-slate-900">
        {selectedCustomer.recentOrders[0].shippingAddress.fullName}
      </p> */}

      <p>
        {selectedCustomer.recentOrders[0].shippingAddress.addressLine1}
      </p>

      {selectedCustomer.recentOrders[0].shippingAddress.addressLine2 && (
        <p>
          {selectedCustomer.recentOrders[0].shippingAddress.addressLine2}
        </p>
      )}

      <p>
        {selectedCustomer.recentOrders[0].shippingAddress.city},{" "}
        {selectedCustomer.recentOrders[0].shippingAddress.state}{" "}
        {selectedCustomer.recentOrders[0].shippingAddress.postalCode}
      </p>

      <p>
        {selectedCustomer.recentOrders[0].shippingAddress.country}
      </p>

      {/* {selectedCustomer.recentOrders[0].shippingAddress.phone && (
        <p className="mt-1 text-xs text-slate-500">
          Phone: {selectedCustomer.recentOrders[0].shippingAddress.phone}
        </p>
      )} */}
    </div>
  </div>
) : (
  <div className="bg-slate-50 rounded-xl p-4 text-center">
    <p className="text-sm text-slate-400">No shipping address available</p>
  </div>
)}
 

                {/* Recent Orders */}
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wide flex items-center gap-1.5">
                      <Icons.Package />
                      Recent Orders
                    </h4>
                    <span className="text-xs text-slate-400">{selectedCustomer.recentOrders?.length || 0} total</span>
                  </div>
                  
                  <div className="space-y-2">
                    {selectedCustomer.recentOrders?.length > 0 ? (
                      selectedCustomer.recentOrders.slice(0, 3).map((order) => (
                        <div 
                          key={order._id} 
                          className="bg-slate-50 hover:bg-indigo-50/50 border border-slate-100 hover:border-indigo-100 rounded-xl p-3 transition-all duration-200 cursor-pointer group"
                        >
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-3">
                              <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center shadow-sm">
                                <Icons.Package />
                              </div>
                              <div>
                                <p className="text-sm font-semibold text-slate-900 group-hover:text-indigo-600 transition-colors">
                                  #{order._id.slice(-6).toUpperCase()}
                                </p>
                                <p className="text-xs text-slate-500 flex items-center mt-0.5">
                                  <Icons.Calendar />
                                  {new Date(order.createdAt).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}
                                </p>
                              </div>
                            </div>
                            <div className="text-right">
                              <p className="text-sm font-bold text-slate-900">₹{order.totalAmount}</p>
                              <span className={`inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-semibold ${
                                order.paymentStatus === "Paid" ? "bg-emerald-100 text-emerald-600" : "bg-amber-100 text-amber-600"
                              }`}>
                                {order.paymentStatus}
                              </span>
                            </div>
                          </div>
                        </div>
                      ))
                    ) : (
                      <div className="text-center py-6 bg-slate-50 rounded-xl">
                        <p className="text-xs text-slate-400">No recent orders</p>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Footer */}
              <div className="flex items-center justify-end gap-2 p-5 border-t border-slate-100 bg-slate-50/50">
                <button
                  onClick={() => setIsViewOpen(false)}
                  className="px-4 py-2 text-sm font-semibold text-slate-600 hover:text-slate-900 hover:bg-white rounded-lg transition-all border border-transparent hover:border-slate-200"
                >
                  Close
                </button>
                <button className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold rounded-lg transition-all shadow-md shadow-indigo-200 flex items-center">
                  View Full Details
                  <Icons.ArrowRight />
                </button>
              </div>
            </div>
          </div>
        )}

        {/* ================= EMAIL MODAL ================= */}
        {isEmailOpen && selectedCustomer && (
          <EmailModal
            customer={selectedCustomer}
            onClose={() => setIsEmailOpen(false)}
          />
        )}
      </main>
    </div>
  );
}

/* ================= SUB COMPONENTS ================= */

function StatCard({ title, value, icon, gradient }) {
  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 group">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-slate-500 mb-1">{title}</p>
          <p className="text-3xl font-bold text-slate-900 tracking-tight">{Number(value).toLocaleString()}</p>
        </div>
        <div className={`p-3 rounded-xl bg-gradient-to-br ${gradient} shadow-lg group-hover:scale-110 transition-transform duration-300`}>
          {icon}
        </div>
      </div>
    </div>
  );
}

function EmailModal({ customer, onClose }) {
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [sending, setSending] = useState(false);

  const handleSend = () => {
    setSending(true);
    setTimeout(() => {
      setSending(false);
      onClose();
    }, 1500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm" onClick={onClose}></div>
      <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-lg transform transition-all border border-slate-100">
        {/* Modal Header */}
        <div className="flex items-center justify-between p-6 border-b border-slate-100">
          <div>
            <h2 className="text-lg font-bold text-slate-900">Send Email</h2>
            <p className="text-sm text-slate-500">To: {customer.name} ({customer.email})</p>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-slate-100 rounded-xl transition-colors">
            <Icons.X />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 space-y-4">
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">Subject</label>
            <input
              type="text"
              placeholder="Enter email subject..."
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 transition-all"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">Message</label>
            <textarea
              rows="5"
              placeholder="Type your message here..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 transition-all resize-none"
            />
          </div>
        </div>

        {/* Modal Footer */}
        <div className="flex items-center justify-end gap-3 p-6 border-t border-slate-100">
          <button
            onClick={onClose}
            className="px-5 py-2.5 text-slate-700 font-semibold hover:bg-slate-100 rounded-xl transition-all"
          >
            Cancel
          </button>
          <button
            onClick={handleSend}
            disabled={sending || !subject || !message}
            className="px-5 py-2.5 bg-indigo-600 text-white font-semibold rounded-xl hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center shadow-lg shadow-indigo-200"
          >
            {sending ? (
              <>
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                Sending...
              </>
            ) : (
              "Send Email"
            )}
          </button>
        </div>
      </div>
    </div>
  );
}