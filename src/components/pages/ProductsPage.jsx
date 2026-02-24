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
            name="Total Products"
            icon={Package2}
            color="#8B5CF6"
            value={3359}
          ></StatsCards>
          <StatsCards
            name="Top Selling"
            icon={TrendingUpIcon}
            color="#6EE787"
            value={78}
          ></StatsCards>
          <StatsCards
            name="Low Stock"
            icon={AlertTriangleIcon}
            color="#EF4444"
            value={28}
          ></StatsCards>
          <StatsCards
            name="Total Revenue"
            icon={DollarSign}
            color="#108981"
            value={"$175,345"}
          ></StatsCards>
        </motion.div>

        <ProductsTable />

        <div className="max-w-[100%] grid grid-cols-1 gap-8 lg:grid-cols-2">
          <SalesByProduct />
          <CategoryDistributionChart/>
        </div>
      </MainSection>
  );
}

export default ProductsPage;

