import React from "react";
import { AnimatePresence } from "framer-motion";
import {
  Cell,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";
import ChartSection from "../commonComps/ChartSection";

const salesByCategory = [
  { name: "Electronics", value: 500 },
  { name: "Clothing", value: 200 },
  { name: "Furniture", value: 150 },
  { name: "Toys", value: 300 },
  { name: "Groceries", value: 180 },
];

const COLORS = {
  Electronics: "#8B5Cf6",
  Clothing: "#F43F5E",
  Furniture: "#34D399",
  Toys: "#94A3B8",
  Groceries: "#FB923C",
};

function SalesBycategoryChart() {
  const sortedCategory = [...salesByCategory].sort((a, b) => b.value - a.value);
  const totalSales = salesByCategory.reduce(
    (sum, data) => sum + data.value,
    0,
  );
  const percentData = sortedCategory.map((item) => ({
    ...item,
    percentage: ((item.value / totalSales) * 100).toFixed(0),
  }));

  return (
    <ChartSection title="Sales by category">
        <ResponsiveContainer width={"100%"} height={"100%"}>
          <BarChart
            layout="vertical"
            data={percentData}
            margin={{ top: 10, right: 30, left: 20, bottom: 0 }}
            barSize={20}
          >
           <CartesianGrid horizontal={false} strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)"/>
            {/* X and Y axes */}
            <XAxis type="number" stroke="#9CA3AF" tick={{fill:"#9CA3AF", fontSize:12}} tickFormatter={(v)=> `$${v}`}/>
            <YAxis dataKey="name" type="category" stroke="#9CA3AF" width={80} tick={{fill:"#9CA3AF", fontSize:12}} />

            <Tooltip
              contentStyle={{
                backgroundColor: "rgba(0,0,0,0.75)",
                borderColor: "rgba(16,185,219,0.25)",
                borderRadius: "10px",
              }}
              cursor={{ fill: "rgba(255,255,255,0.06)" }}
              itemStyle={{ color: "#E5E7EB"}}
              labelStyle={{ color: "#34D399" }}
              
            />
            <Bar
              dataKey="value"
              radius={[0, 9, 9, 0]}
            >
              {percentData.map((data, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[data.name]} fillOpacity={0.9}/>
              ))}
            </Bar>
            
          </BarChart>
        </ResponsiveContainer>
    </ChartSection>
  );
}

export default SalesBycategoryChart;
