import { motion } from "framer-motion"


function ChartSection({children, className="", title}) {
  return (
    <motion.div
    className={`bg-white/5 shadow-xl backdrop-blur-xl rounded-2xl p-4 border-2 border-white/10 ${className}`}
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay: 0.1 }}
  >
    <div className="flex flex-col h-80 flex-1">
      <h2 className="mb-2 text-left text-sm sm:text-base font-medium text-gray-400">
        {title}
      </h2>
      <div className="flex-1">
      {children}
      </div>
      </div>
      </motion.div>
  )
}

export default ChartSection