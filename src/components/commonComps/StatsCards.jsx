import React from "react";
import { motion } from "framer-motion";

function StatsCards({ title, icon: Icon, bgColor, color, value, }) {
  return (
    <motion.div
      className="bg-white/5 backdrop-blur-xl rounded-xl border border-white/5 shadow-xl"
      whileHover={{ y: -5, boxShadow: "0 12px 25px rgba(99, 102, 241, 0.18)" }}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
       >

      <div className="flex  px-6 py-5 gap-16 sm:gap-6 items-center sm:p-5">
        <div className={`${bgColor} p-3 rounded-xl flex-shrink-0`}>
          <Icon size={18} color={color}/>
        </div>
        <div className="flex flex-col gap-1">
          <span className="text-xs sm:text-sm font-medium text-slate-400 whitespace-nowrap truncate">
            {title}
          </span>
          <p className="text-lg sm:text-xl font-medium text-center text-slate-100">
            {value}
          </p>
        </div>
      </div>
    </motion.div>
  );
}

export default StatsCards;
