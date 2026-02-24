import React from "react";
import { useState } from "react";

import { Search } from "lucide-react";
const orderStatus = [
  {
    orderId: 1001,
    date: "2024-01-01",
    category: "Electronics",
    quantity: 3,
    totalOrderValue: 450,
    status: "Delivered",
  },
  {
    orderId: 1002,
    date: "2024-01-02",
    category: "Clothing",
    quantity: 2,
    totalOrderValue: 120,
    status: "Pending",
  },
  {
    orderId: 1003,
    date: "2024-01-02",
    category: "Home Appliances",
    quantity: 1,
    totalOrderValue: 200,
    status: "Delivered",
  },
  {
    orderId: 1004,
    date: "2024-01-03",
    category: "Books",
    quantity: 4,
    totalOrderValue: 100,
    status: "Shipped",
  },
  {
    orderId: 1005,
    date: "2024-01-03",
    category: "Toys",
    quantity: 5,
    totalOrderValue: 250,
    status: "Delivered",
  },
];
function OrdersTable() {
  const [search, setSearch] = useState("");
  const [orders, setOrders] = useState(orderStatus);
  const statusBadge = {
    Delivered: "bg-green-500/20 text-green-400",
    Pending: "bg-red-500/20 text-red-400",
    Shipped: "bg-yellow-500/20 text-yellow-400",
  };

  const handleSearch = (e) => {
    const searchInput = e.target.value.toLowerCase();
    setSearch(searchInput);
    const filteredData = orderStatus.filter(
      (order) =>
        order.category.toLowerCase().includes(searchInput) 
    );
    setOrders(filteredData);
  };

  return (
    <div className="bg-white/5 shadow-xl backdrop-blur-xl rounded-xl p-6 border-2 border-white/10 mb-6">
      <div className="flex justify-between items-center mb-6 overflow-x-auto">
        <h2 className="text-sm sm:text-lg font-semibold text-gray-200">
          Orders
        </h2>

        <div className="relative">
          <input
            type="text"
            value={search}
            placeholder="Search Orders here..."
            onChange={handleSearch}
            className="bg-white/5 placeholder:text-gray-400
     focus:outline-none focus:ring-2 focus:ring-purple-600 rounded-full pl-4 py-2 pr-10 transition text-sm text-gray-200"
          />
          <Search
            size={19}
            className="absolute top-1/2 right-3 -translate-y-1/2 text-purple-500"
          />
        </div>
      </div>

      <div className="overflow-auto">
        <table className="min-w-full divide-y-2 divide-white/5">
          <thead>
            <tr className="text-gray-400 font-medium uppercase text-xs tracking-wider">
              <th className="px-6 py-4 text-center">ID</th>
              <th className="px-6 py-4 text-center">
                Date
              </th>
              <th className="px-6 py-4 text-center">Category</th>
              <th className="px-6 py-4 text-center">
                Price Per Item
              </th>
              <th className="px-6 py-4 text-center">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y-2 divide-white/5">
            {orders.map((order) => {
              return (
                  <tr key={order.orderId} className="hover:bg-white/5 transition">
                    <td className="px-6 py-3 text-sm text-gray-200 text-center">
                      {order.orderId}
                    </td>
                    <td className="px-6 py-3 text-sm text-gray-200 text-center">
                      {order.date}
                    </td>
                    <td className="px-6 py-3 text-sm text-gray-200 text-center">
                      {order.category}
                    </td>
                    <td className="px-6 py-3 text-sm text-gray-200 text-center">
                      {order.totalOrderValue / order.quantity}
                    </td>
                    <td
                      className={`px-6 py-3 text-sm font-medium text-center`}
                    >
                      <span
                        className={`px-2 py-1 rounded-full text-xs font-medium ${statusBadge[order.status]}`}
                      >
                        {order.status}
                      </span>
                    </td>
                  </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default OrdersTable;
