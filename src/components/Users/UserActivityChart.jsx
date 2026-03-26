import React, { useState } from "react";
import {
  Bar,
  BarChart,
  XAxis,
  YAxis,
  ResponsiveContainer,
  Tooltip,
  Legend,
  CartesianGrid,
} from "recharts";
import ChartSection from "../commonComps/ChartSection";

const userActivityData = [
  {
    name: "Mon",
    "0-4": 20,
    "4-8": 40,
    "8-12": 60,
    "12-16": 80,
    "16-20": 100,
    "20-24": 30,
  },
  {
    name: "Tue",
    "0-4": 30,
    "4-8": 50,
    "8-12": 70,
    "12-16": 90,
    "16-20": 110,
    "20-24": 40,
  },
  {
    name: "Wed",
    "0-4": 40,
    "4-8": 60,
    "8-12": 80,
    "12-16": 100,
    "16-20": 120,
    "20-24": 50,
  },
  {
    name: "Thu",
    "0-4": 50,
    "4-8": 70,
    "8-12": 90,
    "12-16": 110,
    "16-20": 130,
    "20-24": 60,
  },
  {
    name: "Fri",
    "0-4": 60,
    "4-8": 80,
    "8-12": 100,
    "12-16": 120,
    "16-20": 140,
    "20-24": 70,
  },
  {
    name: "Sat",
    "0-4": 70,
    "4-8": 90,
    "8-12": 110,
    "12-16": 130,
    "16-20": 150,
    "20-24": 80,
  },
  {
    name: "Sun",
    "0-4": 80,
    "4-8": 100,
    "8-12": 120,
    "12-16": 140,
    "16-20": 160,
    "20-24": 90,
  },
];
const BARS_STYLE = [
  { key: "0-4",  color: "#059669",  border: "#10B981" },
  { key: "4-8",  color: "#0D9488",  border: "#14B8A6" },
  { key: "8-12", color: "#0284C7",  border: "#0EA5E9" },
  { key: "12-16",color: "#6366F1",  border: "#818CF8" },
  { key: "16-20",color: "#7C3AED",  border: "#8B5CF6"},
  { key: "20-24",color: "#7E22CE",  border: "#A855F7" },
];
function UserActivityChart() {
  const [activeKey, setActiveKey]=useState(null);

  const handleLegend=(e)=>{
   const key= e.dataKey;
   setActiveKey((prev)=> (prev===key)? null : key);
  }

  const getOpacity =(key)=>{
    if(activeKey===null) return null;
    return activeKey === key? 1 :0.1;
  }
  return (
    <ChartSection title="Hourly Activity">
      <ResponsiveContainer width={"100%"} height={"100%"}>
        <BarChart data={userActivityData} barSize={16} margin={{top:4, right:4, left:0,bottom:0}}>

          <CartesianGrid
            stroke="rgba(255, 255, 255, 0.03)"
            strokeDasharray="4 4"
            vertical={false}
          />
          <XAxis
            dataKey="name"
            stroke="#9CA3AF"
            tick={{ fill: "#9CA3AF", fontSize: 12 }}
          />
          <YAxis stroke="#9CA3AF" tick={{ fill: "#9CA3AF", fontSize: 12 }} width={40} />

          <Tooltip
            cursor={{ fill: "rgba(124,58,237,0.06)" }}
            contentStyle={{
              backgroundColor: "rgba(0,0,0,0.75)",
              borderColor: "rgba(124,58,237,0.25)",
              borderRadius: "10px",
            }}
            itemStyle={{ color: "#E5E7EB" }}
            labelStyle={{ color: "#A855F7" }}
            formatter={(value, name) => [`${value} users`, `${name}h`]}
          />
          <Legend
            wrapperStyle={{ fontSize: 11, color: "#6B7280", paddingTop: 12 }}
            iconType="circle"
            iconSize={8}
            onClick={handleLegend}
            formatter={(value) => (
              <span style={{
                color: activeKey === null || activeKey === value ? "#9CA3AF" : "#374151",
                cursor: "pointer",
                transition: "color 0.15s"
              }}>
                {value}h
              </span>
            )}
          />
          {BARS_STYLE.map((b,i)=>(
           <Bar
            key={b.key}
            dataKey={b.key}
            stackId="a"
            fill={b.color}
            stroke={b.border}
            strokeWidth={1}
            opacity={getOpacity(b.key)}
            radius={i===BARS_STYLE.length - 1? [16,16,0,0] :[0,0,0,0]}
          />
          ))}
        </BarChart>
      </ResponsiveContainer>
    </ChartSection>
  );
}

export default UserActivityChart;
