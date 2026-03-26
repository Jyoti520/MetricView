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

const channelPerformance = [
  { name: "Online Store", value: 5000 },
  { name: "Physical Store", value: 3000 },
  { name: "Wholesale", value: 1500 },
  { name: "Resellers", value: 2500 },
  { name: "Direct Sales", value: 2000 },
];

const sortedData = [...channelPerformance].sort((a, b) => b.value - a.value);

const COLORS = ["#8B5CF6", "#F97376", "#EC4899", "#10B981", "#0EA5E9"];

function ChannelPerformance() {
  const [activeIndex, setActiveIndex] = useState(null);
  const total = sortedData.reduce((sum, item) => sum + item.value, 0);
  return (
    <ChartSection title="Channel Performance">
      <AnimatePresence initial={false}>
        <ResponsiveContainer width={"100%"} height={"100%"}>
          <PieChart>
            <text
              x="50%"
              y="45%"
              textAnchor="middle"
              dominantBaseline="center"
              style={{ fill: "#E5E7EB", fontSize: 16, fontWeight: 600 }}
            >
              ${total.toLocaleString()}
            </text>
            <text
              x="50%"
              y="54%"
              textAnchor="middle"
              dominantBaseline="center"
              style={{ fill: "#6B7280", fontSize: 11, fontWeight:600 }}
            >
              Total Revenue
            </text>
            <Pie
              data={sortedData}
              dataKey="value"
              cx="50%"
              cy="50%"
              stroke="#0f1720"
              outerRadius={88}
              innerRadius={58}
              paddingAngle={3}
              strokeWidth={2}
              onMouseEnter={(_, i) => setActiveIndex(i)}
              onMouseLeave={() => setActiveIndex(null)}
            >
              {sortedData.map((_, index) => (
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
                borderColor: "rgba(139, 92, 246,0.25)",
                borderRadius: "10px",
              }}
              itemStyle={{ color: "#E5E7EB" }}
              labelStyle={{ color: "#A4B5FC", fontSize: 12 }}
              formatter={(value,name) => [`$${value.toLocaleString()}`, name]}
            />
            <Legend
              wrapperStyle={{ color: "#0EA5E9", fontSize: 11 }}
              iconType="circle"
              iconSize={9}
            />
          </PieChart>
        </ResponsiveContainer>
      </AnimatePresence>
    </ChartSection>
  );
}

export default ChannelPerformance;
