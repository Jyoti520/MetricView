import {motion} from 'framer-motion'
import StatsCards from '../commonComps/StatsCards'
import { DollarSign, CreditCardIcon, ShoppingBagIcon, ArrowRightLeft} from 'lucide-react'
import SalesAreaChart from '../sales/SalesAreaChart'
import SalesBycategoryChart from '../sales/SalesBycategoryChart'
import DailySalesChart from '../sales/DailySalesChart'
import MainSection from '../commonComps/MainSection'


const salesStats={
    totalRevenue:"$1,256,786",
    avgOrderValue:"$75.00",
    conversionRate:"3.45",
    salesGrowth:"14.5%"
}

function SalesPage() {
  return (
    <MainSection title='Sales'>
        <motion.div
          className="grid grid-cols-1 gap-4 md:grid-cols-2 sm:gap-2
    lg:grid-cols-4 mb-8"
        >
          <StatsCards
            title="Sales growth"
            icon={CreditCardIcon}
            bgColor="bg-emerald-500/10"
            color="#34D399"
            value={salesStats.salesGrowth}
          ></StatsCards>
          <StatsCards
            title="Average order value"
            icon={ShoppingBagIcon}
            bgColor="bg-amber-500/10"
            color="#F59E0B"
            value={salesStats.avgOrderValue}
          ></StatsCards>
          <StatsCards
            title="Conversion Rate"
            icon={ArrowRightLeft}
            bgColor="bg-violet-500/10"
            color="#A78BFA"
            value={salesStats.conversionRate}
          ></StatsCards>
           <StatsCards
            title="Total Revenue"
            icon={DollarSign}
            bgColor="bg-blue-500/10"
            color="#3B82F6" 
            value={salesStats.totalRevenue}
          ></StatsCards>
          
        </motion.div>

        <SalesAreaChart/>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
       <SalesBycategoryChart/>  
       <DailySalesChart/>
       </div>
      </MainSection>
  )
}

export default SalesPage