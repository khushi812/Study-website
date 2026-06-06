import { useState } from "react";

import { useAuth } from "@/contexts/AuthContext";
import { useTheme } from "@/contexts/ThemeContext";

import {
  useNavigate,
  useLocation,
  Link,
} from "react-router-dom";

import { Button } from "@/components/ui/button";

import {
  LayoutDashboard,
  CheckCircle2,
  Calendar,
  User,
  LogOut,
  ListTodo,
  Moon,
  Sun,
  TimerReset,
  BarChart3,
  BrainCircuit,
  Menu,
  ChevronLeft,
} from "lucide-react";

interface LayoutProps {
  children: React.ReactNode;
}

export function Layout({
  children,
}: LayoutProps) {

  const { user, logout } =
    useAuth();

  const { theme, toggleTheme } =
    useTheme();

  const navigate = useNavigate();

  const location = useLocation();

  // MOBILE SIDEBAR
  const [sidebarOpen, setSidebarOpen] =
    useState(false);

  // DESKTOP COLLAPSE
  const [collapsed, setCollapsed] =
    useState(false);

  // LOGOUT
  const handleLogout = async () => {

    await logout();

    navigate("/login");
  };

  // NAV ITEMS
  const navItems = [
    {
      label: "Dashboard",
      icon: LayoutDashboard,
      href: "/dashboard",
    },

    {
      label: "Tasks",
      icon: ListTodo,
      href: "/tasks",
    },

    {
      label: "Calendar",
      icon: Calendar,
      href: "/calendar",
    },

    {
      label: "Pomodoro",
      icon: TimerReset,
      href: "/pomodoro",
    },

    {
      label: "Analytics",
      icon: BarChart3,
      href: "/analytics",
    },

    {
      label: "AI Planner",
      icon: BrainCircuit,
      href: "/ai-timetable",
    },

    {
      label: "Completed",
      icon: CheckCircle2,
      href: "/completed",
    },

    {
      label: "Profile",
      icon: User,
      href: "/profile",
    },
  ];

  // ACTIVE NAV
  const isActive = (href: string) =>
    location.pathname === href;

  return (

    <div className="min-h-screen bg-slate-50 dark:bg-[#0f172a] flex transition-colors duration-300">

      {/* DESKTOP SIDEBAR */}
      <aside
        className={`
          ${
            collapsed
              ? "w-24"
              : "w-72"
          }
          bg-white
          dark:bg-[#111827]
          border-r
          border-gray-200
          dark:border-slate-700
          fixed
          h-screen
          hidden
          md:flex
          flex-col
          transition-all
          duration-300
          z-40
        `}
      >

        {/* COLLAPSE BUTTON */}
        <div className="flex justify-end p-4">

          <button
            onClick={() =>
              setCollapsed(!collapsed)
            }
            className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-slate-800 transition"
          >

            {collapsed ? (

              <Menu className="w-5 h-5 text-gray-700 dark:text-slate-200" />

            ) : (

              <ChevronLeft className="w-5 h-5 text-gray-700 dark:text-slate-200" />

            )}

          </button>

        </div>

        {/* LOGO */}
        <div className="h-20 flex items-center px-6 border-b border-gray-100 dark:border-slate-700">

          <Link
            to="/dashboard"
            className={`flex items-center ${
              collapsed
                ? "justify-center w-full"
                : "gap-3"
            }`}
          >

            <img
              src="https://cdn.builder.io/api/v1/image/assets%2F82fdd505f94948cea711459e8aa02b19%2F65e53010b4ed4b93809bd75ff7c7d7da?format=webp&width=800&height=1200"
              alt="StudyPlanner"
              className="h-11 w-11 object-contain"
            />

            {!collapsed && (

              <div>

                <h1 className="text-2xl font-bold text-gray-900 dark:text-slate-100">

                  StudyPlanner

                </h1>

                <p className="text-xs text-gray-500 dark:text-slate-400">

                  Productivity Dashboard

                </p>

              </div>

            )}

          </Link>

        </div>

        {/* NAVIGATION */}
        <nav className="flex-1 px-4 py-6 space-y-2 overflow-y-auto">

          {navItems.map((item) => (

            <Link
              key={item.href}
              to={item.href}
            >

              <Button
                variant="ghost"
                className={`
                  w-full
                  ${
                    collapsed
                      ? "justify-center"
                      : "justify-start"
                  }
                  h-12
                  rounded-xl
                  text-base
                  transition-all
                  duration-300
                  ${
                    isActive(item.href)
                      ? "bg-blue-600 text-white hover:bg-blue-700 shadow-lg shadow-blue-500/20"
                      : "text-gray-700 dark:text-slate-300 hover:bg-gray-100 dark:hover:bg-slate-800"
                  }
                `}
              >

                <item.icon
                  className={`w-5 h-5 ${
                    collapsed
                      ? ""
                      : "mr-3"
                  }`}
                />

                {!collapsed &&
                  item.label}

              </Button>

            </Link>
          ))}

        </nav>

        {/* USER PROFILE */}
        <div className="p-4 border-t border-gray-100 dark:border-slate-700">

          <div
            className={`flex items-center ${
              collapsed
                ? "justify-center"
                : "gap-3"
            }`}
          >

            <div className="w-12 h-12 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold text-lg shadow-lg shadow-blue-500/30">

              {user?.displayName?.charAt(0) ||
                user?.email?.charAt(0) ||
                "U"}

            </div>

            {!collapsed && (

              <div className="flex-1 min-w-0">

                <p className="font-semibold text-gray-900 dark:text-slate-100 truncate">

                  {user?.displayName ||
                    "Student"}

                </p>

                <p className="text-xs text-gray-500 dark:text-slate-400 truncate">

                  {user?.email}

                </p>

              </div>

            )}

          </div>

          {/* ACTION BUTTONS */}
          <div
            className={`mt-4 flex ${
              collapsed
                ? "flex-col"
                : "gap-2"
            }`}
          >

            {/* THEME */}
            <Button
              variant="outline"
              size="sm"
              onClick={toggleTheme}
              className="flex-1 dark:border-slate-700 dark:bg-slate-800 dark:hover:bg-slate-700 dark:text-slate-100"
            >

              {theme === "light" ? (

                <Moon className="w-4 h-4" />

              ) : (

                <Sun className="w-4 h-4" />

              )}

            </Button>

            {/* LOGOUT */}
            <Button
              variant="destructive"
              size="sm"
              onClick={handleLogout}
              className={`${
                collapsed
                  ? "mt-2"
                  : "flex-1"
              }`}
            >

              <LogOut
                className={`w-4 h-4 ${
                  collapsed
                    ? ""
                    : "mr-1"
                }`}
              />

              {!collapsed &&
                "Logout"}

            </Button>

          </div>

        </div>

      </aside>

      {/* MOBILE HEADER */}
      <div className="md:hidden fixed top-0 left-0 right-0 h-16 bg-white dark:bg-[#111827] border-b border-gray-200 dark:border-slate-700 flex items-center justify-between px-4 z-50 transition-colors duration-300">

        <Link
          to="/dashboard"
          className="flex items-center gap-2"
        >

          <img
            src="https://cdn.builder.io/api/v1/image/assets%2F82fdd505f94948cea711459e8aa02b19%2F65e53010b4ed4b93809bd75ff7c7d7da?format=webp&width=800&height=1200"
            alt="Logo"
            className="h-9 w-9"
          />

          <span className="font-bold text-lg text-gray-900 dark:text-slate-100">

            StudyPlanner

          </span>

        </Link>

        <button
          onClick={() =>
            setSidebarOpen(!sidebarOpen)
          }
          className="text-gray-700 dark:text-slate-300"
        >

          ☰

        </button>

      </div>

      {/* MOBILE SIDEBAR */}
      {sidebarOpen && (

        <div className="fixed inset-0 z-50 md:hidden">

          {/* OVERLAY */}
          <div
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            onClick={() =>
              setSidebarOpen(false)
            }
          />

          {/* SIDEBAR */}
          <aside className="absolute left-0 top-0 h-full w-72 bg-white dark:bg-[#111827] shadow-2xl flex flex-col transition-colors duration-300">

            <div className="h-16 flex items-center px-6 border-b border-gray-100 dark:border-slate-700">

              <h2 className="text-xl font-bold text-gray-900 dark:text-slate-100">

                Menu

              </h2>

            </div>

            <nav className="flex-1 px-4 py-6 space-y-2">

              {navItems.map((item) => (

                <Link
                  key={item.href}
                  to={item.href}
                  onClick={() =>
                    setSidebarOpen(false)
                  }
                >

                  <Button
                    variant="ghost"
                    className={`w-full justify-start h-12 rounded-xl text-base transition-all duration-300 ${
                      isActive(item.href)
                        ? "bg-blue-600 text-white hover:bg-blue-700 shadow-lg shadow-blue-500/20"
                        : "text-gray-700 dark:text-slate-300 hover:bg-gray-100 dark:hover:bg-slate-800"
                    }`}
                  >

                    <item.icon className="w-5 h-5 mr-3" />

                    {item.label}

                  </Button>

                </Link>
              ))}

            </nav>

          </aside>

        </div>
      )}

      {/* MAIN CONTENT */}
      <main
        className={`flex-1 transition-all duration-300 ${
          collapsed
            ? "md:ml-24"
            : "md:ml-72"
        }`}
      >

        <div className="p-4 md:p-8 pt-24 md:pt-8">

          {children}

        </div>

      </main>

    </div>
  );
}