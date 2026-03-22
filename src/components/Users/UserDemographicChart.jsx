import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import ChartSection from "../commonComps/ChartSection";

const userDemographicData = [
  { name: "18-24", value: 20 },
  { name: "25-34", value: 30 },
  { name: "34-44", value: 25 },
  { name: "45-54", value: 15 },
  { name: "55+",   value: 10 },
];
// Custom colors for each category
const COLORS = ["#0891B2", "#7C3AED", "#F43F5E", "#059669", "#EA580C"];

function UserDemographicChart() {
  const [activeIndex, setActiveIndex] = useState(null);
  const highest = [...userDemographicData].sort((a, b) => b.value - a.value)[0];
  return (
    <ChartSection className="lg:col-span-2 h-[500px] md:h-[400px]" title="User Demographics">
      <div className="flex flex-col md:flex-row gap-6 items-center p-2">
        <div className="w-full md:flex-1 h-[250px] md:h-[300px] flex justify-center items-center">
          <ResponsiveContainer width={"100%"} height={"100%"}>
            <PieChart>
              <Pie
                data={userDemographicData}
                dataKey="value"
                cx="50%"
                cy="50%"
                outerRadius="80%"
                innerRadius="55%"
                paddingAngle={3}
                stroke="none"
                onMouseEnter={() => setActiveIndex(i)}
                onMouseLeave={() => setActiveIndex(null)}
              >
                {userDemographicData.map((_, i) => (
                  <Cell
                    key={`cell-${i}`}
                    fill={COLORS[i % COLORS.length]}
                    opacity={
                      activeIndex === null || activeIndex === i ? 1 : 0.15
                    }
                    style={{ cursor: "pointer", transition: "opacity 0.2s" }}
                  />
                ))}
              </Pie>
              <text
                x="50%"
                y="44%"
                textAnchor="middle"
                fill={activeIndex !== null ? COLORS[activeIndex] : "#2DD4BF"}
                fontSize={20}
                fontWeight={600}
              >
                {activeIndex !== null
                  ? `${userDemographicData[activeIndex].value}%`
                  : `${highest.value}%`}
              </text>

              <text
                x="50%"
                y="58%"
                textAnchor="middle"
                fill={activeIndex !== null ? COLORS[activeIndex] : "#64748B"}
                fontSize={14}
                fontWeight={500}
              >
                {activeIndex !== null
                  ? `${userDemographicData[activeIndex].name}`
                  : `${highest.name}`}
              </text>

              <Tooltip
                contentStyle={{
                  backgroundColor: "rgba(0,0,0,0.75)",
                  borderColor: "rgba(139,92,246,0.25)",
                  borderRadius: "10px",
                }}
                itemStyle={{ color: "#E5E7EB" }}
                labelStyle={{ color: "#A78BFA" }}
                formatter={(value) => [`${value}%`, "Share"]}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
        {/* custom legend */}
        <div className="w-full md:flex-1 min-w-0">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-1 gap-4">
          {userDemographicData.map((data, i) => {
            const isActive = activeIndex === i;
            return (
              <div
                key={data.name}
                className="flex items-center gap-2 cursor-pointer"
                onMouseEnter={() => setActiveIndex(i)}
                onMouseLeave={() => setActiveIndex(null)}
              >
                <div
                  className="w-2 h-2 rounded-full flex-shrink-0 transition-all duration-200"
                  style={{
                    backgroundColor: COLORS[i % COLORS.length],
                    boxShadow: isActive ? `0 0 8px ${COLORS[i]}` : "none",
                  }}
                ></div>
                <span
                  className={`text-xs w-12 min-w-0 transition-all truncate ${isActive ? "text-white font-semibold" : "text-gray-300"}`}
                >
                  {data.name}
                </span>
                <div className="flex-1 h-1.5 bg-slate-800 rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-300"
                    style={{
                      width:`${data.value}%`,
                      backgroundColor: COLORS[i],
                    }}
                  />
                </div>
                <span
                  className="text-xs font-bold w-7 text-right flex-shrink-0"
                  style={{ color: isActive ? COLORS[i] : "#475569" }}
                >
                  {data.value}%
                </span>
              </div>
            );
          })}
          </div>
        </div>
      </div>
    </ChartSection>
  );
}

export default UserDemographicChart;
