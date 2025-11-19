import React, { useState } from "react";
import {
  ShoppingCartIcon,
  UsersIcon,
  CurrencyDollarIcon,
  ChartBarIcon,
} from "@heroicons/react/24/outline";

const DashboardPage = () => {
  // ====== Card Data ======
  const [cards, setCards] = useState([
    {
      id: 1,
      title: "Total Sales",
      value: "$18,245",
      icon: <CurrencyDollarIcon className="h-8 w-8 text-green-500" />,
      trend: "+12% from last week",
    },
    {
      id: 2,
      title: "Orders",
      value: "1,432",
      icon: <ShoppingCartIcon className="h-8 w-8 text-blue-500" />,
      trend: "+5% from last week",
    },
    {
      id: 3,
      title: "Customers",
      value: "982",
      icon: <UsersIcon className="h-8 w-8 text-yellow-500" />,
      trend: "+7% new customers",
    },
    {
      id: 4,
      title: "Revenue",
      value: "$24,890",
      icon: <ChartBarIcon className="h-8 w-8 text-purple-500" />,
      trend: "+18% growth",
    },
  ]);

  // ====== Orders Data (Now in useState too) ======
  const [orders, setOrders] = useState([
    {
      id: "#1001",
      customer: "John Doe",
      status: "Completed",
      total: "$230.00",
      date: "Nov 8, 2025",
    },
    {
      id: "#1002",
      customer: "Jane Smith",
      status: "Pending",
      total: "$150.00",
      date: "Nov 8, 2025",
    },
    {
      id: "#1003",
      customer: "David Miller",
      status: "Cancelled",
      total: "$90.00",
      date: "Nov 7, 2025",
    },
    {
      id: "#1004",
      customer: "Sarah Johnson",
      status: "Completed",
      total: "$310.00",
      date: "Nov 7, 2025",
    },
  ]);

  return (
    <div className="min-h-screen h-screen overflow-y-auto flex flex-col bg-gray-100">
      {/* Header */}
      <header className="bg-white shadow-md p-4 flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-800">
          E-Commerce Dashboard
        </h1>
        <button className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition">
          + Add Product
        </button>
      </header>

      {/* Stat Cards Section */}
      <section className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 m-6">
        {cards.map((item) => (
          <StatCard
            key={item.id}
            title={item.title}
            value={item.value}
            icon={item.icon}
            trend={item.trend}
          />
        ))}
      </section>

   {/* table */}
      <section className="bg-white p-6 rounded-lg shadow m-6">
        <h2 className="text-xl font-semibold text-gray-700 mb-4">
          Recent Orders
        </h2>
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-gray-50 text-gray-600 text-left">
              <th className="p-3">Order ID</th>
              <th className="p-3">Customer</th>
              <th className="p-3">Status</th>
              <th className="p-3">Total</th>
              <th className="p-3">Date</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((order) => (
              <tr
                key={order.id}
                className="border-t hover:bg-gray-50 transition-colors"
              >
                <td className="p-3 font-medium">{order.id}</td>
                <td className="p-3">{order.customer}</td>
                <td className="p-3">
                  <span
                    className={`px-2 py-1 rounded text-sm font-medium ${
                      order.status === "Completed"
                        ? "text-green-600"
                        : order.status === "Pending"
                        ? "text-yellow-600"
                        : "text-red-600"
                    }`}
                  >
                    {order.status}
                  </span>
                </td>
                <td className="p-3 font-semibold">{order.total}</td>
                <td className="p-3 text-gray-500">{order.date}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </div>
  );
};

// ====== Stat Card Component ======
const StatCard = ({ title, value, icon, trend }) => (
  <div className="bg-white p-5 rounded-lg shadow hover:shadow-md transition">
    <div className="flex items-center justify-between">
      <div>
        <h3 className="text-gray-500 text-sm">{title}</h3>
        <p className="text-2xl font-bold text-gray-800">{value}</p>
      </div>
      <div className="bg-gray-100 p-3 rounded-full">{icon}</div>
    </div>
    <p className="text-sm text-gray-500 mt-2">{trend}</p>
  </div>
);

export default DashboardPage;
