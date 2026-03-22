import { motion } from "framer-motion";
import StatsCards from "../commonComps/StatsCards";
import UsersTable from "../Users/UsersTable";
import { Users, UserCheck, UserRoundPlus, UserX } from "lucide-react";
import UserGrowthChart from "../Users/UserGrowthChart";
import UserActivityChart from "../Users/UserActivityChart";
import UserDemographicChart from "../Users/UserDemographicChart";
import MainSection from "../commonComps/MainSection";

function UsersPage() {
  return (
    <MainSection title="Users">
      <motion.div
        className="grid grid-cols-1 gap-8 md:grid-cols-2 sm:gap-2
    lg:grid-cols-4"
      >
        <StatsCards
          title="Total Users"
          icon={Users}
          bgColor="bg-purple-500/10"
          color="#A855F7"
          value="152,749"
        ></StatsCards>
        <StatsCards
          title="New Users Today"
          icon={UserRoundPlus}
          bgColor="bg-emerald-500/10"
          color="#34D399"
          value={300}
        ></StatsCards>
        <StatsCards
          title="Active users"
          icon={UserCheck}
          bgColor="bg-sky-500/10"
          color="#2DD4BF"
          value="98,540"
        ></StatsCards>
        <StatsCards
          title="Churn Rate"
          icon={UserX}
          bgColor="bg-red-500/10"
          color="#EF4444"
          value="3.2%"
        ></StatsCards>
      </motion.div>

      <UsersTable />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <UserGrowthChart />
        <UserActivityChart />
        <UserDemographicChart />
      </div>
    </MainSection>
  );
}

export default UsersPage;
