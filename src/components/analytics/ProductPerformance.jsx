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

const productPerformanceData = [
  { name: "Product A", sales: 4000, revenue: 2400, profit: 2400 },
  { name: "Product B", sales: 3000, revenue: 1398, profit: 2210 },
  { name: "Product C", sales: 2000, revenue: 9800, profit: 2290 },
  { name: "Product D", sales: 2780, revenue: 3908, profit: 2000 },
  { name: "Product E", sales: 1890, revenue: 4800, profit: 2181 },
];

function ProductPerformance() {
  return (
    <ChartSection title="Performance by Product">
      <ResponsiveContainer width={"100%"} height={"100%"}>
        <BarChart
          data={productPerformanceData}
          barCategoryGap="25%"
          barGap={6}
          margin={{ top: 4, right: 4, left: 0, bottom: 0 }}
        >
          <CartesianGrid
            strokeDasharray="4 4"
            stroke="rgba(255, 255, 255, 0.04)"
            vertical={false}
          />
          <XAxis
            dataKey="name"
            stroke="#9CA3AF"
            tick={{ fill: "#9CA3Af", fontSize: 12 }}
          />
          <YAxis
            stroke="#9CA3AF"
            tick={{ fill: "#9CA3Af", fontSize: 12 }}
            tickFormatter={(v) => `$${v / 1000}k`}
            width={45}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: "rgba(0,0,0,0.75)",
              borderColor: "rgba(167,139,250, 0.25)",
              borderRadius: "10px",
            }}
            labelStyle={{ color: "#A78BFA", fontSize: 13 }}
            cursor={{ fill: "rgba(139,92, 246,0.08)" }}
            itemStyle={{ color: "#E5E7EB", fontSize: 12 }}
            formatter={(value, name) => [`$${value.toLocaleString()}`, name.charAt(0).toUpperCase() + name.slice(1)]}
          />
          <Legend
            wrapperStyle={{ fontSize: 12, color: "#E5E7EB" }}
            iconType="circle"
            iconSize={10}
          />

          {/* Bar chart with sales data */}
          <Bar dataKey="sales" fill="#06B6D4" radius={[6, 6, 0, 0]} />
          <Bar dataKey="revenue" fill="#A78BFA" radius={[6, 6, 0, 0]} />
          <Bar dataKey="profit" fill="#F97171" radius={[6, 6, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </ChartSection>
  );
}

export default ProductPerformance;
