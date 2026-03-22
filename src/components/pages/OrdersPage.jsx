import { color, motion } from "framer-motion";
import {
  CheckCircle2,
  Clock,
  DollarSign,
  ShoppingBag,
  ShoppingBagIcon,
  ShoppingBasket,
  ShoppingCart,
} from "lucide-react";
import StatsCard from "../commonComps/StatsCards";
import DailyOrders from "../orders/DailyOrders";
import OrdersDistribution from "../orders/OrdersDistribution";
import OrdersTable from "../orders/OrdersTable";
import MainSection from "../commonComps/MainSection";
import StatsCards from "../commonComps/StatsCards";

const STATS = {
  totalOrders: 1533,
  pendingOrder: 45,
  completeOrders: 1145,
  totalRevenue: 97888,
};
const orderStats = [
  {
    title: "Total Orders",
    Icon: ShoppingCart ,
    bgColor:"bg-blue-500/10",
    color: "#3B82F6",
    value: STATS.totalOrders,
  },
  {
    title: "Pending Order",
    Icon:  Clock ,
    bgColor:"bg-amber-500/10",
    color: "#F59E0B",
    value: STATS.pendingOrder,
  },
  {
    title: "Complete Orders",
    Icon: CheckCircle2 ,
     bgColor:"bg-teal-500/10",
    color: "#14B8A6",
    value: STATS.completeOrders,
  },
  {
    title: "Total Revenue",
    Icon: DollarSign ,
    bgColor:"bg-violet-500/10",
    color: "#A78BFA",
    value: STATS.totalRevenue,
  },
];
function OrdersPage() {
  return (
    <MainSection title="Orders">
      {/* STaTS */}
      <motion.div
        className="grid grid-cols-1 gap-4 md:grid-cols-2 sm:grid-cols-2 lg:grid-cols-4"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        {orderStats.map((item, index) => (
          <StatsCards
            key={index}
            title={item.title}
            icon={item.Icon}
            bgColor={item.bgColor}
            color={item.color}
            value={item.value}
          />
        ))}
      </motion.div>

      {/* CHARTs */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-6">
        <DailyOrders />
        <OrdersDistribution />
      </div>
      <OrdersTable />
    </MainSection>
  );
}

export default OrdersPage;
