function StatusBadge({ status }) {
  const statusStyles = {
    Delivered: "bg-emerald-50 text-emerald-700 ring-emerald-600/20",
    Shipped: "bg-blue-50 text-blue-700 ring-blue-600/20",
    Pending: "bg-amber-50 text-amber-700 ring-amber-600/20",
    Cancelled: "bg-rose-50 text-rose-700 ring-rose-600/20",
  };

  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold ring-1 ring-inset ${
        statusStyles[status]
      }`}
    >
      {status}
    </span>
  );
}

function RecentOrdersTable({ orders }) {
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
      <div className="px-6 py-5 border-b border-slate-200 flex items-center justify-between bg-slate-50/50">
        <div>
          <h3 className="text-lg font-bold text-slate-900">
            Recent Orders
          </h3>
          <p className="text-sm text-slate-500 mt-0.5">Latest customer transactions</p>
        </div>
        <button className="text-sm font-semibold text-indigo-600 hover:text-indigo-700 transition-colors">
          View all
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-slate-50/80 border-b border-slate-200">
            <tr>
              <th className="text-left py-4 px-6 text-xs font-bold text-slate-500 uppercase tracking-wider">Order ID</th>
              <th className="text-left py-4 px-6 text-xs font-bold text-slate-500 uppercase tracking-wider">Customer</th>
              <th className="text-left py-4 px-6 text-xs font-bold text-slate-500 uppercase tracking-wider">Amount</th>
              <th className="text-left py-4 px-6 text-xs font-bold text-slate-500 uppercase tracking-wider">Status</th>
              <th className="text-left py-4 px-6 text-xs font-bold text-slate-500 uppercase tracking-wider">Date</th>
              <th className="text-left py-4 px-6 text-xs font-bold text-slate-500 uppercase tracking-wider">Action</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-slate-100">
            {orders.map(order => (
              <tr
                key={order.id}
                className="hover:bg-slate-50/80 transition-colors"
              >
                <td className="py-4 px-6">
                  <span className="font-mono font-semibold text-slate-900 bg-slate-100 px-2.5 py-1 rounded-lg text-xs">
                    {order.id}
                  </span>
                </td>
                <td className="py-4 px-6">
                  <span className="font-medium text-slate-900">{order.customer}</span>
                </td>
                <td className="py-4 px-6">
                  <span className="font-semibold text-slate-900">₹{order.amount.toLocaleString()}</span>
                </td>
                <td className="py-4 px-6">
                  <StatusBadge status={order.status} />
                </td>
                <td className="py-4 px-6 text-slate-500">{order.date}</td>
                <td className="py-4 px-6">
                  <button className="text-indigo-600 hover:text-indigo-800 font-semibold text-sm transition-colors">
                    View
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default RecentOrdersTable;