import React from "react";
import {
  ResponsiveContainer,
  Line,
  Tooltip,
  XAxis,
  YAxis,
  Legend,
  CartesianGrid,
  Area,
  AreaChart,
} from "recharts";
import ChartSection from "../commonComps/ChartSection";

const salesData = [
  { month: "Jul", sales: 2000 },
  { month: "Aug", sales: 3400 },
  { month: "Sep", sales: 4500 },
  { month: "Oct", sales: 4200 },
  { month: "Nov", sales: 5000 },
  { month: "Dec", sales: 5100 },
  { month: "Jan", sales: 6600 },
  { month: "Feb", sales: 7000 },
  { month: "Mar", sales: 7900 },
  { month: "Apr", sales: 8100 },
];

function SalesOverviewChart() {
  return (
    <ChartSection title="Sales Overview">
      <ResponsiveContainer width={"100%"} height={"100%"}>
        <AreaChart data={salesData} margin={{top:4 , right:16, left:0, bottom:0}}>
          {/*gradient*/}
          <defs>
            <linearGradient id="salesGradient" x1="0" x2="0" y1="0" y2="1">
              <stop offset="10%" stopColor="#34D399" stopOpacity={0.3} />
              <stop offset="60%" stopColor="#34D399" stopOpacity={0.08} />
              <stop offset="100%" stopColor="#34D399" stopOpacity={0} />
            </linearGradient>
          </defs>

          <CartesianGrid
            stroke="rgba(255, 255, 255, 0.04)"
            strokeDasharray="3 3"
          />
          <XAxis
            dataKey="month"
            stroke="#9CA3AF"
            tick={{ fill: "#9CA3AF", fontSize: 12 }}
            interval={0}
            padding={{left:10, right:10}}
          />
          <YAxis
            stroke="#9CA3AF"
            domain={[0, "auto"]}
            tick={{ fill: "#9CA3AF", fontSize: 12 }}
            tickFormatter={value => `${value / 1000}k`}
          />

          {/* Tooltip and Legend */}
          <Tooltip
            formatter={value => [`${value.toLocaleString()}`, "Sales"]}
            contentStyle={{
              backgroundColor: "rgba(0,0,0,0.75)",
              borderColor: "rgba(52, 211, 153, 0.25)",
              borderRadius: "10px",
            }}
            itemStyle={{ color: "#E5E7EB", fontSize:13 }}
            labelStyle={{ color: "#34D399", fontSize:12 }}
            cursor={{stroke:"rgba(52,211,153,0.15)", strokeWidth: 1 }}
          />
          <Area
            type="monotone"
            dataKey="sales"
            fill="url(#salesGradient)"
            stroke="#10B981"
            strokeWidth={2}
            dot={false}
            activeDot={{
              r: 5,
              fill: "#34D399",
              stroke: "#34D399",
              strokeWidth: 2,
            }}
          />
        </AreaChart>
      </ResponsiveContainer>
    </ChartSection>
  );
}

export default SalesOverviewChart;
