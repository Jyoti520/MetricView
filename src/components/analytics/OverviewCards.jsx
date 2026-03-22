import {
  ArrowDown,
  ArrowUpRight,
  DollarSign,
  Eye,
  ShoppingCart,
  Users,
} from "lucide-react";
import { motion } from "framer-motion";

const overviewData = [
  { name: "Revenue", value: "$1,234,567", change: 12.5, icon: DollarSign, color:'emerald' },
  { name: "Users", value: "46,678", change: 8.5, icon: Users, color:'indigo' },
  { name: "Orders", value: "9,827", change: -3.2, icon: ShoppingCart, color:'blue' },
  { name: "Page Views", value: "1,234,567", change: 15.7, icon: Eye,  color:'purple' },
];
const colorCodes= {
  Revenue:"bg-emerald-500/10 text-emerald-400",
  Users:"bg-indigo-500/10 text-indigo-400",
  Orders:"bg-blue-500/10 text-blue-400",
  "Page Views":"bg-violet-500/20 text-violet-400"
}
function OverviewCards() {
  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 sm:gap-4 lg:grid-cols-4 mb-6">
      {overviewData.map((data, index) => (
        <motion.div
          className="px-5 py-3 bg-white/5 shadow-xl backdrop-blur-xl rounded-xl border border-white/10"
          key={data.name}
          whileHover={{
            y: -5,
            boxShadow: "0 12px 25px rgba(99, 102, 241, 0.18)",
          }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1 }}
        >
          <div className="flex items-center justify-between">
            <div className="flex flex-col gap-1">
              <h3 className="text-sm text-gray-400">{data.name}</h3>
              <p className="text-xl sm:text-2xl text-gray-100 font-medium">
                {data.value}
              </p>
            </div>
            <div
              className={`p-3 rounded-xl ${colorCodes[data.name].split(" ")[0]}`}
            >
              <data.icon
                size={22}
                className={colorCodes[data.name].split(" ")[1]}
              />
            </div>
          </div>
          {/* change value */}
          <div
            className={`flex items-center mt-3 ${data.change >= 0 ? "text-emerald-500" : "text-red-500"}`}
          >
            {data.change >= 0 ? (
              <ArrowUpRight size={18} />
            ) : (
              <ArrowDown size={18} />
            )}
            <span className="text-xs ml-1 font-medium">{data.change}%</span>
            <span className="text-xs text-gray-400 ml-2">vs last period</span>
          </div>
        </motion.div>
      ))}
    </div>
  );
}

export default OverviewCards;
