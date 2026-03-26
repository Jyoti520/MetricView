import { motion } from "framer-motion";
import { useState } from "react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import CustomDropDown from "../commonComps/CustomDropDown";

const revenueData = {
  "This Week": [
    { month: "Mon", revenue: 900, target: 1000 },
    { month: "Tue", revenue: 1200, target: 1100 },
    { month: "Wed", revenue: 800, target: 950 },
    { month: "Thu", revenue: 1400, target: 1300 },
    { month: "Fri", revenue: 1700, target: 1500 },
    { month: "Sat", revenue: 1300, target: 1400 },
    { month: "Sun", revenue: 1100, target: 1200 },
  ],
  "This Month": [
    { month: "W1", revenue: 4000, target: 3800 },
    { month: "W2", revenue: 3000, target: 3200 },
    { month: "W3", revenue: 5000, target: 5500 },
    { month: "W4", revenue: 3500, target: 3800 },
  ],
  "This Quarter": [
    { month: "Jan", revenue: 4000, target: 3800 },
    { month: "Feb", revenue: 3000, target: 3200 },
    { month: "Mar", revenue: 5000, target: 5500 },
  ],
  "This Year": [
    { month: "Jan", revenue: 4000, target: 3800 },
    { month: "Feb", revenue: 3000, target: 3200 },
    { month: "Mar", revenue: 5000, target: 5500 },
    { month: "Apr", revenue: 3500, target: 3800 },
    { month: "May", revenue: 5500, target: 6000 },
    { month: "Jun", revenue: 6300, target: 6800 },
    { month: "Jul", revenue: 7000, target: 7500 },
  ],
};

const ranges= ["This Week", "This Month","This Quarter", "This Year"];

function RevenueCharts() {
  const [selectedTimeRange, setSelectedTimeRange] = useState("This Month");
  const rangeData = revenueData[selectedTimeRange];
  return (
    <motion.div
      className="bg-white/5 shadow-xl backdrop-blur-xl rounded-xl p-6 border border-white/10 mb-6"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.1 }}
    >
      <div className="flex justify-between items-center gap-4 mb-6">
        <h2 className="text-left text-sm sm:text-lg text-gray-200">Revenue vs Target</h2>
        <CustomDropDown options={ranges} selectedValue={selectedTimeRange} setSelectedRange={setSelectedTimeRange} accent = {{ border:"border-violet-500", bg:"bg-violet-500/10", text:"text-violet-400"}}/>
      </div>

      <div className="h-64 sm:h-80">
        <ResponsiveContainer width={"100%"} height={"100%"}>
          <AreaChart data={rangeData} margin={{top:4, right:4, left:0, bottom:0}}>
            <defs>
              {/* Revenue  */}
              <linearGradient id="revenueGrad" x1="0" y1="0" x2="0" y2="1">
                <stop
                  offset="0%"
                  stopColor="#8B5CF6"
                  stopOpacity={0.25}
                ></stop>
                <stop
                  offset="100%"
                  stopColor="#8B5CF6"
                  stopOpacity={0}
                ></stop>
              </linearGradient>
              {/* Target   */}
              <linearGradient id="targetGrad" x1="0" y1="0" x2="0" y2="1">
                <stop
                  offset="0%"
                  stopColor="#8B5CF6"
                  stopOpacity={0.3}
                ></stop>
                <stop
                  offset="100%"
                  stopColor="#8B5CF6"
                  stopOpacity={0}
                ></stop>
              </linearGradient>
            </defs>

            <XAxis
              dataKey={"month"}
              stroke="#9CA3AF"
              tick={{ fill: "#9CA3AF", fontSize: 12 }}
            />
            <YAxis
              stroke="#9CA3AF"
              tick={{ fill: "#9CA3AF", fontSize: 12 }}
              tickFormatter={(value) => `$${value / 1000}k`}
              width={45}
            />
            <Tooltip
              formatter={(value,name) => [`$${value.toLocaleString()}`, name.charAt(0).toUpperCase() + name.slice(1)]}
              contentStyle={{
                backgroundColor: "rgba(0,0,0,0.75)",
                borderColor: "rgba(139, 92, 246,0.25)",
                borderRadius: "10px",
              }}
              itemStyle={{ color: "#E5E7EB" }}
              labelStyle={{ color: "#8B5CF6" }}
              cursor={{ stroke: "rgba(167,139,250,0.06)", strokeWidth: 1 }}
            />
            <Legend wrapperStyle={{color:"#9CA3Af", fontSize:12}} iconType="circle" iconSize={10}/>
            {/* Revenue  */}
            <Area
              type="monotone"
              dataKey="revenue"
              stroke="#8B5CF6"
              strokeWidth={2}
              fill="url(#revenueGrad)"
              dot={false}
              activeDot={{r:5, fill:"#9D6FF8", stroke:"#6D28D9", strokeWidth:2}}
            />
             {/* Target  */}
            <Area
              type="monotone"
              dataKey="target"
              stroke="#94A3B8"
              strokeWidth={2}
              strokeDasharray="5 5"
              fill="url(#targetGrad)"
              dot={false}
              activeDot={{r:5, fill:"#94A3B8", stroke:"#64748B", strokeWidth:2}}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </motion.div>
  );
}

export default RevenueCharts;
