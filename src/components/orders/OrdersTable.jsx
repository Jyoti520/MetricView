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

  const statusBadge = {
    Delivered: "bg-emerald-500/10 text-emerald-400",
    Pending: "bg-amber-600/10 text-amber-400",
    Shipped: "bg-sky-500/10 text-sky-400",
    Processing: "bg-violet-500/10 text-violet-400",
  };

  const filteredData = orderStatus.filter((order) => {
    const searchInput = search.toLowerCase();
    return (
      order.category.toLowerCase().includes(searchInput) ||
      order.status.toLowerCase().includes(searchInput) ||
      order.orderId.toString().toLowerCase().includes(searchInput)
    );
  });

  return (
    <div className="bg-white/5 shadow-xl backdrop-blur-xl rounded-xl p-6 border border-white/10">
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 mt-4">
        <h2 className="text-sm sm:text-lg font-medium text-gray-200">
          Orders
        </h2>

        <div className="relative p-2">
          <input
            type="text"
            value={search}
            placeholder="Search Orders here..."
            onChange={(e) => setSearch(e.target.value)}
            className="w-full sm:w-64 bg-white/5 placeholder:text-gray-500 border-2 border-white/5
     focus:outline-none focus:border-sky-500/50 rounded-full pl-4 py-2 pr-10 transition text-xs text-gray-200"
          />
          <Search
            size={18}
            className="absolute top-1/2 right-4 -translate-y-1/2 text-sky-400"
          />
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-white/5">
          <thead>
            <tr className="text-gray-500 font-medium text-xs tracking-wide">
              <th className="px-3 sm:px-6 py-4 text-center">Id</th>
              <th className="hidden sm:table-cell px-4 sm:px-6 py-4 text-center">
                Date
              </th>
              <th className="px-3 sm:px-6 py-4 text-center">Category</th>
              <th className="px-3 sm:px-6 py-4 text-center">Price Per Item</th>
              <th className="px-3 sm:px-6 py-4 text-center">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y-2 divide-white/5">
            {filteredData.map((order) => {
              return (
                <tr
                  key={order.orderId}
                  className="hover:bg-sky-500/5 transition"
                >
                  <td className="px-3 sm:px-6 py-3 text-sm text-gray-200 text-center">
                    {order.orderId}
                  </td>
                  <td className="hidden sm:table-cell px-6 py-3 text-sm text-gray-200 text-center">
                    {order.date}
                  </td>
                  <td className="px-3 sm:px-6 py-3 text-sm text-gray-200 text-center">
                    {order.category}
                  </td>
                  <td className="px-3 sm:px-6 py-3 text-sm text-gray-200 text-center">
                    {`$${(order.totalOrderValue / order.quantity).toFixed(2)}`}
                  </td>
                  <td
                    className={`px-3 sm:px-6 py-3 text-sm text-center`}
                  >
                    <span
                      className={`px-2.5 py-0.5 rounded-lg text-xs font-medium tracking-wide ${statusBadge[order.status]}`}
                    >
                      {order.status}
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
        {filteredData.length === 0 && (
          <p className="text-center text-gray-500 py-6 text-sm">
            No Orders found
          </p>
        )}
      </div>
    </div>
  );
}

export default OrdersTable;
