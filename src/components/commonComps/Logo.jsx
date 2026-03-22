import { AnimatePresence } from "framer-motion";
import { ChevronRight, TrendingUp } from "lucide-react";
import { motion } from "framer-motion";

function Logo({ isSidebarOpen, setIsSidebarOpen }) {
  return (
    <div className="flex items-center gap-3 px-1 pb-3 mb-2 border-b border-white/5">
      <div className="w-8 h-8 bg-gradient-to-br from-violet-500 to-violet-700 rounded-md flex justify-center items-center flex-shrink-0 shadow-[0_0_14px_rgba(139,92,246,0.4)]">
        <TrendingUp size={15} className="text-white" />
      </div>
      <AnimatePresence initial={false}>
        {isSidebarOpen && (
          <motion.span
            className="text-violet-50 font-semibold text-[15px] tracking-wide whitespace-nowrap overflow-hidden"
            initial={{ opacity: 0, width: 0 }}
            animate={{ opacity: 1, width: "auto" }}
            exit={{ opacity: 0, width: 0 }}
            transition={{ duration: 0.2 }}
          >
            MetricView
          </motion.span>
        )}
      </AnimatePresence>
      {/* Toggle Button */}
      <motion.button
        className="flex justify-center items-center ml-auto flex-shrink-0 w-7 h-7 rounded-md border border-violet-500/20 hover:border-violet-500/30 bg-violet-500/5 hover:bg-violet-500/15 text-violet-400 hover:text-violet-300 transition-colors"
        onClick={() => setIsSidebarOpen((prev) => !prev)}
        whileHover={{ scale: 1.06 }}
        whileTap={{ scale: 0.93 }}
        aria-label={isSidebarOpen ? "Close Sidebar" : "Open Sidebar"}
        aria-expanded={isSidebarOpen}
      >
        <motion.div
          animate={{ rotate: isSidebarOpen ? 180 : 0 }}
          transition={{ duration: 0.3 }}
        >
          <ChevronRight size={14} />
        </motion.div>
      </motion.button>
    </div>
  );
}

export default Logo;
