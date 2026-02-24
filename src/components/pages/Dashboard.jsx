import StatsCards from "../commonComps/StatsCards";
import SalesOverviewChart from "../charts/SalesOverviewChart";
import CategoryDistributionChart from "../charts/CategoryDistributionChart";
import SalesChannelChart from "../charts/SalesChannelChart";
import { Zap, Users, ShoppingBag, BarChart } from "lucide-react";
import { motion } from "framer-motion";
import MainSection from "../commonComps/MainSection";

function Dashboard() {
  return (
    <MainSection title={"Dashboard"}>
        <motion.div
          className="grid grid-cols-1 gap-4 sm:gap-6 lg:gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 mb-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration:1}}
        >
          <StatsCards
            name="Total sales"
            icon={Zap}
            color="#10b981"
            value="$7548"
          />
          <StatsCards
            name="New Users"
            icon={Users}
            color="#9457EB"
            value="649"
          />
          <StatsCards
            name="Total Products"
            icon={ShoppingBag}
            color="#EC4899"
            value="15475"
          />
          <StatsCards
            name="Conversion rate"
            icon={BarChart}
            color="#3b82fc"
            value="$11,345"
          />
        </motion.div>
        <div className="grid grid-cols-1 gap-8  lg:grid-cols-2 sm:grid-cols-1">
          <SalesOverviewChart />
          <CategoryDistributionChart />
          <SalesChannelChart />
        </div>
        </MainSection>
     
  );
}

export default Dashboard;
