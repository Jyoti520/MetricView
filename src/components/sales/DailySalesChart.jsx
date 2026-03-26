import React from "react";
import {
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
  LineChart,
  Line,
  CartesianGrid,
} from "recharts";
import ChartSection from "../commonComps/ChartSection";

const dailySales = [
  { day: "Mon", sales: 920 },
  { day: "Tue", sales: 1340 },
  { day: "Wed", sales: 780 },
  { day: "Thu", sales: 1125 },
  { day: "Fri", sales: 1890 },
  { day: "Sat", sales: 1560 },
  { day: "Sun", sales: 1210 },
];

function DailyOrders() {
  return (
    <ChartSection title="Weekly Sales Trend">
      <ResponsiveContainer width={"100%"} height={"100%"}>
        <LineChart data={dailySales}>
          <CartesianGrid
            horizontal={false}
            strokeDasharray="3 3"
            stroke="rgba(255,255,255,0.04)"
          />
          {/* X and Y axes */}
          <XAxis
            dataKey="day"
            stroke="#9CA3AF"
            tick={{ fill: "#9CA3AF", fontSize: 12 }}
          />
          <YAxis
            stroke="#9CA3AF"
            tick={{ fill: "#9CA3AF", fontSize: 12 }}
            tickFormatter={(v) => `$${v / 1000}k`}
            width={40}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: "rgba(0,0,0,0.75)",
              borderColor: "rgba(16,185,129,0.25)",
              borderRadius: "10px",
            }}
            itemStyle={{ color: "#E5E7EB", fontWeight: 600 }}
            labelStyle={{ color: "#34D399" }}
            formatter={(v) => `$${v.toLocaleString()}`}
            cursor={{stroke:"rgba(52,211,153,0.15)", strokeWidth: 1 }}
          />
          <Line
            type="monotone"
            dataKey="sales"
            stroke="#34D399"
            strokeWidth={2}
            dot={{ strokeWidth: 0, r: 3, fill: "#34D399" }}
            activeDot={{ strokeWidth: 2, r: 5, stroke: "#10B981" }}
          />
        </LineChart>
      </ResponsiveContainer>
    </ChartSection>
  );
}

export default DailyOrders;
