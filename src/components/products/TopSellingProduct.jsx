import React from "react";
import ChartSection from "../commonComps/ChartSection";
import { AnimatePresence } from "framer-motion";
import {
  BarChart,
  Bar,
  CartesianGrid,
  ResponsiveContainer,
  XAxis,
  YAxis,
  Tooltip
} from "recharts";
const PRODUCT_DATA = [
  { id: 0, productName: "Power Bank", category: "Electronics",     sales: 2300 },
  { id: 1, productName: "Lamp",       category: "Home & Living",   sales: 1150 },
  { id: 2,productName: "Water Filter",category: "Home Appliances", sales: 1800,},
  { id: 3, productName: "Earbuds",    category: "Electronics",     sales: 2500 },
  { id: 4, productName: "Tea Maker",  category: "Kitchenware",     sales: 1100 },
  { id: 5, productName: "Desk Fan",   category: "Home Appliances", sales: 1600 },
];
const sortedData = [...PRODUCT_DATA].sort((a, b) => b.sales - a.sales);

function TopSellingProduct() {
  return (
    <ChartSection title="Top Selling Products">
      <AnimatePresence>
        <ResponsiveContainer width={"100%"} height={"100%"}>
          <BarChart
            layout="vertical"
            data={sortedData}
            barSize={6}
            margin={{ top: 4, right: 16, left:20, bottom: 0 }}
            width={30}
          >
            <CartesianGrid
              stroke="rgba(255,255,255,0.04)"
              strokeDasharray="3 3"
              horizontal={false}
            />
            <XAxis
              type="number"
              stroke="#9CA3AF"
              tick={{ fill: "#9CA3AF", fontSize: 12 }}
            />
            <YAxis
              type="category"
              dataKey="productName"
              stroke="#9CA3AF"
              tick={{ fill: "#9CA3AF", fontSize: 12 }}
              width={40}
            />
            <Tooltip
              formatter={(value) => [value, "Units Sold"]}
              contentStyle={{
                backgroundColor: "rgba(0,0,0,0.75)",
                borderColor: "rgba(20,184,166,0.25)",
                borderRadius: "10px",
              }}
              itemStyle={{ color: "#E5E7EB" }}
              labelStyle={{ color: "#14B8A6" }}
              cursor={{ fill: "rgba(20,184,166,0.08)" }}
            />
            <Bar dataKey="sales" fill="#14B8A6" radius={[0, 16, 16, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </AnimatePresence>
    </ChartSection>
  );
}

export default TopSellingProduct;
