import { Routes, Route } from "react-router-dom";
import Dashboard from "./components/pages/Dashboard";
import Sidebar from "./components/Sidebar";
import UsersPage from "./components/pages/UsersPage";
import SalesPage from "./components/pages/SalesPage";
import ProductsPage from "./components/pages/ProductsPage";
import OrdersPage from "./components/pages/OrdersPage";
import AnalyticsPage from "./components/pages/AnalyticsPage";
import ProfilePage from "./components/pages/ProfilePage";

function App() {
  return (
      <div
        className="flex h-screen text-gray-100 overflow-hidden 
    bg-gradient-to-r from-zinc-950 to-black"
      >
        <Sidebar />

        <Routes>
          <Route path="/" element={<Dashboard />}></Route>
          <Route path="/products" element={<ProductsPage />}></Route>
          <Route path="/users" element={<UsersPage />}></Route>
          <Route path="/sales" element={<SalesPage />}></Route>
          <Route path="/orders" element={<OrdersPage />}></Route>
          <Route path="/analytics" element={<AnalyticsPage />}></Route>
          <Route path="/profile" element={<ProfilePage />}></Route>
        </Routes>
      </div>
  );
}

export default App;
