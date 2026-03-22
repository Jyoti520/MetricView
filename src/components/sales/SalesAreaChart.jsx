import React, { useState } from "react";
import {
  ResponsiveContainer,
  Area,
  Tooltip,
  XAxis,
  YAxis,
  AreaChart,
} from "recharts";
import { motion } from "framer-motion";

const salesData = {
  "This Week": [
    { month: "Mon", sales: 1200 },
    { month: "Tue", sales: 1800 },
    { month: "Wed", sales: 1500 },
    { month: "Thu", sales: 2200 },
    { month: "Fri", sales: 2800 },
    { month: "Sat", sales: 3100 },
    { month: "Sun", sales: 2600 },
  ],
  "This Month": [
    { month: "W1", sales: 4000 },
    { month: "W2", sales: 5000 },
    { month: "W3", sales: 5500 },
    { month: "W4", sales: 6200 },
  ],
  "This Quarter": [
    { month: "Jan", sales: 4000 },
    { month: "Feb", sales: 5000 },
    { month: "Mar", sales: 5500 },
  ],
  "This Year": [
    { month: "Jan", sales: 4000 },
    { month: "Feb", sales: 5000 },
    { month: "Mar", sales: 5500 },
    { month: "Apr", sales: 4200 },
    { month: "May", sales: 5700 },
    { month: "Jun", sales: 7000 },
    { month: "Jul", sales: 8100 },
    { month: "Aug", sales: 7600 },
    { month: "Sep", sales: 8400 },
    { month: "Oct", sales: 9100 },
    { month: "Nov", sales: 8700 },
    { month: "Dec", sales: 9800 },
  ],
};

function SalesAreaChart() {
  const [selectedTimeRange, setSelectedTimeRange] = useState("This Month");
  const rangeData= salesData[selectedTimeRange]; 

  return (
    <motion.div
      className="bg-white/5 shadow-xl backdrop-blur-xl rounded-2xl p-4 border border-white/10 mb-6"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.1 }}
    >
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-left text-sm sm:text-lg font-medium text-gray-300">
          Sales Trends
        </h2>
        <select
          className="w-48 min-w-[180px] bg-white/5 text-gray-100 rounded-full px-3 py-2 focus:outline-none focus:ring-2 focus:ring-emerald-600 font-medium text-sm"
          value={selectedTimeRange}
          onChange={(e) => setSelectedTimeRange(e.target.value)}
        >
          <option className="text-gray-700 font-semibold" value="This Week">This Week</option>
          <option className="text-gray-700 font-semibold" value={"This Month"}>This Month</option>
          <option className="text-gray-700 font-semibold" value="This Quarter">This Quarter</option>
          <option className="text-gray-700 font-semibold" value="This Year">This Year</option>
        </select>
      </div>

      <div className="h-64 sm:h-80">
        <ResponsiveContainer width={"100%"} height={"100%"}>
          <AreaChart data={rangeData} margin={{top:4, right:4, left:0, bottom:0}}>
          <defs>
          <linearGradient id="salesArea" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#34D399" stopOpacity={0.3}/>
          <stop offset="60%" stopColor="#34D399" stopOpacity={0.07}/>
          <stop offset="100%" stopColor="#34D399" stopOpacity={0}/>
          </linearGradient>
          </defs>

            <XAxis dataKey={"month"} stroke="#9CA3AF" tick={{fill:"#9CA3AF", fontSize:12}}/>
            <YAxis stroke="#9CA3AF" tick={{fill:"#9CA3AF", fontSize:12}} tickFormatter={(value)=> `$${Number(value) / 1000 }k`}/>

            <Tooltip
             formatter={(value)=>
             [`$${value.toLocaleString()}`,"Sales"]
                  }
              contentStyle={{
                backgroundColor:"rgba(0,0,0,0.75)",
                borderColor: "rgba(16,185,129,0.25)",
                borderRadius: "10px",
              }}
              itemStyle={{ color: "#E9D5FF" }}
              labelStyle={{ color: "#34D399" }}
              cursor={{stroke:"rgba(52,211,153,0.15)", strokeWidth: 1 }}
            />
            <Area
              type="monotone"
              dataKey="sales"
              stroke="url(#salesArea)"
              strokeWidth={2}
              fill="url(#salesArea)"
              dot={false}
              activeDot={{ r: 5, fill: "#34D399", stroke: "#34D399", strokeWidth: 2 }}

            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </motion.div>
  );
}

export default SalesAreaChart;
