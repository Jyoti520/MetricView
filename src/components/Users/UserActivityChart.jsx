import React from 'react'
import { Bar, BarChart, XAxis, YAxis, ResponsiveContainer,Tooltip,Legend  } from 'recharts'
import { motion } from 'framer-motion'
import ChartSection from '../commonComps/ChartSection';



  const userActivityData = [
    { name: "Mon", "0-4": 20, "4-8": 40, "8-12": 60, "12-16": 80, "16-20": 100, "20-24": 30 },
    { name: "Tue", "0-4": 30, "4-8": 50, "8-12": 70, "12-16": 90, "16-20": 110, "20-24": 40 },
    { name: "Wed", "0-4": 40, "4-8": 60, "8-12": 80, "12-16": 100, "16-20": 120, "20-24": 50 },
    { name: "Thu", "0-4": 50, "4-8": 70, "8-12": 90, "12-16": 110, "16-20": 130, "20-24": 60 },
    { name: "Fri", "0-4": 60, "4-8": 80, "8-12": 100, "12-16": 120, "16-20": 140, "20-24": 70 },
    { name: "Sat", "0-4": 70, "4-8": 90, "8-12": 110, "12-16": 130, "16-20": 150, "20-24": 80 },
    { name: "Sun", "0-4": 80, "4-8": 100, "8-12": 120, "12-16": 140, "16-20": 160, "20-24": 90 },
  ];

function UserActivityChart() {
  return (
    <ChartSection title='Hourly Activity'>
      <ResponsiveContainer
        width={"100%"}
        height={"100%"}
      >
        <BarChart data={userActivityData}>
          

        
          <XAxis dataKey="name" stroke="#9CA3AF" angle={-35} tick={{fill:"#9CA3AF", fontSize:12}} height={60} textAnchor='end'/>
          <YAxis stroke="#9CA3AF" fontSize={12}/>

         
          <Tooltip
            contentStyle={{
              backgroundColor: "#111827",
              borderColor: "#374151",
              borderRadius:"8px"
            }}
            itemStyle={{ color: "#E5E7EB" }}
            labelStyle={{color:"#F3F4F5"}}
          />
          <Legend/>

        
          <Bar dataKey="0-4"   stackId={'a'}  fill="#3b82f6" opacity={0.25} barSize={20} borderRadius="50px"/>
          <Bar dataKey="4-8"   stackId={'a'}  fill="#6366F1" opacity={0.35} barSize={20}/>
          <Bar dataKey="8-12"  stackId={'a'}  fill="#6366F1" opacity={0.50} barSize={20}/>
          <Bar dataKey="12-16" stackId={'a'}  fill="#6366F1" opacity={0.65} barSize={20}/>
          <Bar dataKey="16-20" stackId={'a'}  fill="#6366F1" opacity={0.80} barSize={20}/>
          <Bar dataKey="20-24" stackId={'a'}  fill="#6366F1" opacity={0.1} barSize={20}/>
        </BarChart>
      </ResponsiveContainer>
    </ChartSection>
  )
}




export default UserActivityChart