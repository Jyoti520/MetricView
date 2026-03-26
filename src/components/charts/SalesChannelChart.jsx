import React, { useState } from "react";
import {
  Legend,
  ResponsiveContainer,
  Bar,
  BarChart,
  Tooltip,
  XAxis,
  YAxis,
  Cell,
  CartesianGrid,
} from "recharts";
import ChartSection from "../commonComps/ChartSection";

const salesData = [
  { name: "Online Store", sales: 5000 },
  { name: "Physical Store", sales: 3000 },
  { name: "Wholesale", sales: 1500 },
  { name: "Resellers", sales: 2500 },
  { name: "Direct Sales", sales: 2000 },
];

const COLORS = ["#7C3AED","#8B5CF6", "#9661F7", "#A78BFA", "#C5B5FD"];

function SalesChannelChart() {
  const [activeIndex, setActiveIndex] = useState(null);
  const sortedData = [...salesData].sort((a, b) => b.sales - a.sales);

  return (
    <ChartSection className="lg:col-span-2" title="Sales by channel">
      <ResponsiveContainer width={"100%"} height={"100%"}>
        <BarChart
          data={sortedData}
          onMouseLeave={() => setActiveIndex(null)}
          margin={{ top: 4, right: 4, left: 0, bottom: 0 }}
        >
          <defs>
            {COLORS.map((c, i) => (
              <linearGradient
                key={i}
                id={`barchart${i}`}
                x1="0"
                y1="0"
                x2="0"
                y2="1"
              >
                <stop offset="0%" stopColor={c} stopOpacity={1} />
                <stop offset="100%" stopColor={c} stopOpacity={0.6} />
              </linearGradient>
            ))}
          </defs>
          <CartesianGrid
            stroke="rgba(255,255,255,0.04)"
            strokeDasharray="4 4"
          />
          {/* X and Y axes */}
          <XAxis
            dataKey="name"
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
            formatter={(value,name) => [`$${value.toLocaleString()}`, name]}
            contentStyle={{
              backgroundColor: "rgba(0,0,0,0.75)",
              borderColor: "rgba(139,92,246,0.25)",
              borderRadius: "10px",
            }}
            cursor={{ fill: "rgba(139,92,246,0.08)", radius: 8 }}
            itemStyle={{ color: "#E5E7EB" }}
            labelStyle={{ color: "#A78BFA" }}
          />

          {/* Bar chart with sales data */}
          <Bar
            dataKey="sales"
            barSize={36}
            radius={[8, 8, 0, 0]}
            onMouseEnter={(_, i) => setActiveIndex(i)}
          >
            {sortedData.map((_, i) => (
              <Cell
                key={`cell-${i}`}
                fill={`url(#barchart${i})`}
                opacity={
                  activeIndex === null || activeIndex === i ? 1 : 0.25
                }
                style={{ transition: "opacity 0.2s" }}
              />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </ChartSection>
  );
}

export default SalesChannelChart;
