import React from "react";
import {
  ResponsiveContainer,
  CartesianGrid,
  Tooltip,
  XAxis,
  YAxis,
  AreaChart,
  Area,
} from "recharts";
import ChartSection from "../commonComps/ChartSection";

const USER_DATA = [
  { month: "Jul", users: 2000 },
  { month: "Aug", users: 3400 },
  { month: "Sep", users: 4500 },
  { month: "Oct", users: 4200 },
  { month: "Nov", users: 5000 },
  { month: "Dec", users: 5100 },
  { month: "Jan", users: 5600 },
  { month: "Feb", users: 6900 },
  { month: "Mar", users: 7000 },
];

function UserGrowthChart() {
  return (
    <ChartSection title="Users Rate">
      <ResponsiveContainer width={"100%"} height={"100%"}>
        <AreaChart
          data={USER_DATA}
          margin={{ top: 4, right: 4, left: -16, bottom: 0 }}
        >
          <defs>
            <linearGradient id="userGrowth" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#A855F7" stopOpacity={0.25}></stop>
              <stop offset="100%" stopColor="#A855F7" stopOpacity={0}></stop>
            </linearGradient>
          </defs>
          <CartesianGrid
            strokeDasharray="4 4"
            stroke="rgba(255, 255, 255, 0.04)"
          />
          <XAxis
            dataKey="month"
            stroke="#9CA3AF"
            tick={{ fill: "#9CA3AF", fontSize: 12 }}
            interval={0}
          />
          <YAxis
            stroke="#9CA3AF"
            tick={{ fill: "#9CA3AF", fontSize: 12 }}
            tickFormatter={(value) => `${(value / 1000).toFixed(0)}k`}
            width={45}
          />

          <Tooltip
            contentStyle={{
              backgroundColor: "rgba(0,0,0,0.75)",
              borderColor: "rgba(168,85,247,0.25)",
              borderRadius: "10px",
            }}
            itemStyle={{ color: "#E5E7EB" }}
            labelStyle={{ color: "#A855F7" }}
            formatter={(value) => [`${value.toLocaleString()} users`, "Growth"]}
            cursor={{ stroke: "rgba(168,85,247,0.08)", strokeWidth: 1 }}
          />
          <Area
            type="monotone"
            dataKey="users"
            stroke="#A855F7"
            strokeWidth={2}
            fill="url(#userGrowth)"
            dot={false}
            activeDot={{ strokeWidth: 2, r: 5, stroke: "#A855F7" }}
          />
        </AreaChart>
      </ResponsiveContainer>
    </ChartSection>
  );
}

export default UserGrowthChart;
