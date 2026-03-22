// PieChart.js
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

const category_data = [
  { name: "Electronics", value: 3250, color:"#059669", border:"#10B981" },
  { name: "Clothing",    value: 2080, color:"#E11D48", border:"#F43F5E" },
  { name: "Furniture",   value: 1670, color:"#7C3AED", border:"#8B5CF6" },
  { name: "Toys",        value: 1900, color:"#EA580C", border:"#FB923C" },
  { name: "Groceries",   value: 1800, color:"#0891B2", border:"#06B6D4" },
];
const sortedData = [...category_data].sort((a, b) => b.value - a.value);

const PieChartComponent = () => {
  const [activeIndex, setActiveIndex] = useState(null);
  const total = sortedData.reduce((sum, item) => sum + item.value, 0);
  const activeItem= activeIndex!==null ? sortedData[activeIndex] : sortedData[0];
  const totalPercent = Math.round((activeItem.value / total) * 100);
  const handleActive=(_,index)=>{
    setActiveIndex((prev)=> (prev === index? null : index));
  }
  return (
    <ChartSection title="Category Distribution">
      <AnimatePresence>
        <ResponsiveContainer width={"100%"} height={"100%"}>
          <PieChart>
            <text
              x="50%"
              y="44%"
              textAnchor="middle"
              dominantBaseline="center"
              style={{ fill: "#E5E7EB", fontSize: 22, fontWeight: 700 }}
            >
              {totalPercent}%
            </text>
            {/*top category name */}
            <text
              x="50%"
              y="55%"
              textAnchor="middle"
              dominantBaseline="center"
              style={{ fill: "#6B7280", fontSize: 11, fontWeight:600, textTransform:"uppercase" }}
            >
              {activeItem.name}
            </text>
            <Pie
              data={sortedData}
              dataKey="value"
              nameKey="name"
              cx="50%"
              cy="50%"
              outerRadius={88}
              innerRadius={60}
              strokeWidth={2}
              paddingAngle={2}
              stroke="#0F1720"
              onClick={handleActive}
            >
              {sortedData.map((item, index) => (
                <Cell
                  key={`cell-${index}`}
                  opacity={
                    activeIndex === null || activeIndex === index ? 1 : 0.25
                  }
                  fill={activeIndex===null || activeIndex===index ? item.color : "rgba(30,30,30,0.4)"}
                  style={{ cursor: "pointer", transition: "all 0.2s" }}
                />
              ))}
            </Pie>
            <Tooltip
              contentStyle={{
                backgroundColor: "rgba(0,0,0,0.75)",
                borderColor: "rgba(255,255,255,0.1)",
                borderRadius: "10px",
              }}
              itemStyle={{ color: "#E5E7EB", fontSize: 12 }}
              labelStyle={{ color: "#943D80", fontSize: 13 }}
              formatter={(value, name) => [`$${value.toLocaleString()},`, name]}
            />
            <Legend
              wrapperStyle={{ color: "#E5E7EB", fontSize: 12 }}
              iconType="circle"
              iconSize={10}
            />
          </PieChart>
        </ResponsiveContainer>
      </AnimatePresence>
    </ChartSection>
  );
};

export default PieChartComponent;
