import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import {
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
import Logo from "./commonComps/Logo";

const sidebar_navItems = [
  { name: "Dashboard",   icon: LayoutDashboard, href: "/" },
  { name: "Products",   icon: ShoppingBag,      href: "/products" },
  { name: "Users",      icon: Users,            href: "/users" },
  { name: "Sales",      icon: DollarSign,       href: "/sales" },
  { name: "Orders",     icon: ShoppingCart,     href: "/orders" },
  { name: "Analytics",  icon: TrendingUp,       href: "/analytics" },
  
];

function Sidebar() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const location = useLocation();

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth <= 768) {
        setIsSidebarOpen(false);
      }
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <motion.div
      className="flex-shrink-0 h-screen"
      animate={{ width: isSidebarOpen ? 220 : 72 }}
      transition={{ duration: 0.28, ease: "easeInOut" }}
    >
      <div className="h-full flex flex-col border-r border-violet-500/20 px-3 py-5 transition-all overflow-hidden">
         {/* Logo */}
        <Logo isSidebarOpen={isSidebarOpen} setIsSidebarOpen={setIsSidebarOpen}/>

        {/* Nav Items */}
        <nav className="mt-4 flex flex-col gap-1.5 flex-1">
          {sidebar_navItems.map((item) => {
            const isActive = location.pathname === item.href;

            return (
              <div key={item.href} className="relative group">
              
                  <Link to={item.href}
                    className={`flex items-center gap-3 py-2.5 px-2 rounded-lg text-sm transition-colors
                      ${isSidebarOpen ? "justify-start" : " justify-center"}
                      ${
                        isActive
                          ? "bg-violet-500/10 text-violet-300 border border-violet-500/20"
                          : "border-transparent hover:bg-white-[0.03] hover:border-white/5"
                      }`}
                  >
                    <div className={`w-8 h-8 rounded-lg flex justify-center items-center flex-shrink-0 transition-colors ${isActive? "bg-violet-500/15 text-violet-400":"bg-white/[0.03] text-gray-500 group-hover:bg-white/[0.06] group-hover:text-gray-400"}`}>
                    <item.icon
                      size={16}
                    /></div>

                    <AnimatePresence initial={false}>
                      {isSidebarOpen && (
                        <motion.span
                          className={`text-sm font-medium whitespace-nowrap overflow-hidden transition-colors ${
                            isActive ? "text-violet-100" : "text-gray-400 group-hover:text-gray-300"
                          }`}
                          initial={{ opacity: 0, width: 0 }}
                          animate={{ opacity: 1, width: "auto" }}
                          exit={{ opacity: 0, width: 0 }}
                          transition={{ duration: 0.2 }}
                        >
                          {item.name}
                        </motion.span>
                      )}
                    </AnimatePresence>
                </Link>

                {/* Tooltip when collapsed */}
                {!isSidebarOpen && (
                  <div className="absolute left-full top-1/2 -translate-y-1/2 ml-3 px-2.5 py-1 rounded-md bg-gray-900 border border-violet-500/15 text-xs font-medium whitespace-nowrap opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity duration-150 z-50 shadow-xl">
                    {item.name}
                  </div>
                )}
              </div>
            );
          })}
        </nav>

        {/*Profile*/}
          <div className="pt-4 border-t border-white/5 mt-2">
          <Link to={"/profile"} className={`flex items-center gap-3 px-2 py-2 rounded-lg overflow-hidden border ${location.pathname==="/profile"? "bg-violet-500/10 border-violet-500/20":"bg-white/[0.02] border-white/5 hover:bg-white/[0.04]"} ${!isSidebarOpen ? "justify-center" : ""}`}>
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-violet-500 to-violet-700 flex items-center justify-center text-white text-[13px] font-semibold flex-shrink-0">
              C
            </div>
            <AnimatePresence initial={false}>
              {isSidebarOpen && (
                <motion.div
                  className="overflow-hidden"
                  initial={{ opacity: 0, width: 0 }}
                  animate={{ opacity: 1, width: "auto" }}
                  exit={{ opacity: 0, width: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <p className="text-[13px] font-medium text-slate-200 whitespace-nowrap">charles</p>
                  <p className="text-[11px] text-violet-400/60 whitespace-nowrap">charles@metric.io</p>
                </motion.div>
              )}
            </AnimatePresence>
          </Link>
        </div>
      </div>
    </motion.div>
  );
}

export default Sidebar;