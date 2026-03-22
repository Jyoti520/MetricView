import { motion } from "framer-motion";
import StatsCards from "../commonComps/StatsCards";
import {
  Package2,
  TrendingUpIcon,
  AlertTriangleIcon,
  DollarSign,
} from "lucide-react";
import ProductsTable from "../products/ProductsTable";
import SalesByProduct from "../products/SalesByProduct";
import CategoryDistributionChart from '../charts/CategoryDistributionChart'
import MainSection from "../commonComps/MainSection";
import TopSellingProduct from "../products/TopSellingProduct";
function ProductsPage() {
  return (
      <MainSection title='Product Performance'>
        <motion.div
          className="grid grid-cols-1 gap-4 sm:gap-6 lg:gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 mb-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1}}
        >
          <StatsCards
            title="Total Products"
            icon={Package2}
            bgColor="bg-orange-500/10"
            color="#FB923C"
            value={3359}
          ></StatsCards>
          <StatsCards
            title="Top Selling"
            icon={TrendingUpIcon}
            bgColor="bg-emerald-500/10"
            color="#34D399"
            value={78}
          ></StatsCards>
          <StatsCards
            title="Total Revenue"
            icon={DollarSign}
            bgColor="bg-violet-500/10"
            color="#A78BFA"
            value={"$175,345"}
          ></StatsCards>
          <StatsCards
            title="Low Stock"
            icon={AlertTriangleIcon}
            bgColor="bg-red-500/10"
            color="#EF4444"
            value={28}
          ></StatsCards>
          
        </motion.div>

        <ProductsTable />

        <div className="max-w-[100%] grid grid-cols-1 gap-8 lg:grid-cols-2">
          <SalesByProduct />
          <TopSellingProduct/>
        </div>
      </MainSection>
  );
}

export default ProductsPage;

