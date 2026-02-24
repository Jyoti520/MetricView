import React from "react";
import {
  ResponsiveContainer,
  Line,
  LineChart,
  Tooltip,
  XAxis,
  YAxis,
  Legend,
  CartesianGrid,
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
        <LineChart data={salesData}>
          <CartesianGrid stroke="#374151" vertical={false} strokeDasharray='3 3'/>
          <XAxis
            dataKey="month"
            stroke="#D5D3DB"
            tick={{ fill: "#D5D3DB", fontSize: 12 }}
           
          />
          <YAxis stroke="#9CA3AF" fontSize={12} />
          <Legend/>
          <Tooltip
            contentStyle={{
              backgroundColor: "rgba(0,0,0,0.75)",
              borderColor: "#8B5CF6",
              borderRadius: "8px",
            }}
            itemStyle={{ color: "#E5E7EB" }}
            labelStyle={{ color: "#F3F4F5" }}
          />
          <Line
            type="monotone"
            dataKey="sales"
            stroke="#9457EB"
            strokeWidth={2}
            dot={{ strokeWidth: 0, r: 3, fill: "#9683EC" }}
            activeDot={{ strokeWidth: 2, r: 2 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </ChartSection>
  );
}

export default SalesOverviewChart;
