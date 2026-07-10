import {
  LayoutDashboard,
  CirclePlus,
  ReceiptText,
  PieChart,
  PiggyBank,
  LogOut,
} from "lucide-react";
import { NavLink } from "react-router-dom";
import { useNavigate } from "react-router-dom";

function SideBar() {

  const navigate = useNavigate();
  const navItems = [
    {
      text: "Dashboard",
      link: "/homepage",
      icon: LayoutDashboard,
    },
    {
      text: "Add Expenses",
      link: "/add-expense",
      icon: CirclePlus,
    },
    {
      text: "Expenses",
      link: "/all-expenses",
      icon: ReceiptText,
    },
    {
      text: "Budget",
      link: "/budget",
      icon: PiggyBank,
    },
    {
      text: "Report",
      link: "/report",
      icon: PieChart,
    },
  ];

  // Reusable active style function
  const linkClass = ({ isActive }) =>
    `flex items-center gap-3 mt-5 p-2 rounded w-55 transition-all duration-200 ${isActive
      ? "bg-green-800 border-l-4 border-green-500 text-white"
      : "text-white hover:bg-green-900"
    }`;

  function handleLogout() {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  }

  return (
    <div className="min-h-screen w-70 shrink-0 bg-green-950 flex flex-col font-[Poppins]">
      {/* Logo Section */}
      <h1 className="text-white p-5 text-left text-3xl">Ledger</h1>
      <p className="text-white ml-5 text-left text-sm">
        Personal Expense Tracker
      </p>

      {/* Navigation Links */}
      <div className="mt-20 text-xl text-left ml-5 flex flex-col">
        {navItems.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.link}
              to={item.link}
              className={linkClass}
            >
              <Icon size={20} />
              <span>{item.text}</span>
            </NavLink>
          );
        })}
      </div>
      <button
        className="bg-gray-200 mt-auto mx-5 mb-5 text-green-950 py-2 rounded-lg font-medium hover:bg-gray-300 transition flex items-center justify-center gap-2"
        onClick={handleLogout}
      >
        <LogOut size={18} />
        Logout
      </button>
    </div>
  );
}

export default SideBar;