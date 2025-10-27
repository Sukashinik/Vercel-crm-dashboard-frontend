import React, { useEffect, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import API from "../services/api";
import { motion, AnimatePresence } from "framer-motion";
import Sidebar from "../components/Sidebar";
import UserProfileHeader from "../components/UserProfileHeader";
import Customers from "./Customer";
import Interactions from "./Interactions";
import Analytics from "./Analytics";
import {
  Users,
  Activity,
  TrendingUp,
  DollarSign,
  Target,
  CheckCircle,
  Star,
  BarChart,

  Crown,
  PlusCircle,
  Download,
  Filter,
  Calendar,
  Mail,
  Phone,
  Send,
  Twitter,
  Facebook,
  Linkedin,
  Zap,
  Rocket,
  Shield,
  Globe,
  ArrowRight,
  Sparkles,
  TargetIcon,
  BarChart3,
  PieChart,
} from "lucide-react";

// Mock Data
const mockKpis = {
  totalCustomers: 2458,
  totalSales: 985000,
  activeUsers: 412,
  closedDeals: 185,
  conversionRate: 23.5,
  customerSatisfaction: 94.2,
  revenueGrowth: 18.7,
  avgDealSize: 45200,
};

const quickStats = [
  { label: "Today's Calls", value: "3", trend: "+2", color: "from-blue-500 to-cyan-500" },
  { label: "Pending Emails", value: "7", trend: "-1", color: "from-purple-500 to-pink-500" },
  { label: "Meetings", value: "2", trend: "+1", color: "from-orange-500 to-red-500" },
  { label: "Tasks Due", value: "5", trend: "0", color: "from-green-500 to-emerald-500" },
];

const features = [
  {
    icon: Zap,
    title: "Lightning Fast",
    description: "Process customer data in real-time with our optimized platform",
    color: "from-yellow-500 to-orange-500"
  },
  {
    icon: Shield,
    title: "Secure & Reliable",
    description: "Enterprise-grade security with 99.9% uptime guarantee",
    color: "from-blue-500 to-indigo-500"
  },
  {
    icon: Globe,
    title: "Global Reach",
    description: "Manage customers across different time zones and regions",
    color: "from-green-500 to-teal-500"
  },
  {
    icon: Rocket,
    title: "Scale Effortlessly",
    description: "Grow your business without worrying about technical limits",
    color: "from-purple-500 to-pink-500"
  }
];

// Helper Functions
const formatCurrency = (value) => {
  const numericValue = Number(value);
  if (!isNaN(numericValue) && numericValue !== null && numericValue !== undefined) {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      maximumFractionDigits: 0,
    }).format(numericValue);
  }
  return "$0";
};

const formatNumber = (value) => {
  const numericValue = Number(value);
  if (!isNaN(numericValue) && numericValue !== null && numericValue !== undefined) {
    return new Intl.NumberFormat().format(numericValue);
  }
  return "0";
};

const formatPercentage = (value) => {
  const numericValue = Number(value);
  if (!isNaN(numericValue) && numericValue !== null && numericValue !== undefined) {
    return `${numericValue.toFixed(1)}%`;
  }
  return "0%";
};

// Components
const KPICard = ({ title, value, icon: Icon, color, isCurrency = false, trend, subtitle, loading }) => (
  <motion.div
    className="bg-white/80 backdrop-blur-lg p-4 sm:p-6 lg:p-8 rounded-xl sm:rounded-2xl lg:rounded-3xl shadow-2xl border border-white/20 hover:border-blue-200/50 transition-all duration-500 cursor-pointer group relative overflow-hidden"
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    whileHover={{ y: -8, scale: 1.02 }}
  >
    <div className="absolute inset-0 bg-gradient-to-br from-white/50 to-gray-50/30 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
    <div className="absolute -inset-1 bg-gradient-to-r from-blue-500/10 to-purple-600/10 rounded-xl sm:rounded-2xl lg:rounded-3xl opacity-0 group-hover:opacity-100 blur-xl transition-all duration-700"></div>
    
    <div className="relative z-10">
      <div className="flex justify-between items-start mb-3 sm:mb-4 lg:mb-6">
        <div className="flex-1">
          <p className="text-xs sm:text-sm font-semibold text-gray-500 mb-2 sm:mb-3 uppercase tracking-wider">{title}</p>
          {loading ? (
            <div className="h-6 sm:h-8 lg:h-10 bg-gradient-to-r from-gray-200 to-gray-300 rounded-lg sm:rounded-xl animate-pulse w-3/4 mb-1 sm:mb-2"></div>
          ) : (
            <p className={`text-xl sm:text-2xl lg:text-4xl font-bold ${color} mb-1 sm:mb-2 lg:mb-3 tracking-tight`}>
              {isCurrency ? formatCurrency(value) : formatNumber(value)}
            </p>
          )}
          {subtitle && <p className="text-xs sm:text-sm text-gray-400 font-medium">{subtitle}</p>}
        </div>
        <div className={`p-2 sm:p-3 lg:p-4 rounded-lg sm:rounded-xl lg:rounded-2xl ${color.replace('text-', 'bg-').replace('-600', '-50')} group-hover:scale-110 transition-all duration-500 shadow-lg`}>
          <Icon className={`w-4 h-4 sm:w-5 sm:h-5 lg:w-7 lg:h-7 ${color} group-hover:rotate-12 transition-transform duration-300`} />
        </div>
      </div>
      
      {trend && (
        <div className={`flex items-center text-xs sm:text-sm font-semibold px-2 sm:px-3 lg:px-4 py-1.5 sm:py-2 lg:py-2.5 rounded-full backdrop-blur-sm ${
          trend.value > 0 ? 'text-emerald-700 bg-emerald-100/80' : trend.value < 0 ? 'text-red-700 bg-red-100/80' : 'text-gray-700 bg-gray-100/80'
        }`}>
          <TrendingUp className={`w-3 h-3 sm:w-4 sm:h-4 mr-1 sm:mr-2 ${trend.value > 0 ? '' : trend.value < 0 ? 'rotate-180' : 'opacity-0'}`} />
          <span>{trend.value > 0 ? '+' : ''}{trend.value}% {trend.period}</span>
        </div>
      )}
    </div>
  </motion.div>
);

const QuickStatCard = ({ label, value, trend, color }) => (
  <motion.div 
    className={`bg-gradient-to-r ${color} p-3 sm:p-4 lg:p-6 rounded-xl sm:rounded-2xl backdrop-blur-md border border-white/20 hover:border-white/40 transition-all duration-400 cursor-pointer shadow-lg text-white`}
    whileHover={{ scale: 1.05, y: -2 }}
    whileTap={{ scale: 0.98 }}
  >
    <p className="text-xs sm:text-sm font-semibold opacity-90 mb-2 sm:mb-3 tracking-wide">{label}</p>
    <div className="flex items-center justify-between">
      <p className="text-lg sm:text-2xl lg:text-3xl font-bold tracking-tight">{value}</p>
      <div className={`text-xs sm:text-sm px-2 sm:px-3 py-1 sm:py-1.5 rounded-full font-semibold backdrop-blur-sm ${
        trend.startsWith('+') ? 'bg-white/30 text-white border border-white/30' : 
        trend.startsWith('-') ? 'bg-white/20 text-white border border-white/20' : 
        'bg-white/25 text-white border border-white/25'
      }`}>
        {trend}
      </div>
    </div>
  </motion.div>
);

const FeatureCard = ({ icon: Icon, title, description, color }) => (
  <motion.div
    className="bg-white/80 backdrop-blur-lg p-4 sm:p-5 lg:p-7 rounded-xl sm:rounded-2xl shadow-xl border border-white/20 hover:border-blue-200/50 transition-all duration-500 cursor-pointer group"
    whileHover={{ y: -5, scale: 1.02 }}
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
  >
    <div className={`inline-flex p-3 sm:p-4 rounded-xl sm:rounded-2xl bg-gradient-to-r ${color} mb-3 sm:mb-4 lg:mb-5 group-hover:scale-110 transition-transform duration-300`}>
      <Icon className="w-5 h-5 sm:w-6 sm:h-6 lg:w-7 lg:h-7 text-white" />
    </div>
    <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-2 sm:mb-3">{title}</h3>
    <p className="text-sm sm:text-base text-gray-600 leading-relaxed">{description}</p>
  </motion.div>
);

const SkeletonCard = () => (
  <div className="animate-pulse bg-gradient-to-br from-gray-50 to-gray-100 p-4 sm:p-6 lg:p-8 rounded-xl sm:rounded-2xl lg:rounded-3xl border border-gray-200/50 shadow-lg">
    <div className="flex justify-between items-start mb-3 sm:mb-4 lg:mb-6">
      <div className="flex-1">
        <div className="h-3 sm:h-4 bg-gradient-to-r from-gray-300 to-gray-400 rounded-lg w-3/4 mb-2 sm:mb-3 lg:mb-4"></div>
        <div className="h-6 sm:h-8 lg:h-10 bg-gradient-to-r from-gray-300 to-gray-400 rounded-lg sm:rounded-xl w-1/2 mb-1 sm:mb-2 lg:mb-3"></div>
        <div className="h-2 sm:h-3 bg-gradient-to-r from-gray-300 to-gray-400 rounded-lg w-1/4"></div>
      </div>
      <div className="w-8 h-8 sm:w-10 sm:h-10 lg:w-14 lg:h-14 bg-gradient-to-r from-gray-300 to-gray-400 rounded-lg sm:rounded-xl lg:rounded-2xl"></div>
    </div>
    <div className="h-3 sm:h-4 bg-gradient-to-r from-gray-300 to-gray-400 rounded-full w-1/3"></div>
  </div>
);

// Main Component
export default function CrmDashboard() {
  const navigate = useNavigate();
  const location = useLocation();
  const [kpis, setKpis] = useState(null);
  const [loading, setLoading] = useState({ kpis: true });
  const [scrollProgress, setScrollProgress] = useState(0);
  const [showFilterModal, setShowFilterModal] = useState(false);
  const [showDateModal, setShowDateModal] = useState(false);

  const currentYear = new Date().getFullYear();

  // Get user data from localStorage or set default
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem('user');
    return savedUser ? JSON.parse(savedUser) : { 
      name: 'Alex Johnson', 
      role: 'SALES_REP', 
      email: 'alex.johnson@company.com' 
    };
  });

  // Role-specific content
  const getRoleSpecificContent = () => {
    switch (user.role) {
      case 'SALES_REP':
        return {
          title: 'Sales Dashboard',
          subtitle: 'Track your leads, deals, and customer interactions',
          primaryAction: 'Log Interaction',
          secondaryAction: 'Add Lead',
          stats: 'You have 12 new leads and 3 important meetings scheduled for today.'
        };
      case 'ANALYST':
        return {
          title: 'Analytics Dashboard', 
          subtitle: 'Monitor performance metrics and generate insights',
          primaryAction: 'View Reports',
          secondaryAction: 'Export Data',
          stats: 'Latest reports show 18.7% revenue growth and 94.2% customer satisfaction.'
        };
      default:
        return {
          title: 'CRM Dashboard',
          subtitle: 'Manage your customer relationships effectively', 
          primaryAction: 'Log Interaction',
          secondaryAction: 'Add Customer',
          stats: 'You have 12 new leads and 3 important meetings scheduled for today.'
        };
    }
  };

  const roleContent = getRoleSpecificContent();

  const trendData = {
    totalCustomers: { value: 12, period: "this month" },
    totalSales: { value: 8.7, period: "this quarter" },
    activeUsers: { value: -3.2, period: "this week" },
    closedDeals: { value: 15.3, period: "this month" },
    conversionRate: { value: 5.2, period: "this quarter" },
    customerSatisfaction: { value: 2.1, period: "this month" },
    revenueGrowth: { value: 18.7, period: "this year" },
    avgDealSize: { value: 8.5, period: "this quarter" },
  };

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.body.scrollHeight - window.innerHeight;
      setScrollProgress(docHeight > 0 ? (scrollTop / docHeight) * 100 : 0);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const token = localStorage.getItem("token");

    // Fetch KPIs data
    API.get("/analytics/kpis", {
      headers: { Authorization: `Bearer ${token}` }
    })
      .then((res) => setKpis(res.data))
      .catch((err) => {
        console.warn("KPIs fetch failed, using mock data.", err);
        setKpis(mockKpis);
      })
      .finally(() => setLoading((prev) => ({ ...prev, kpis: false })));
  }, []);



  return (
    <div className="min-h-screen flex bg-gradient-to-br from-slate-50 via-blue-50/20 to-indigo-50/10 font-sans relative overflow-x-hidden">
      <Sidebar currentPath={location.pathname} />
      <div className="flex-1 lg:ml-80">
        <UserProfileHeader />
        
        {/* Scroll Progress */}
        <div className="fixed top-0 left-0 lg:left-80 w-full lg:w-[calc(100%-20rem)] h-1 z-50 bg-gray-200/50 backdrop-blur-sm">
          <motion.div 
            className="h-1 bg-gradient-to-r from-blue-500 via-purple-500 to-indigo-600 transition-all duration-150" 
            style={{ width: `${scrollProgress}%` }}
            initial={{ width: 0 }}
            animate={{ width: `${scrollProgress}%` }}
          />
        </div>

        <main className="p-3 sm:p-4 lg:p-6">
          {/* Filter Modal */}
          {showFilterModal && (
            <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-3 sm:p-4">
              <motion.div 
                className="bg-white rounded-xl p-4 sm:p-6 max-w-md w-full mx-3 sm:mx-0"
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
              >
              <h3 className="text-lg font-bold mb-4">Filter Options</h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Time Period</label>
                  <select className="w-full p-3 border border-gray-300 rounded-lg">
                    <option>Last 7 days</option>
                    <option>Last 30 days</option>
                    <option>Last 3 months</option>
                    <option>Last year</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Metrics</label>
                  <div className="space-y-2">
                    <label className="flex items-center">
                      <input type="checkbox" className="mr-2" defaultChecked />
                      Revenue Metrics
                    </label>
                    <label className="flex items-center">
                      <input type="checkbox" className="mr-2" defaultChecked />
                      Customer Metrics
                    </label>
                    <label className="flex items-center">
                      <input type="checkbox" className="mr-2" defaultChecked />
                      Performance Metrics
                    </label>
                  </div>
                </div>
              </div>
              <div className="flex justify-end gap-3 mt-6">
                <button
                  onClick={() => setShowFilterModal(false)}
                  className="px-4 py-2 text-gray-600 hover:text-gray-800 font-medium"
                >
                  Cancel
                </button>
                <button
                  onClick={() => {
                    setShowFilterModal(false);
                    // Apply filters logic here
                  }}
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium"
                >
                  Apply Filters
                </button>
              </div>
            </motion.div>
          </div>
        )}

          {/* Date Range Modal */}
          {showDateModal && (
            <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-3 sm:p-4">
              <motion.div 
                className="bg-white rounded-xl p-4 sm:p-6 max-w-md w-full mx-3 sm:mx-0"
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
              >
              <h3 className="text-lg font-bold mb-4">Select Date Range</h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Start Date</label>
                  <input 
                    type="date" 
                    className="w-full p-3 border border-gray-300 rounded-lg"
                    defaultValue={new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">End Date</label>
                  <input 
                    type="date" 
                    className="w-full p-3 border border-gray-300 rounded-lg"
                    defaultValue={new Date().toISOString().split('T')[0]}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Quick Select</label>
                  <div className="grid grid-cols-2 gap-2">
                    <button className="p-2 text-sm border border-gray-300 rounded-lg hover:bg-gray-50">Last 7 days</button>
                    <button className="p-2 text-sm border border-gray-300 rounded-lg hover:bg-gray-50">Last 30 days</button>
                    <button className="p-2 text-sm border border-gray-300 rounded-lg hover:bg-gray-50">Last 3 months</button>
                    <button className="p-2 text-sm border border-gray-300 rounded-lg hover:bg-gray-50">This year</button>
                  </div>
                </div>
              </div>
              <div className="flex justify-end gap-3 mt-6">
                <button
                  onClick={() => setShowDateModal(false)}
                  className="px-4 py-2 text-gray-600 hover:text-gray-800 font-medium"
                >
                  Cancel
                </button>
                <button
                  onClick={() => {
                    setShowDateModal(false);
                    // Apply date range logic here
                  }}
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium"
                >
                  Apply Range
                </button>
              </div>
            </motion.div>
          </div>
        )}

          {/* Hero Section */}
          <motion.section 
            className="bg-gradient-to-br from-blue-600 via-indigo-700 to-purple-800 text-white p-4 sm:p-6 lg:p-8 xl:p-12 rounded-xl sm:rounded-2xl lg:rounded-3xl shadow-2xl relative overflow-hidden mb-6 sm:mb-8 lg:mb-12"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="absolute top-0 right-0 w-48 h-48 sm:w-80 sm:h-80 lg:w-96 lg:h-96 bg-white/10 rounded-full -mr-20 sm:-mr-32 lg:-mr-40 -mt-20 sm:-mt-32 lg:-mt-40"></div>
            <div className="absolute bottom-0 left-0 w-40 h-40 sm:w-64 sm:h-64 lg:w-80 lg:h-80 bg-white/5 rounded-full -ml-16 sm:-ml-28 lg:-ml-40 -mb-16 sm:-mb-28 lg:-mb-40"></div>
            <div className="absolute top-1/2 left-1/2 w-48 h-48 sm:w-80 sm:h-80 lg:w-96 lg:h-96 bg-gradient-to-r from-blue-400/10 to-purple-400/10 rounded-full -translate-x-1/2 -translate-y-1/2"></div>
          
            <div className="relative z-10">
              <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center mb-6 sm:mb-8 lg:mb-12">
                <div className="flex-1">
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="flex items-center mb-3 sm:mb-4 lg:mb-6"
                  >
                    <Sparkles className="w-5 h-5 sm:w-6 sm:h-6 lg:w-8 lg:h-8 text-yellow-300 mr-2 sm:mr-3" />
                    <span className="text-yellow-300 font-semibold text-sm sm:text-base lg:text-lg">Welcome to EnterpriseCRM</span>
                  </motion.div>
                  <motion.h1 
                    className="text-2xl sm:text-3xl lg:text-5xl xl:text-7xl font-bold mb-3 sm:mb-4 lg:mb-6 tracking-tight leading-tight"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                  >
                    Welcome back, <br className="hidden sm:block" />
                    <span className="text-transparent bg-gradient-to-r from-yellow-300 to-orange-300 bg-clip-text">
                      {user.name}!
                    </span>
                  </motion.h1>
                  <motion.p 
                    className="text-sm sm:text-base lg:text-xl xl:text-2xl font-light opacity-95 mb-6 lg:mb-0 max-w-3xl leading-relaxed"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                  >
                    {roleContent.stats}
                  </motion.p>
                </div>
                <motion.div 
                  className="flex flex-col sm:flex-row gap-3 sm:gap-4 mt-6 lg:mt-0 w-full sm:w-auto"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.5 }}
                >
                  <button
                    onClick={() => navigate(user.role === 'ANALYST' ? "/analytics" : "/interactions/new")}
                    className="bg-white text-blue-600 px-4 sm:px-6 lg:px-8 py-3 sm:py-4 rounded-xl sm:rounded-2xl font-bold hover:bg-gray-50 transition-all shadow-2xl flex items-center justify-center group hover:scale-105 text-sm sm:text-base lg:text-lg w-full sm:w-auto"
                  >
                    <PlusCircle className="w-4 h-4 sm:w-5 sm:h-5 lg:w-6 lg:h-6 mr-2 sm:mr-3 group-hover:scale-125 transition-transform" /> 
                    {roleContent.primaryAction}
                  </button>
                  <button
                    onClick={() => navigate(user.role === 'ANALYST' ? "/analytics" : "/customers/new")}
                    className="bg-gradient-to-r from-blue-700 to-indigo-700 text-white px-4 sm:px-6 lg:px-8 py-3 sm:py-4 rounded-xl sm:rounded-2xl font-bold hover:from-blue-800 hover:to-indigo-800 transition-all shadow-2xl flex items-center justify-center group border border-blue-500/30 hover:scale-105 text-sm sm:text-base lg:text-lg w-full sm:w-auto"
                  >
                    <Users className="w-4 h-4 sm:w-5 sm:h-5 lg:w-6 lg:h-6 mr-2 sm:mr-3 group-hover:scale-125 transition-transform" /> 
                    {roleContent.secondaryAction}
                  </button>
                </motion.div>
              </div>
            
              <motion.div 
                className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 lg:gap-6"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
              >
                {quickStats.map((stat, index) => (
                  <QuickStatCard
                    key={index}
                    label={stat.label}
                    value={stat.value}
                    trend={stat.trend}
                    color={stat.color}
                  />
                ))}
              </motion.div>
            </div>
          </motion.section>

          {/* Performance Overview */}
          <section className="mb-12 sm:mb-16 lg:mb-20">
            <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center mb-6 sm:mb-8 lg:mb-12">
              <div>
                <h2 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold text-gray-900 mb-2 sm:mb-3 lg:mb-4 tracking-tight">
                  Performance <span className="text-transparent bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text">Overview</span>
                </h2>
                <p className="text-sm sm:text-base lg:text-xl text-gray-600 font-medium max-w-2xl">
                  Real-time insights and key metrics driving your business growth
                </p>
              </div>
              <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-3 mt-4 sm:mt-6 lg:mt-0 w-full sm:w-auto">
                <button 
                  onClick={() => setShowFilterModal(true)}
                  className="px-3 sm:px-4 lg:px-5 py-2 sm:py-3 bg-white/80 backdrop-blur-sm border border-gray-200/50 rounded-lg sm:rounded-xl text-gray-700 hover:bg-white hover:border-gray-300 flex items-center justify-center transition-all shadow-lg hover:shadow-xl font-medium hover:scale-105 text-sm sm:text-base w-full sm:w-auto"
                >
                  <Filter className="w-3 h-3 sm:w-4 sm:h-4 mr-2" /> Filter
                </button>
                <button 
                  onClick={() => setShowDateModal(true)}
                  className="px-3 sm:px-4 lg:px-5 py-2 sm:py-3 bg-white/80 backdrop-blur-sm border border-gray-200/50 rounded-lg sm:rounded-xl text-gray-700 hover:bg-white hover:border-gray-300 flex items-center justify-center transition-all shadow-lg hover:shadow-xl font-medium hover:scale-105 text-sm sm:text-base w-full sm:w-auto"
                >
                  <Calendar className="w-3 h-3 sm:w-4 sm:h-4 mr-2" /> Range
                </button>
                <button 
                  onClick={() => {
                    const reportData = {
                      date: new Date().toISOString(),
                      metrics: kpis || mockKpis,
                      user: user.name
                    };
                    const blob = new Blob([JSON.stringify(reportData, null, 2)], { type: 'application/json' });
                    const url = URL.createObjectURL(blob);
                    const a = document.createElement('a');
                    a.href = url;
                    a.download = `performance-report-${new Date().toISOString().split('T')[0]}.json`;
                    document.body.appendChild(a);
                    a.click();
                    document.body.removeChild(a);
                    URL.revokeObjectURL(url);
                  }}
                  className="px-3 sm:px-4 lg:px-5 py-2 sm:py-3 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-lg sm:rounded-xl hover:from-blue-600 hover:to-purple-700 flex items-center justify-center transition-all shadow-xl hover:shadow-2xl font-medium hover:scale-105 text-sm sm:text-base w-full sm:w-auto"
                >
                  <Download className="w-3 h-3 sm:w-4 sm:h-4 mr-2" /> Export
                </button>
              </div>
            </div>
          
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3 sm:gap-4 lg:gap-6">
              {loading.kpis ? (
                Array(4).fill(0).map((_, i) => <SkeletonCard key={i} />)
              ) : (
                <>
                  <KPICard 
                    title="Total Revenue" 
                    value={kpis?.totalSales || 0} 
                    icon={DollarSign} 
                    color="text-emerald-600" 
                    isCurrency 
                    trend={trendData.totalSales}
                    subtitle="Year to date"
                  />
                  <KPICard 
                    title="Total Customers" 
                    value={kpis?.totalCustomers || 0} 
                    icon={Users} 
                    color="text-blue-600" 
                    trend={trendData.totalCustomers}
                    subtitle="Active accounts"
                  />
                  <KPICard 
                    title="Conversion Rate" 
                    value={formatPercentage(kpis?.conversionRate || 0)} 
                    icon={TrendingUp} 
                    color="text-purple-600" 
                    trend={trendData.conversionRate}
                    subtitle="Lead to customer"
                  />
                  <KPICard 
                    title="Satisfaction" 
                    value={formatPercentage(kpis?.customerSatisfaction || 0)} 
                    icon={Star} 
                    color="text-amber-600" 
                    trend={trendData.customerSatisfaction}
                    subtitle="Customer score"
                  />
                </>
              )}
            </div>
          </section>

          {/* Features Section */}
          <section className="mb-12 sm:mb-16 lg:mb-20">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.0 }}
              className="text-center mb-8 sm:mb-12 lg:mb-16"
            >
              <h2 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold text-gray-900 mb-3 sm:mb-4 lg:mb-6">
                Why Choose <span className="text-transparent bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text">EnterpriseCRM</span>?
              </h2>
              <p className="text-sm sm:text-base lg:text-xl text-gray-600 max-w-3xl mx-auto px-4">
                Our platform is designed to help you build stronger customer relationships and drive business growth with cutting-edge features.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.1 }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8"
            >
              {features.map((feature, index) => (
                <FeatureCard
                  key={index}
                  icon={feature.icon}
                  title={feature.title}
                  description={feature.description}
                  color={feature.color}
                />
              ))}
            </motion.div>
          </section>

          {/* Customer Directory Section */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2 }}
            className="mb-8 sm:mb-12 lg:mb-16"
          >
            <div className="bg-white/80 backdrop-blur-lg rounded-xl sm:rounded-2xl lg:rounded-3xl shadow-2xl border border-white/20 overflow-hidden">
              <div className="p-4 sm:p-6 lg:p-8 border-b border-gray-200/50 flex flex-col sm:flex-row justify-between items-start sm:items-center bg-gradient-to-r from-gray-50 to-white/50 gap-4">
                <div>
                  <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900">Customer Directory</h2>
                  <p className="text-gray-600 mt-1 sm:mt-2 text-sm sm:text-base lg:text-lg">Manage your customer relationships and interactions efficiently</p>
                </div>
                <motion.button
                  onClick={() => navigate("/customers")}
                  className="flex items-center px-4 sm:px-5 lg:px-6 py-2.5 sm:py-3 lg:py-3.5 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-xl sm:rounded-2xl hover:from-blue-600 hover:to-purple-700 transition-all shadow-lg hover:shadow-xl font-semibold hover:scale-105 text-sm sm:text-base w-full sm:w-auto justify-center"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Users className="w-4 h-4 sm:w-5 sm:h-5 mr-2 sm:mr-3" />
                  View All Customers
                  <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 ml-1 sm:ml-2" />
                </motion.button>
              </div>
              <div className="p-4 sm:p-6 lg:p-8">
                <Customers />
              </div>
            </div>
          </motion.section>

          {/* Recent Activity Log Section */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.3 }}
            className="mb-8 sm:mb-12 lg:mb-16"
          >
            <div className="bg-white/80 backdrop-blur-lg rounded-xl sm:rounded-2xl lg:rounded-3xl shadow-2xl border border-white/20 overflow-hidden">
              <div className="p-4 sm:p-6 lg:p-8 border-b border-gray-200/50 bg-gradient-to-r from-gray-50 to-white/50">
                <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900">Recent Activity Log</h2>
                <p className="text-gray-600 mt-1 sm:mt-2 text-sm sm:text-base lg:text-lg">Track all customer interactions and engagements in real-time</p>
              </div>
              <div className="p-4 sm:p-6 lg:p-8">
                <Interactions onAddInteraction={() => {}} />
              </div>
            </div>
          </motion.section>
        </main>

        {/* Footer */}
        <footer className="bg-gradient-to-br from-gray-900 to-black text-gray-300 mt-12 sm:mt-16 lg:mt-20">
          <div className="max-w-7xl mx-auto px-3 sm:px-4 lg:px-6 py-8 sm:py-12 lg:py-16">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-10">
              {/* Brand / About */}
              <div className="sm:col-span-2 lg:col-span-4">
                <div className="flex flex-col sm:flex-row sm:items-center mb-4 sm:mb-6">
                  <div className="bg-gradient-to-r from-blue-500 to-purple-600 p-2 sm:p-3 rounded-lg sm:rounded-xl shadow-xl mr-0 sm:mr-4 mb-3 sm:mb-0 w-fit">
                    <Crown className="w-5 h-5 sm:w-6 sm:h-6 lg:w-7 lg:h-7 text-white" />
                  </div>
                  <div>
                    <p className="text-lg sm:text-xl lg:text-2xl font-bold text-white">Enterprise<span className="text-blue-400">CRM</span></p>
                    <p className="text-gray-400 max-w-xs mt-1 sm:mt-2 leading-relaxed text-sm sm:text-base">
                      Powerful CRM tools to help your sales team close more deals and build lasting customer relationships.
                    </p>
                  </div>
                </div>

                <div className="flex items-center space-x-3 sm:space-x-4 mt-4 sm:mt-6">
                  <a href="#" className="p-2 sm:p-3 rounded-lg sm:rounded-xl bg-gray-800 hover:bg-gray-700 transition-colors shadow-lg hover:scale-110">
                    <Twitter className="w-4 h-4 sm:w-5 sm:h-5 text-gray-200" />
                  </a>
                  <a href="#" className="p-2 sm:p-3 rounded-lg sm:rounded-xl bg-gray-800 hover:bg-gray-700 transition-colors shadow-lg hover:scale-110">
                    <Facebook className="w-4 h-4 sm:w-5 sm:h-5 text-gray-200" />
                  </a>
                  <a href="#" className="p-2 sm:p-3 rounded-lg sm:rounded-xl bg-gray-800 hover:bg-gray-700 transition-colors shadow-lg hover:scale-110">
                    <Linkedin className="w-4 h-4 sm:w-5 sm:h-5 text-gray-200" />
                  </a>
                </div>
              </div>

              {/* Quick Links */}
              <div className="lg:col-span-2">
                <h3 className="text-base sm:text-lg font-semibold text-white mb-3 sm:mb-5">Quick links</h3>
                <ul className="space-y-2 sm:space-y-3">
                  <li><a href="/dashboard" className="hover:text-white transition-colors text-sm sm:text-base lg:text-lg">Dashboard</a></li>
                  <li><a href="/customers" className="hover:text-white transition-colors text-sm sm:text-base lg:text-lg">Customers</a></li>
                  <li><a href="/analytics" className="hover:text-white transition-colors text-sm sm:text-base lg:text-lg">Analytics</a></li>
                  <li><a href="/reports" className="hover:text-white transition-colors text-sm sm:text-base lg:text-lg">Reports</a></li>
                </ul>
              </div>

              {/* Resources */}
              <div className="lg:col-span-2">
                <h3 className="text-base sm:text-lg font-semibold text-white mb-3 sm:mb-5">Resources</h3>
                <ul className="space-y-2 sm:space-y-3">
                  <li><a href="/privacy" className="hover:text-white transition-colors text-sm sm:text-base lg:text-lg">Privacy Policy</a></li>
                  <li><a href="/terms" className="hover:text-white transition-colors text-sm sm:text-base lg:text-lg">Terms of Service</a></li>
                  <li><a href="/support" className="hover:text-white transition-colors text-sm sm:text-base lg:text-lg">Support Center</a></li>
                  <li><a href="/docs" className="hover:text-white transition-colors text-sm sm:text-base lg:text-lg">Documentation</a></li>
                </ul>
              </div>

              {/* Contact & Newsletter */}
              <div className="sm:col-span-2 lg:col-span-4">
                <h3 className="text-base sm:text-lg font-semibold text-white mb-3 sm:mb-5">Stay Updated</h3>
                <p className="text-gray-400 mb-4 sm:mb-6 leading-relaxed text-sm sm:text-base">
                  Get the latest product updates, sales tips, and industry insights delivered to your inbox.
                </p>

                <div className="flex items-center space-x-3 sm:space-x-4 mb-4 sm:mb-6">
                  <div className="flex items-center text-gray-400">
                    <Mail className="w-4 h-4 sm:w-5 sm:h-5 mr-2 sm:mr-3 text-blue-400" />
                    <span className="text-sm sm:text-base lg:text-lg">support@enterprisecrm.com</span>
                  </div>
                </div>

                <form className="flex flex-col gap-3 sm:gap-4" onSubmit={(e)=>{e.preventDefault();}}>
                  <input 
                    aria-label="Email for newsletter" 
                    type="email" 
                    placeholder="Enter your email" 
                    className="w-full px-3 sm:px-4 lg:px-5 py-3 sm:py-4 rounded-lg sm:rounded-xl bg-gray-800 border border-gray-700 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm sm:text-base lg:text-lg" 
                  />
                  <button 
                    type="submit" 
                    className="inline-flex items-center justify-center px-4 sm:px-5 lg:px-6 py-3 sm:py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-lg sm:rounded-xl shadow-lg hover:shadow-xl transition-all font-semibold text-sm sm:text-base lg:text-lg"
                  >
                    <Send className="w-4 h-4 sm:w-5 sm:h-5 mr-2 sm:mr-3" /> Subscribe
                  </button>
                </form>
              </div>
            </div>

            <div className="border-t border-gray-800 mt-8 sm:mt-10 lg:mt-12 pt-6 sm:pt-8 flex flex-col sm:flex-row items-center justify-between text-sm sm:text-base lg:text-lg text-gray-500 gap-3 sm:gap-0">
              <div>© {currentYear} EnterpriseCRM. All rights reserved.</div>
              <div>Designed with Love by the EnterpriseCRM Team</div>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}