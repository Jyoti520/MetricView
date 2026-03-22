import React from "react";
import {
  Legend,
  ResponsiveContainer,
  Line,
  LineChart,
  Tooltip,
  XAxis,
  YAxis,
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
  { month: "Jan", sales: 5600 },
  { month: "Feb", sales: 6900 },
  { month: "Mar", sales: 7000 },
  { month: "Apr", sales: 7300 },
  { month: "May", sales: 8000 },
  { month: "Jun", sales: 8100 },
];

function SalesByProduct() {
  return (
    <ChartSection title="Sales by Product">
      <ResponsiveContainer width={"100%"} height={"100%"}>
        <LineChart
          data={salesData}
          margin={{ top: 4, right: 4, left: 0, bottom: 0 }}
        >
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
            tickFormatter={(v) => `$${v / 1000}k`}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: "rgba(0,0,0,0.75)",
              borderColor: "rgba(251,146,60,0.25)",
              borderRadius: "10px",
            }}
            itemStyle={{ color: "#E5E7EB" }}
            labelStyle={{ color: "#FB923C" }}
            formatter={(value) => [`$${value.toLocaleString()}`, "Sales"]}
            cursor={{stroke:"rgba(251,146,60,0.15)", strokeWidth:1}}
          />
          <Line
            type="monotone"
            dataKey="sales"
            stroke="#FB923C"
            strokeWidth={2.5}
            dot={false}
            activeDot={{
              r: 5,
              fill: "#FB923C",
              stroke: "#FB923C",
              strokeWidth: 2,
            }}
          />
        </LineChart>
      </ResponsiveContainer>
    </ChartSection>
  );
}

export default SalesByProduct;
