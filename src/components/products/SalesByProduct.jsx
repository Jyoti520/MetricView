import React from "react";
import {
  Legend,
  ResponsiveContainer,
  Line,
  LineChart,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import ChartSection from "../commonComps/ChartSection";

const salesData = [
  { month: "Jul", sales: 2000 },
  { month: "Aug", sales: 3400 },
  { month: "Sep", sales: 4500 },
  { month: "Oct", sales: 4200 },
  { month: "Nov", sales: 5000 },
  { month: "Dec", sales: 5100 },
  { month: "Jan", sales: 5600 },
  { month: "Feb", sales: 6900 },
  { month: "Mar", sales: 7000 },
  { month: "Apr", sales: 7300 },
  { month: "May", sales: 8000 },
  { month: "Jun", sales: 8100 },
];

// Custom colors for each category
const COLORS = [
  "#FF0733",
  "#33FF57",
  "#3357FF",
  "#FF33A6",
  "#FF9333",
  "#7EF978",
];

function SalesByProduct() {
  return (
    <ChartSection title="Sales by Product">
      <ResponsiveContainer width={"100%"} height={"100%"}>
        <LineChart
          data={salesData}
          margin={{ top: 10, right: 20, left: 0, bottom: 5 }}
        >
          <XAxis
            dataKey="month"
            stroke="#D5D3DB"
            tick={{ fill: "#D5D3DB", fontSize: 12 }}
          />
          <YAxis stroke="#9CA3AF" fontSize={12} />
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
            dot={{ r: 5, fill: "#8B5CF6", strokeWidth: 0 }}
            activeDot={{ r: 4, fill: "#8B5CF6", strokeWidth: 0 }}
            type="monotone"
            dataKey="sales"
            stroke="#5321B6"
            fill="#7C3AED"
            fillOpacity={0.08}
            strokeWidth={2}
          />
          <Legend/>
        </LineChart>
      </ResponsiveContainer>
    </ChartSection>
  );
}

export default SalesByProduct;
