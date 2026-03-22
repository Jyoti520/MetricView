import React from "react";
import {
  ResponsiveContainer,
  Tooltip,
  CartesianGrid,
  XAxis,
  YAxis,
  Bar,
  BarChart,
  Legend,
} from "recharts";
import ChartSection from "../commonComps/ChartSection";

const segmentationData = [
  { metric: "Engagement", A: 120, B: 110 },
  { metric: "Loyalty", A: 98, B: 130 },
  { metric: "Satisfaction", A: 87, B: 130 },
  { metric: "Spend", A: 99, B: 100 },
  { metric: "Frequency", A: 85, B: 90 },
  { metric: "Recency", A: 65, B: 85 },
];

function CustomerSegmentation() {
  return (
    <ChartSection title="Customer Segmentation">
      <ResponsiveContainer width={"100%"} height={"100%"}>
        <BarChart
          data={segmentationData} layout="vertical"
          margin={{ top: 4, right: 16, left:20, bottom: 0 }} barCategoryGap="30%" barGap={4}
        >
          <CartesianGrid stroke="rgba(255,255,255,0.05)" strokeDasharray="4 4" vertical={false} />

          <XAxis
            type="number"
            domain={[0,140]}
            stroke="#9CA3AF"
            tick={{ fill:"#9CA3Af",fontSize: 12 }}
          />
          <YAxis
            dataKey="metric"
            type="category"
            stroke="#9CA3AF"
            tick={{ fill:"#9CA3Af",fontSize: 12 }}
          />
           <Tooltip
           formatter={(value,name)=> [value, `Segment ${name}`]}
            contentStyle={{
              backgroundColor: "rgba(0,0,0,0.75)",
              borderColor: "rgba(167,139,250,0.25)",
              borderRadius: "10px",
            }}
            labelStyle={{color:"9D6FF8", fontSize:12}}
            itemStyle={{color:"#E5E7EB", fontSize:11}}
            cursor={{ fill: "rgba(167,139,250,0.08)", strokeWidth: 1 }}
          />
          <Legend
            wrapperStyle={{ color: "#E5E7EB", fontSize: 12 }} iconSize={10}
            formatter={(value)=> `Segment ${value}`}
          />
          <Bar
            dataKey="A"
            fill="#9D6FF8"
            radius={[0,8,8,0]}
          />
          <Bar
            dataKey="B"
            fill="#0EA5E9"
            radius={[0,8,8,0]}
          />
         
        </BarChart>
      </ResponsiveContainer>
    </ChartSection>
  );
}

export default CustomerSegmentation;
