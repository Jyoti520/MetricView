import React from "react";
import { Search, X } from "lucide-react";
import { useState } from "react";

const USER_DATA = [
  {
    id: 1,
    name: "John Doe",
    email: "john.doe@example.com",
    role: "Admin",
    status: "Active",
    avatar: "https://randomuser.me/api/portraits/men/1.jpg",
  },
  {
    id: 2,
    name: "Jane Smith",
    email: "jane.smith@example.com",
    role: "Editor",
    status: "Inactive",
    avatar: "https://randomuser.me/api/portraits/women/2.jpg",
  },
  {
    id: 3,
    name: "Alice Johnson",
    email: "alice.johnson@example.com",
    role: "Subscriber",
    status: "Active",
    avatar: "https://randomuser.me/api/portraits/women/3.jpg",
  },
  {
    id: 4,
    name: "Bob Brown",
    email: "bobbrown@example.com",
    role: "Admin",
    status: "Active",
    avatar: "https://randomuser.me/api/portraits/men/4.jpg",
  },
  {
    id: 5,
    name: "Charlie Davis",
    email: "charlie.davis@example.com",
    role: "Editor",
    status: "Active",
    avatar: "https://randomuser.me/api/portraits/men/5.jpg",
  },
];

function UsersTable() {
  const [search, setSearch] = useState("");
  const [users, setUsers] = useState(USER_DATA);

  const statusBadge = {
    Active: "bg-green-500/10 text-green-400",
    Inactive: "bg-red-500/10 text-red-400",
  };

const filteredData = users.filter(
      (user) => {
      const searchInput = search.toLowerCase(); 
      return (
 user.name.toLowerCase().includes(searchInput) ||
        user.role.toLowerCase().includes(searchInput)
      );
      });

  const deleteuser = (id) => {
    setUsers((prev)=>[...prev].filter((user) => user.id !== id));
  };

  return (
    <div className="bg-white/5 shadow-lg backdrop-blur-xl rounded-xl p-6 border border-white/10 mb-6">
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 overflow-x-auto">
        <h2 className="text-sm sm:text-lg font-medium text-gray-200">
          Users
        </h2>

        <div className="relative">
          <input
            value={search}
            type="text"
            placeholder="Search users here..."
            className="w-full sm:w-64 bg-white/5 placeholder:text-gray-400 border border-white/5
     focus:outline-none focus:border-purple-500/30 rounded-full pl-4 py-2 pr-10 transition text-xs text-gray-200"
            onChange={(e)=> setSearch(e.target.value)}
          />
          <Search
            size={14}
            className="absolute top-1/2 right-3 -translate-y-1/2 text-violet-600"
          />
        </div>
      </div>

      <div className="overflow-auto">
        <table className="min-w-full divide-y divide-violet-500/15">
          <thead>
            <tr className="text-gray-400 font-medium text-xs sm:text-sm tracking-wider">
              <th className="px-3 sm:px-6 py-4 text-left">Name</th>
              <th className="px-3 sm:px-6 py-4 text-left">Email</th>
              <th className="px-3 sm:px-6 py-4 text-left">Role</th>
              <th className="px-3 sm:px-6 py-4 text-center">Status</th>
              <th className="px-3 sm:px-6 py-4 text-center">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {filteredData.map((user) => {
              return (
                <tr key={user.id} className="hover:bg-violet-500/5 transition text-xs sm:text-sm" >
                  <td className="flex gap-2 items-center px-3 sm:px-6 py-3 text-xs sm:text-sm text-gray-200 text-center justify-start">
                    <span
                      src={user.avatar}
                      alt="profile"
                      className="flex justify-center items-center h-8 w-8 rounded-full bg-violet-500/10 text-violet-400"
                    >
                    {user.name.charAt().toUpperCase()}</span>
                    {user.name}
                  </td>
                  <td className="px-3 sm:px-6 py-3 text-gray-200 text-left">
                    {user.email}
                  </td>
                  <td className="px-3 sm:px-6 py-3 text-gray-200 text-left">
                    {user.role}
                  </td>
                  <td className={`px-3 sm:px-6 py-3 font-medium text-center`}>
                    <span
                      className={`p-2 rounded-full ${statusBadge[user.status]}`}
                    >
                      {user.status}
                    </span>
                  </td>
                  <td className="px-3 sm:px-6 py-3 font-medium text-center">
                    <button
                          onClick={() => deleteUser(user.id)}
                        >
                          <X size={14} color="#EF4444" />
                        </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
        {filteredData.length===0 && <p className="text-center text-red-400 py-6 text-xs sm:text-sm">No matching found</p>}
      </div>
    </div>
  );
}

export default UsersTable;
