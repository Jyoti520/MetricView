import React from 'react'
import {motion} from 'framer-motion'

function StatsCards({name, icon:Icon, color, value}) {
  return (
    <motion.div className='bg-white/5 shadow-xl backdrop-blur-xl rounded-2xl border-2 border-white/10 mb-6' 
    whileHover={{y:-5, boxShadow: "0 10px 15px rgba(49, 119, 242, 0.4)"}} >
    <div className="flex justify-around gap-2 items-center px-2 py-3 sm:px-6">
    <Icon size={24} color={color}></Icon>
    <span className="flex flex-col items-center gap-1">
    <span className='text-sm font-medium text-gray-400'>{name}</span>
    <p className='text-lg sm:text-xl md:text-2xl text-center text-gray-200'>{value}</p>
    </span>
   
    </div>
      
    </motion.div>
  )
}

export default StatsCards