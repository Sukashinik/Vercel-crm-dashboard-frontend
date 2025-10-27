import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  Users,
  Activity,
  BarChart3,
  PieChart,
  Calendar,
  Settings,
  LogOut,
  UserCircle,
  Crown,
  LayoutDashboard,
  Menu,
  X,
  Shield,
  Database,
  UserCheck,
  ChevronRight,
  Zap,
  Bell,
  Home
} from "lucide-react";

const getNavigationItems = (userRole) => {
  const baseItems = [
    { name: "Home", id: "home", Icon: Home, path: "/" },
    { name: "Dashboard", id: "dashboard", Icon: LayoutDashboard, path: "/dashboard" },
  ];

  if (userRole === 'ADMIN') {
    return [
      ...baseItems,
      { name: "Users", id: "users", Icon: UserCheck, path: "/admin/users" },
      { name: "System Settings", id: "settings", Icon: Settings, path: "/admin/settings" },
      { name: "Security Center", id: "security", Icon: Shield, path: "/admin/security" },
      { name: "Database", id: "database", Icon: Database, path: "/admin/database" },
      { name: "Analytics", id: "analytics", Icon: BarChart3, path: "/analytics" },
    ];
  }

  // Default items for SALES_REP and ANALYST
  return [
    ...baseItems,
    { name: "Customers", id: "customers", Icon: Users, path: "/customers" },
    { name: "Activity Log", id: "interactions", Icon: Activity, path: "/interactions" },
    { name: "Analytics", id: "analytics", Icon: BarChart3, path: "/analytics" },
    { name: "Calendar", id: "calendar", Icon: Calendar, path: "/calendar" },
  ];
};

const MobileSidebar = ({ isOpen, onClose, navigate, currentPath, user, navigationItems }) => (
  <AnimatePresence>
    {isOpen && (
      <>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black bg-opacity-50 z-50 lg:hidden backdrop-blur-sm"
          onClick={onClose}
        />
        <motion.div
          initial={{ x: -300 }}
          animate={{ x: 0 }}
          exit={{ x: -300 }}
          transition={{ type: "spring", damping: 30, stiffness: 300 }}
          className="fixed left-0 top-0 h-full w-80 bg-gradient-to-br from-slate-950 via-slate-900 to-indigo-950 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 text-white z-50 lg:hidden flex flex-col p-8 shadow-2xl backdrop-blur-xl border-r border-slate-700/30 dark:border-gray-700"
        >
          <div className="flex justify-between items-center mb-10">
            <div className="flex items-center">
              <div className="bg-gradient-to-br from-blue-500 via-indigo-500 to-purple-600 p-3 rounded-2xl mr-4 shadow-xl ring-2 ring-blue-400/20">
                <Crown className="w-7 h-7" />
              </div>
              <div>
                <h1 className="text-xl font-black">
                  Enterprise<span className="text-transparent bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text">CRM</span>
                </h1>
                <div className="flex items-center mt-1">
                  <Zap className="w-3 h-3 text-yellow-400 mr-1" />
                  <span className="text-xs text-slate-400 font-medium">Pro Edition</span>
                </div>
              </div>
            </div>
            <button onClick={onClose} className="p-3 hover:bg-slate-700/50 rounded-xl transition-all duration-300 hover:scale-110">
              <X className="w-5 h-5" />
            </button>
          </div>
          


          <nav className="flex-1 space-y-2">
            <div className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4 px-2">Navigation</div>
            {navigationItems.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  navigate(item.path);
                  onClose();
                }}
                className={`flex items-center justify-between px-5 py-4 rounded-2xl w-full transition-all duration-300 group ${
                  currentPath === item.path 
                    ? "bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-600 text-white shadow-xl border border-blue-400/50" 
                    : "text-slate-300 hover:bg-gradient-to-r hover:from-slate-700/90 hover:to-slate-600/70 hover:text-white hover:shadow-lg border border-transparent hover:border-slate-500/50"
                }`}
              >
                <div className="flex items-center">
                  <div className={`p-2 rounded-xl mr-3 transition-all duration-300 ${
                    currentPath === item.path 
                      ? "bg-white/20" 
                      : "bg-slate-700/50 group-hover:bg-slate-600/70"
                  }`}>
                    <item.Icon className="w-4 h-4 group-hover:scale-110 transition-transform duration-300" />
                  </div>
                  <span className="font-semibold">{item.name}</span>
                </div>
                <ChevronRight className={`w-4 h-4 transition-all duration-300 ${
                  currentPath === item.path 
                    ? "opacity-100" 
                    : "opacity-0 group-hover:opacity-100"
                }`} />
              </button>
            ))}
          </nav>

          <div className="space-y-3 pt-6 border-t border-slate-700/50">
            <div className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4 px-2">Account</div>
            <button 
              onClick={() => {
                navigate('/settings');
                onClose();
              }}
              className="flex items-center justify-between px-5 py-4 w-full text-slate-300 hover:bg-gradient-to-r hover:from-slate-700/90 hover:to-slate-600/70 rounded-2xl transition-all duration-300 hover:text-white hover:shadow-lg group border border-transparent hover:border-slate-500/50">
              <div className="flex items-center">
                <div className="p-2 rounded-xl mr-3 bg-slate-700/50 group-hover:bg-slate-600/70 transition-all duration-300">
                  <Settings className="w-4 h-4 group-hover:scale-110 transition-transform duration-300" />
                </div>
                <span className="font-semibold">Settings</span>
              </div>
              <ChevronRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-all duration-300" />
            </button>

            <button 
              onClick={() => {
                localStorage.removeItem("token");
                localStorage.removeItem("user");
                navigate("/login");
              }}
              className="flex items-center justify-between px-5 py-4 w-full text-red-400 hover:bg-gradient-to-r hover:from-red-600/30 hover:to-red-500/20 rounded-2xl transition-all duration-300 hover:text-red-300 hover:shadow-lg group border border-transparent hover:border-red-500/30"
            >
              <div className="flex items-center">
                <div className="p-2 rounded-xl mr-3 bg-red-500/20 group-hover:bg-red-500/30 transition-all duration-300">
                  <LogOut className="w-4 h-4 group-hover:scale-110 transition-transform duration-300" />
                </div>
                <span className="font-semibold">Sign Out</span>
              </div>
              <ChevronRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-all duration-300" />
            </button>
          </div>
        </motion.div>
      </>
    )}
  </AnimatePresence>
);

export default function Sidebar({ currentPath }) {
  const navigate = useNavigate();
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  
  const [user] = useState(() => {
    const savedUser = localStorage.getItem('user');
    return savedUser ? JSON.parse(savedUser) : { 
      name: 'User', 
      role: 'ADMIN', 
      email: 'user@example.com' 
    };
  });

  const navigationItems = getNavigationItems(user.role);

  const handleSignOut = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <>
      {/* Mobile Menu Button */}
      <button 
        className="lg:hidden fixed top-4 left-4 z-50 p-2 bg-white rounded-lg shadow-lg text-gray-600 hover:bg-gray-100 transition-colors"
        onClick={() => setMobileSidebarOpen(true)}
      >
        <Menu className="w-6 h-6" />
      </button>

      {/* Desktop Sidebar */}
      <div className="hidden lg:flex flex-col w-80 bg-gradient-to-br from-slate-950 via-slate-900 to-indigo-950 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 text-white h-screen fixed top-0 left-0 p-8 border-r border-slate-700/30 dark:border-gray-700 overflow-y-auto shadow-2xl backdrop-blur-xl z-40 before:absolute before:inset-0 before:bg-gradient-to-br before:from-blue-500/5 before:to-purple-500/5 before:pointer-events-none">
        <div className="flex items-center mb-10 relative">
          <div className="bg-gradient-to-br from-blue-500 via-indigo-500 to-purple-600 p-4 rounded-3xl mr-5 shadow-2xl ring-2 ring-blue-400/20 hover:ring-blue-400/40 transition-all duration-300">
            <Crown className="w-8 h-8 drop-shadow-lg" />
          </div>
          <div>
            <h1 className="text-2xl font-black tracking-tight leading-tight">
              Enterprise<span className="text-transparent bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-400 bg-clip-text">CRM</span>
            </h1>
            <div className="flex items-center mt-1">
              <Zap className="w-3 h-3 text-yellow-400 mr-1" />
              <span className="text-xs text-slate-400 font-medium">Pro Edition</span>
            </div>
          </div>
        </div>
        


        <nav className="flex-1 space-y-2">
          <div className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4 px-2">Navigation</div>
          {navigationItems.map((item, index) => (
            <button
              key={item.id}
              onClick={() => navigate(item.path)}
              className={`flex items-center justify-between px-6 py-4 rounded-2xl w-full transition-all duration-500 group relative overflow-hidden ${
                currentPath === item.path 
                  ? "bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-600 text-white shadow-2xl shadow-blue-500/25 border border-blue-400/50 scale-105" 
                  : "text-slate-300 hover:bg-gradient-to-r hover:from-slate-700/90 hover:to-slate-600/70 hover:text-white hover:shadow-xl hover:scale-105 hover:border-slate-500/50 border border-transparent"
              }`}
              style={{ animationDelay: `${index * 50}ms` }}
            >
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500/20 to-purple-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="flex items-center relative z-10">
                <div className={`p-2 rounded-xl mr-4 transition-all duration-300 ${
                  currentPath === item.path 
                    ? "bg-white/20 shadow-lg" 
                    : "bg-slate-700/50 group-hover:bg-slate-600/70"
                }`}>
                  <item.Icon className="w-5 h-5 group-hover:scale-110 transition-transform duration-300" />
                </div>
                <span className="font-semibold">{item.name}</span>
              </div>
              <ChevronRight className={`w-4 h-4 transition-all duration-300 ${
                currentPath === item.path 
                  ? "opacity-100 translate-x-0" 
                  : "opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0"
              }`} />
            </button>
          ))}
        </nav>
        
        <div className="mt-auto space-y-3 pt-6 border-t border-slate-700/50">
          <div className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4 px-2">Account</div>
          <button 
            onClick={() => navigate('/settings')}
            className="flex items-center justify-between px-6 py-4 w-full text-slate-300 hover:bg-gradient-to-r hover:from-slate-700/90 hover:to-slate-600/70 rounded-2xl transition-all duration-500 hover:text-white hover:shadow-xl hover:scale-105 group border border-transparent hover:border-slate-500/50 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-slate-500/10 to-slate-400/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            <div className="flex items-center relative z-10">
              <div className="p-2 rounded-xl mr-4 bg-slate-700/50 group-hover:bg-slate-600/70 transition-all duration-300">
                <Settings className="w-5 h-5 group-hover:scale-110 transition-transform duration-300" />
              </div>
              <span className="font-semibold">Settings</span>
            </div>
            <ChevronRight className="w-4 h-4 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300" />
          </button>
          {/* <button 
            onClick={() => navigate('/')}
            className="flex items-center justify-between px-6 py-4 w-full text-slate-300 hover:bg-gradient-to-r hover:from-slate-700/90 hover:to-slate-600/70 rounded-2xl transition-all duration-500 hover:text-white hover:shadow-xl hover:scale-105 group border border-transparent hover:border-slate-500/50 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-slate-500/10 to-slate-400/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            <div className="flex items-center relative z-10">
              <div className="p-2 rounded-xl mr-4 bg-slate-700/50 group-hover:bg-slate-600/70 transition-all duration-300">
                <Home className="w-5 h-5 group-hover:scale-110 transition-transform duration-300" />
              </div>
              
            </div>
            <ChevronRight className="w-4 h-4 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300" />
          </button> */}
          <button 
            onClick={handleSignOut}
            className="flex items-center justify-between px-6 py-4 w-full text-red-400 hover:bg-gradient-to-r hover:from-red-600/30 hover:to-red-500/20 rounded-2xl transition-all duration-500 hover:text-red-300 hover:shadow-xl hover:scale-105 group border border-transparent hover:border-red-500/30 relative overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-red-500/10 to-red-400/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            <div className="flex items-center relative z-10">
              <div className="p-2 rounded-xl mr-4 bg-red-500/20 group-hover:bg-red-500/30 transition-all duration-300">
                <LogOut className="w-5 h-5 group-hover:scale-110 transition-transform duration-300" />
              </div>
              <span className="font-semibold">Sign Out</span>
            </div>
            <ChevronRight className="w-4 h-4 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300" />
          </button>
        </div>
      </div>

      {/* Mobile Sidebar */}
      <MobileSidebar 
        isOpen={mobileSidebarOpen}
        onClose={() => setMobileSidebarOpen(false)}
        navigate={navigate}
        currentPath={currentPath}
        user={user}
        navigationItems={navigationItems}
      />
    </>
  );
}