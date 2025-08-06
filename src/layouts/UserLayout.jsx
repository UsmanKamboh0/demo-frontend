import { useState } from "react";
import { Outlet, NavLink, useNavigate } from "react-router-dom";
import { HiMenu, HiX } from "react-icons/hi"; // You can use any icon library
import API from "../utils/axios";

export default function UserLayout() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await API.post("/auth/logout"); // Backend should clear cookie/session
      // Redirect to login
      navigate("/login");
    } catch (error) {
      console.error("Logout failed", error);
    }
  };
  
  const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);

  return (
    <div className="flex h-screen">
      {/* Sidebar - shown on desktop */}
      <aside className="hidden md:block w-64 bg-blue-900 text-white">
        <nav className="p-4 space-y-4">
          <NavLink to="/user" className="block">Dashboard</NavLink>
          <NavLink to="/user/link-accounts" className="block">Link Accounts</NavLink>
          <NavLink to="/user/loans" className="block">Loans</NavLink>
          <NavLink to="/user/repayment-history" className="block">Repayment History</NavLink>
          <NavLink to="/user/help-center" className="block">Help Center</NavLink>
          <NavLink to="/user/usersettings" className="block">Settings</NavLink>
          <button
          onClick={handleLogout}
          className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded"
        >
          Logout
        </button>
        </nav>
      </aside>

      {/* Sidebar - shown on mobile */}
      {isSidebarOpen && (
        <div className="fixed inset-0 z-40 flex md:hidden">
          <div className="w-64 bg-blue-900 text-white p-4 space-y-4">
            <button onClick={toggleSidebar} className="mb-4 text-white">
              <HiX size={24} />
            </button>
            <NavLink to="/" className="block" onClick={toggleSidebar}>Dashboard</NavLink>
            <NavLink to="/link-accounts" className="block" onClick={toggleSidebar}>Link Accounts</NavLink>
            <NavLink to="/loans" className="block" onClick={toggleSidebar}>Loans</NavLink>
            <NavLink to="/repayment-history" className="block" onClick={toggleSidebar}>Repayment History</NavLink>
            <NavLink to="/help-center" className="block" onClick={toggleSidebar}>Help Center</NavLink>
            <NavLink to="/settings" className="block" onClick={toggleSidebar}>Settings</NavLink>
            <button
          onClick={handleLogout}
          className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded"
        >
          Logout
        </button>
          </div>
          {/* Overlay to close sidebar */}
          <div className="flex-1 bg-black bg-opacity-50" onClick={toggleSidebar}></div>
        </div>
      )}

      {/* Main content */}
      <div className="flex-1 flex flex-col overflow-y-auto">
        {/* Top bar with hamburger menu on mobile */}
        <header className="bg-white p-4 shadow-md flex items-center justify-between md:hidden">
          <button onClick={toggleSidebar} className="text-blue-900">
            <HiMenu size={24} />
          </button>
          <h1 className="text-lg font-semibold">Admin Panel</h1>
        </header>

        <main className="p-6 bg-gray-100 flex-1">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
