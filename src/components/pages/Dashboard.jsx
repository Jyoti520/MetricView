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
          className="grid grid-cols-1 gap-4 sm:gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 mb-6"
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
            bgColor="bg-violet-500/10"
            color="#A78BFA"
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
            bgColor="bg-blue-500/10"
            color="#3B82FC"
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
