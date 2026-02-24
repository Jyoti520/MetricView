import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  BarChart2,
  DollarSign,
  LayoutDashboard,
  Menu,
  Settings,
  ShoppingBag,
  ShoppingCart,
  TrendingUp,
  Users,
} from "lucide-react";

import { AnimatePresence, motion } from "framer-motion";

let sidebar_navItems = [
  { name: "Overview", icon: LayoutDashboard, color: "#6366F1", href: "/" },
  { name: "Products", icon: ShoppingBag, color: "#6366F1", href: "/products" },
  { name: "Users", icon: Users, color: "#c4b5fd", href: "/users" },
  { name: "Sales", icon: DollarSign, color: "#6EE789", href: "/sales" },
  { name: "Orders", icon: ShoppingCart, color: "#93c5fd", href: "/orders" },
  { name: "Analytics", icon: TrendingUp, color: "#06b6d4", href: "/analytics" },
  { name: "Settings", icon: Settings, color: "#bcbcbc", href: "/settings" },
];

function Sidebar() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [isMobile, setIsMobile] = useState(false);
  const location = useLocation();

  // Update the sidebar state based on window width (for responsiveness)
  const handleResize = () => {
    if (window.innerWidth <= 768) {
      setIsSidebarOpen(false); // Collapse sidebar on mobile
      setIsMobile(true);
    } else {
      setIsMobile(false);
    }
  };

  // Adding resize event listener on mount
  useEffect(() => {
    window.addEventListener("resize", handleResize);
    handleResize(); // Set initial state based on the current window width

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);
  return (
      <motion.div
        className={`relative z-10 flex-shrink-0 ${
          isSidebarOpen ? "w-64" : "w-24"
        }`}
        animate={{ width: isSidebarOpen ? 256 : 96 }}
        transition={{ duration: 0.3, ease: "easeInOut" }}
      >
        <div className="h-full border-r-2 border-white/10 bg-purple-900/10 flex flex-col p-4 transition-all backdrop-blur-xl ">
          {
            <motion.button
              className="p-2 rounded-full hover:bg-white/5 text-gray-400 max-w-fit transition-[transform,colors]"
              whileHover={{ scale: 1.1, color: "white" }}
              whileTap={{ scale: 0.9, color: "white" }}
              onClick={() => setIsSidebarOpen(!isSidebarOpen)}
              aria-label={isSidebarOpen? "Close Sidebar":"Open Sidebar"}
              aria-expanded={isSidebarOpen}
            >
              <Menu size="24" />
            </motion.button>
          }
          <nav className="mt-8 flex-grow items-center justify-center">
            {sidebar_navItems.map((item, index) => {
              const isActive = location.pathname === item.href;
              return (
                <Link
                  key={index}
                  to={item.href}
                  className="no-underline text-gray-400"
                >
                  <motion.div className={`flex justify-start py-3 mt-3 px-3 rounded-xl text-sm overflow-hidden ${isActive? "bg-white/10 text-purple-400 border-l-2 border-purple-500/30":" text-gray-400 hover:bg-white/5 hover:text-indigo-300"}`}>
                    <item.icon
                      size={20}
                      style={{ minWidth: "24px" }}
                    />
                    <AnimatePresence mode="wait">
                      {isSidebarOpen && (
                        <motion.span
                          className={`ml-4 whitespace-nowrap ${isActive? " text-purple-300":" text-gray-300"}`}
                          initial={{ opacity: 0, width: 0 }}
                          animate={{ opacity: 1, width: "auto" }}
                          exit={{ opacity: 0, width: 0 }}
                          transition={{ duration: 0.2 }}
                        >
                          {item.name}
                        </motion.span>
                      )}
                    </AnimatePresence>
                  </motion.div>
                </Link>
              );
            })}
          </nav>
        </div>
      </motion.div>
  );
}

export default Sidebar;
