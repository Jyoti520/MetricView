// PieChart.js
import React from "react";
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

const category_data = [
  { name: "Electronics", value: 5000 },
  { name: "Clothing", value: 2000 },
  { name: "Furniture", value: 1500 },
  { name: "Toys", value: 3000 },
  { name: "Groceries", value: 1800 },
];
const sortedData= [...category_data].sort((a,b)=> a.value - b.value)

// Custom colors for each category
const COLORS = ["#7C3AED", "#8B5CF6", "#A78BFA", "#C4B5FD", "#DDD6FE"];

const PieChartComponent = () => {
  return (
    <ChartSection title="Performance by order">
      <AnimatePresence>
        <ResponsiveContainer width={"100%"} height={"100%"}>
          <PieChart>
            <Pie
              data={category_data}
              dataKey="value"
              nameKey="name"
              cx="50%"
              cy="50%"
              stroke="#0f1720"
              paddingAngle={3}
              outerRadius={90}
              innerRadius={50}
              strokeWidth={1}
            >
              {sortedData.map((data, index) => (
                <Cell
                  key={`cell-${index}`}
                  fill={COLORS[index % COLORS.length]}
                />
              ))}
            </Pie>
            <Tooltip
              contentStyle={{
                backgroundColor: "rgba(0,0,0,0.75)",
                borderColor: "#8B5CF6",
                borderRadius: "8px",
              }}
              itemStyle={{ color: "#E5E7EB" }}
              labelStyle={{ color: "#F3F4F5" }}
            />
            <Legend
              layout="horizontal"
              verticalAlign="bottom"
              align="center"
              wrapperStyle={{ color: "#9CA3AF" }}
            ></Legend>
          </PieChart>
        </ResponsiveContainer>
      </AnimatePresence>
    </ChartSection>
  );
};

export default PieChartComponent;
