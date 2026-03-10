import { Home, BarChart3, Settings, Menu } from "lucide-react";
import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

export default function Sidebar() {

  const [open, setOpen] = useState(false);

  const location = useLocation();
  const navigate = useNavigate();

  const activeClass = "bg-indigo-500";

  return (
    <>
      {/* Mobile Menu Button */}
      <button
        className="md:hidden fixed top-4 left-4 z-50 bg-indigo-600 text-white p-2 rounded"
        onClick={() => setOpen(!open)}
      >
        <Menu size={20} />
      </button>

      <div
        className={`fixed md:static top-0 left-0 h-full w-64 bg-indigo-600 text-white transform ${
          open ? "translate-x-0" : "-translate-x-full"
        } md:translate-x-0 transition-transform duration-200`}
      >

        <div className="text-2xl font-bold p-6 border-b border-indigo-400">
          Admin
        </div>

        <nav className="flex flex-col p-4 space-y-3">

          <button
            onClick={() => navigate("/admin-dashboard")}
            className={`flex items-center gap-3 p-3 rounded hover:bg-indigo-500 ${
              location.pathname === "/admin-dashboard" ? activeClass : ""
            }`}
          >
            <Home size={18} />
            Home
          </button>

          <button
            onClick={() => navigate("/analytics")}
            className={`flex items-center gap-3 p-3 rounded hover:bg-indigo-500 ${
              location.pathname === "/analytics" ? activeClass : ""
            }`}
          >
            <BarChart3 size={18} />
            Analytics
          </button>

          <button
            onClick={() => navigate("/settings")}
            className={`flex items-center gap-3 p-3 rounded hover:bg-indigo-500 ${
              location.pathname === "/settings" ? activeClass : ""
            }`}
          >
            <Settings size={18} />
            Settings
          </button>

        </nav>

      </div>
    </>
  );
}