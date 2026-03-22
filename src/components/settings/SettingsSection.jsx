import { motion } from "framer-motion";

function SettingsSection({ icon: Icon, title, children, delay=0, danger=false }) {
  return (
    <motion.div
      className="bg-white/5 hover:bg-white/[0.07] backdrop-blur-xl rounded-2xl mb-4 border border-white/10 transition-colors duration-200"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration:0.4, ease:[0.25, 0.1, 0.25, 1] }}
    >
      <div className={`flex items-center gap-3 px-5 py-4 border-b ${danger?"border-red-500/15":"border-white/[0.06]"}`}>
      <div className={`w-8 h-8 flex justify-center items-center flex-shrink-0 p-2 rounded-lg ${danger? "bg-red-500/10":"bg-violet-500/10"}`}>
        <Icon size={16} className={danger? "text-red-500":"text-violet-400"}/>
        </div>
        <h2 className={`text-base text-gray-100 font-medium ${danger? "text-red-500":"text-slate-200"}`}>{title}</h2>
      </div>
      <div className="px-6 py-5">{children}</div>
    </motion.div>
  );
}

export default SettingsSection;
