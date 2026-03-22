import React, { useState } from "react";

import { AnimatePresence } from "framer-motion";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import ChartSection from "../commonComps/ChartSection";

const ordersDistributionData = [
  { name: "Pending", value: 35 },
  { name: "Processing", value: 55 },
  { name: "Shipped", value: 70 },
  { name: "Delivered", value: 130 },
];
// Custom colors for each category
const COLORS = ["#F59E0B", "#0EA5E9", "#8B5Cf6", "#10B981"];

function OrdersDistribution() {
    const [activeIndex, setActiveIndex] = useState(null);
    const total = ordersDistributionData.reduce((sum, item) => sum + item.value, 0);
  return (
    <ChartSection title="Order Status">
      <AnimatePresence>
        <ResponsiveContainer width={"100%"} height={"100%"}>
          <PieChart>
            <text
              x="50%"
              y="48%"
              textAnchor="middle"
              dominantBaseline="center"
              style={{ fill: "#E5E7EB", fontSize: 18, fontWeight: 600 }}
            >
              {total}
            </text>
            <text
              x="50%"
              y="56%"
              textAnchor="middle"
              dominantBaseline="center"
              style={{ fill: "#6B7280", fontSize: 11, fontWeight: 600 }}
            >
              Total Orders
            </text>
            <Pie
              data={ordersDistributionData}
              dataKey="value"
              nameKey="name"
              cx="50%" 
              cy="50%" 
              stroke="#0f1720"
              paddingAngle={3}
              outerRadius={88}
              innerRadius={58}
              strokeWidth={2}
              onMouseEnter={(_, i) => setActiveIndex(i)}
              onMouseLeave={() => setActiveIndex(null)}
            >
              {ordersDistributionData.map((data, index) => (
                <Cell
                  key={`cell-${index}`}
                  opacity={
                    activeIndex === null || activeIndex === index ? 1 : 0.25
                  }
                  fill={COLORS[index % COLORS.length]}
                  style={{ cursor: "pointer", transition: "opacity 0.2s" }}
                />
              ))}
            </Pie>

            <Tooltip
              contentStyle={{
                backgroundColor: "rgba(0,0,0,0.75)",
                borderColor: "rgba(139,92,246,0.25)",
                borderRadius: "10px",
              }}
              itemStyle={{ color: "#E5E7EB" }}
              labelStyle={{ color: "#0EA5E9" }}
              formatter={(value,name)=> [value,name]}
            />
            <Legend
              iconType="circle"
              iconSize={10}
              wrapperStyle={{ color: "#0EA5E9",fontSize:12 }}
            ></Legend>
          </PieChart>
        </ResponsiveContainer>
      </AnimatePresence>
    </ChartSection>
  );
}

export default OrdersDistribution;
