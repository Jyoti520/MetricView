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
          className="grid grid-cols-1 gap-4 sm:gap-6 lg:gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 mb-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration:1}}
        >
          <StatsCards
            title="Total sales"
            bgColor="bg-emerald-500/10"
            icon={Zap}
            color="#10B981"
            value="$7548"
          />
          <StatsCards
            title="New Users"
            icon={Users}
            bgColor="bg-rose-500/10"
            color="#FB7185"
            value="649"
          />
          <StatsCards
            title="Total Products"
            icon={ShoppingBag}
            bgColor="bg-orange-500/10"
            color="#FB923C"
            value="15475"
          />
          <StatsCards
            title="Conversion rate"
            icon={BarChart}
            bgColor="bg-violet-500/10"
            color="#9B6FF8"
            value="$11,345"
          />
        </motion.div>
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2 sm:grid-cols-1">
          <SalesOverviewChart />
          <CategoryDistributionChart />
          <SalesChannelChart />
        </div>
        </MainSection>
     
  );
}

export default Dashboard;
