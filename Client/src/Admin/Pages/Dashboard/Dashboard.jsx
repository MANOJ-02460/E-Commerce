import { useState, useEffect } from "react";
import StatsCard from "./StatsCard";
import SalesChart from "./SalesChart";
import {
  FaRupeeSign,
  FaShoppingCart,
  FaUsers,
  FaExclamationTriangle,
} from "react-icons/fa";
import OrderStatus from "./OrderStatus";
import RecentOrdersTable from "./RecentOrders";


function Dashboard() {

  const [loading, setLoading] = useState(false)
  const stats = {
    revenue: 245000,
    orders: 121,
    users: 86,
    lowStock: 4,
  };

  const salesData = [
    { date: "Mon", revenue: 12000 },
    { date: "Tue", revenue: 18000 },
    { date: "Wed", revenue: 15000 },
    { date: "Thu", revenue: 22000 },
    { date: "Fri", revenue: 30000 },
    { date: "Sat", revenue: 28000 },
    { date: "Sun", revenue: 32000 },
  ];

  const orderStatusData = [
    { status: "Delivered", value: 70 },
    { status: "Shipped", value: 25 },
    { status: "Pending", value: 15 },
    { status: "Cancelled", value: 10 },
  ];

  const recentOrders = [
    {
      id: "#ORD1023",
      customer: "Ravi Kumar",
      amount: 2499,
      status: "Delivered",
      date: "02 Feb 2026",
    },
    {
      id: "#ORD1024",
      customer: "Anjali Sharma",
      amount: 1599,
      status: "Shipped",
      date: "02 Feb 2026",
    },
    {
      id: "#ORD1025",
      customer: "Manoj Kumar",
      amount: 899,
      status: "Pending",
      date: "01 Feb 2026",
    },
    {
      id: "#ORD1026",
      customer: "Sneha Reddy",
      amount: 3299,
      status: "Cancelled",
      date: "01 Feb 2026",
    },
    {
      id: "#ORD1027",
      customer: "Amit Verma",
      amount: 1999,
      status: "Delivered",
      date: "31 Jan 2026",
    },
  ];

  useEffect(()=>{
    const timer = setTimeout(()=>{
      setLoading(false)
    },1200);

    return ()=> clearInterval(timer)
  },[])


  return (
    <div className="min-h-screen bg-slate-50 p-6 lg:p-8">
      <div className="max-w-7xl mx-auto space-y-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Dashboard</h1>
            <p className="text-slate-500 mt-1">Overview of your store performance</p>
          </div>
        </div>

        <div className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6`} >
          <StatsCard title="Total Revenue" value={` ${stats.revenue.toLocaleString()}`} icon={<FaRupeeSign />} bgColor="bg-white" isLoading={loading}/>
          <StatsCard title="Total Orders" value={stats.orders} icon={<FaShoppingCart />} bgColor="bg-white" />
          <StatsCard title="Total Users" value={stats.users} icon={<FaUsers />} bgColor="bg-white" />
          <StatsCard title="Low Stock Items" value={stats.lowStock} icon={<FaExclamationTriangle className="text-red-500" />} bgColor="bg-white" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <SalesChart data={salesData} />
          <OrderStatus data={orderStatusData} />
        </div>
        <RecentOrdersTable orders={recentOrders} />
      </div>
    </div>
  );
}

export default Dashboard;