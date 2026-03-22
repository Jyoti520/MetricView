import React from "react";
import {
  AreaChart,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  Area,
  ResponsiveContainer,
} from "recharts";
import ChartSection from "../commonComps/ChartSection";

function UserRetention() {
  const userRetentionData = [
    { day: "Week 1", retention: 90 },
    { day: "Week 2", retention: 75 },
    { day: "Week 3", retention: 65 },
    { day: "Week 4", retention: 53 },
    { day: "Week 5", retention: 47 },
    { day: "Week 6", retention: 38 },
    { day: "Week 7", retention: 35 },
    { day: "Week 8", retention: 30 },
  ];
  return (
    <ChartSection title="User Retention">
      <ResponsiveContainer width={"100%"} height={"100%"}>
        <AreaChart
          data={userRetentionData}
          margin={{ top: 4, right: 4, left: 0, bottom:0 }}
        >
          <defs>
            <linearGradient id="retentionGrad" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0%" stopColor="#F43F5E" stopOpacity={0.25}/>
              <stop offset="100%" stopColor="#F43F5E" stopOpacity={0}/>
            </linearGradient>
          </defs>
          <CartesianGrid
            strokeDasharray="4 4"
            stroke="rgba(255, 255, 255, 0.04)"
          />
          <XAxis
            dataKey="day"
            stroke="#9CA3AF"
            tick={{ fill:"#9CA3AF", fontSize: 12 }}
            interval={0}
          />
          <YAxis stroke="#9CA3AF" domain={[0, 100]} tick={{ fill:"#9CA3AF", fontSize: 12 }} tickFormatter={v=> `${v}%`}/>
      
          <Tooltip
            contentStyle={{
              backgroundColor: "rgba(0,0,0,0.75)",
              borderColor: "rgba(244,63,94,0.25)",
              borderRadius: "10px",
            }}
            labelStyle={{ fill: "#F43F5E", fontSize: 12 }}
            itemStyle={{ color: "#E5E7EB" }}
            tickFormatter={(v)=> [`${v}%`, "Retention"]}
            cursor={{stroke:"rgba(244,63,94,0.15)", strokeWidth:1}}
          />

          <Area
            type="monotone"
            dataKey="retention"
            stroke="#F43F5E"
            strokeWidth={2}
            fill="url(#retentionGrad)"
            dot={false}
            activeDot={{
              r: 5,
              stroke: "#BE185D",
              strokeWidth: 2,
            }}
          />
        </AreaChart>
      </ResponsiveContainer>
    </ChartSection>
  );
}

export default UserRetention;
