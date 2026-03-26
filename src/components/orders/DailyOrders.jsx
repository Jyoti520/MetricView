import React from "react";
import {
  ResponsiveContainer,
  Line,
  LineChart,
  Tooltip,
  XAxis,
  YAxis,
  CartesianGrid,
} from "recharts";
import ChartSection from "../commonComps/ChartSection";

const dailyOrders = [
  { date: "7/01", orders: 45 },
  { date: "7/02", orders: 56 },
  { date: "7/03", orders: 47 },
  { date: "7/04", orders: 50 },
  { date: "7/05", orders: 56 },
  { date: "7/06", orders: 61 },
  { date: "7/07", orders: 63 },
];

function DailyOrders() {
  return (
    <ChartSection title="Daily Orders">
      <ResponsiveContainer width={"100%"} height={"100%"}>
        <LineChart data={dailyOrders} margin={{top:4, right:16, bottom:0, left:0}}>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)"/>
          <XAxis
            dataKey={"date"}
            stroke="#9CA3AF"
            tick={{ fill: "#9CA3AF", fontSize: 12 }}
          />
          <YAxis stroke="#9CA3AF"  tick={{ fill: "#9CA3AF", fontSize: 12 }} width={40}/>

          <Tooltip
            contentStyle={{
              backgroundColor: "rgba(0,0,0,0.75)",
              borderColor: "rgba(14,165,233,0.25)",
              borderRadius: "10px",
            }}
            itemStyle={{ color: "#E5E7EB" }}
            labelStyle={{ color: "#0284C7" }}
            cursor={{stroke:"rgba(14,165,233,0.08)", strokeWidth:1}}
          />
          <Line
            type="monotone"
            dataKey="orders"
            stroke="#0EA5E9"
            strokeWidth={2}
            dot={{ strokeWidth: 0, r: 3, fill: "#0EA5E9" }}
            activeDot={{ strokeWidth: 2, r: 6 , stroke:"#0EA5E9"}}
          />
        </LineChart>
      </ResponsiveContainer>
    </ChartSection>
  );
}

export default DailyOrders;
