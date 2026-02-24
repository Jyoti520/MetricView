import React from "react";
import {
  Legend,
  ResponsiveContainer,
  Bar,
  BarChart,
  Tooltip,
  XAxis,
  YAxis,
  Cell,
} from "recharts";
import ChartSection from "../commonComps/ChartSection";

const salesData = [
  { name: "Online Store", sales: 5000 },
  { name: "Physical Store", sales: 3000 },
  { name: "Wholesale", sales: 1500 },
  { name: "Resellers", sales: 2500 },
  { name: "Direct Sales", sales: 2000 },
];

const COLORS = ["#7C3AED", "#8B5CF6", "#A78BFA", "#C4B5FD", "#DDD6FE"];

function SalesChannelChart() {
  const sortedData= [...salesData.sort((a,b)=> b.sales - a.sales)];
  return (
    <ChartSection
      className="lg:col-span-2"
      title="sales through channel"
    >
        <ResponsiveContainer
          width={"100%"}
          height={"100%"}
         
        >
          <BarChart data={sortedData}>

            {/* X and Y axes */}
            <XAxis dataKey="name" stroke="#9CA3AF" tick={{fill:"#9CA3AF", fontSize:16}}/>
            <YAxis stroke="#9CA3AF" tick={{fill:"#9CA3AF", fontSize:16}} />

            {/* Tooltip and Legend */}
            <Tooltip
              contentStyle={{
              backgroundColor: "rgba(0,0,0,0.75)",
              borderColor: "#8B5CF6",
              borderRadius: "8px",
            }}
            cursor={{fill:"rgba(124,58,237,0.1)"}}
            itemStyle={{ color: "#E9D5FF" }}
            labelStyle={{ color: "#C3B5FD" }}
            />
            <Legend/>

            {/* Bar chart with sales data */}
            <Bar dataKey="sales" fill="#8B5CF6" barSize={50} radius={[6, 6, 0, 0]}>
              {sortedData.map((entry, index) => (
                <Cell
                  key={`cell-${index}`}
                  fill={COLORS[index % COLORS.length]}
                />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </ChartSection>
  );
}

export default SalesChannelChart;
