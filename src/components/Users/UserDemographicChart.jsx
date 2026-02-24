import React from 'react'
import {AnimatePresence, motion} from 'framer-motion'
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer
} from 'recharts';
import ChartSection from '../commonComps/ChartSection';

const userDemographicData=[
  {name:"18-24", value:20},
  {name:"25-34", value:30},
  {name:"34-44", value:25},
  {name:"45-54", value:15},
  {name:"55+",   value:10},
  
]
  // Custom colors for each category
  const COLORS = ['#3b82fc', '#22C550', '#F59E0B', '#EF4444', '#8B5CF6'];

 
function UserDemographicChart() {
  return (
    <ChartSection
    className="lg:col-span-2 mb-2"
    title='User Demographics'
  >
  <AnimatePresence>
  <ResponsiveContainer width={"100%"} height={'100%'} >
  <PieChart>
    <Pie
      data={userDemographicData}
      dataKey="value"
      cx="50%" // Center X position
      cy="50%" // Center Y position
      outerRadius={100}
      fill="#9CA3AF"
      fontSize={14}
      label={({name, percent}) => `${name} ${(percent * 100).toFixed(0)}%`}
    >
      {userDemographicData.map((entry, index) => (
        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
      ))}
    </Pie>
    
        <Tooltip contentStyle={{backgroundColor: "#111827",
              borderColor: "#374151",
              borderRadius:"8px"}}      itemStyle={{ color: "#E5E7EB" }}
            labelStyle={{color:"#F3F4F5"}} />
        <Legend />
  </PieChart>
</ResponsiveContainer>
</AnimatePresence>
</ChartSection>
  )
}

export default UserDemographicChart