import React from "react";
import { motion } from "framer-motion";

function StatsCards({ title, icon: Icon, bgColor, color, value, }) {
  return (
    <motion.div
      className="bg-white/5 backdrop-blur-xl rounded-xl border border-white/10 mb-6 shadow-xl"
      whileHover={{ y: -5, boxShadow: "0 12px 25px rgba(99, 102, 241, 0.18)" }}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      // transition={{ delay: index * 0.1 }}//
       >

      <div className="flex gap-4 items-center justify-around p-5 sm:px-5 py-4">
        <div className={`${bgColor} p-3 rounded-xl`}>
          <Icon size={22} color={color}></Icon>
        </div>
        <span className="flex flex-col items-center gap-1">
          <span className="text-sm tracking-wide font-medium text-gray-400">
            {title}
          </span>
          <p className="text-lg sm:text-xl md:text-2xl font-medium text-center text-gray-100">
            {value}
          </p>
        </span>
      </div>
    </motion.div>
  );
}

export default StatsCards;
