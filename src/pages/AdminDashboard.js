import React, { useEffect, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import API from "../services/api";
import { motion } from "framer-motion";
import Sidebar from "../components/Sidebar";
import UserProfileHeader from "../components/UserProfileHeader";
import {
  Users,
  Shield,
  Database,
  TrendingUp,
  AlertTriangle,
  BarChart3,
  Crown,
  Server,
  ChevronRight,
  Clock,
  DollarSign,
  Target,
  Award,
  UserPlus,
  CheckCircle,
  Zap
} from "lucide-react";

const AdminDashboard = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [adminStats, setAdminStats] = useState({
    totalCustomers: 0,
    monthlyRevenue: 0,
    activeDeals: 0,
    conversionRate: 0,
    supportTickets: 0,
    systemHealth: 99.2
  });
  const [loading, setLoading] = useState(true);
  const [currentTime, setCurrentTime] = useState(new Date());
  const [selectedPeriod, setSelectedPeriod] = useState('today');

  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem('user');
    return savedUser ? JSON.parse(savedUser) : { name: 'Admin', role: 'ADMIN' };
  });

  // Fetch current user profile
  const fetchCurrentUser = async () => {
    try {
      const token = localStorage.getItem('token');
      const currentUser = JSON.parse(localStorage.getItem('user') || '{}');
      
      // Get all users from the same endpoint as UserManagement
      const response = await API.get('/users', {
        headers: { Authorization: `Bearer ${token}` }
      });
      
      if (response.data) {
        // Find current user in the users list
        const userData = response.data.find(u => u.username === currentUser.username);
        
        if (userData) {
          const userProfile = {
            id: userData.id || '',
            username: userData.username || '',
            name: userData.name || userData.username || 'Admin',
            email: userData.email || '',
            role: userData.role || 'ADMIN',
            phone: userData.phone || '',
            address: userData.address || ''
          };
          setUser(userProfile);
          localStorage.setItem('user', JSON.stringify(userProfile));
        }
      }
    } catch (error) {
      console.error('Failed to fetch current user:', error);
    }
  };

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  // Auto-refresh dashboard data every 30 seconds
  useEffect(() => {
    if (user.role === 'ADMIN') {
      const refreshTimer = setInterval(() => {
        const fetchAdminData = async () => {
          try {
            const token = localStorage.getItem("token");
            const dashboardResponse = await API.get('/dashboard/metrics', {
              headers: { Authorization: `Bearer ${token}` }
            });
            
            const dashboardData = dashboardResponse.data;
            if (dashboardData) {
              setAdminStats(prev => ({
                ...prev,
                totalUsers: dashboardData.totalUsers || prev.totalUsers,
                activeUsers: dashboardData.activeSessions || prev.activeUsers,
                totalCustomers: dashboardData.totalCustomers || prev.totalCustomers,
                supportTickets: dashboardData.activeAlerts || prev.supportTickets,
                systemHealth: dashboardData.systemHealth || prev.systemHealth
              }));
            }
          } catch (error) {
            console.error('Failed to refresh dashboard data:', error);
          }
        };
        
        fetchAdminData();
      }, 30000); // Refresh every 30 seconds

      return () => clearInterval(refreshTimer);
    }
  }, [user.role]);

  useEffect(() => {
    // Fetch current user first
    fetchCurrentUser();
    
    if (user.role !== 'ADMIN') {
      navigate('/');
      return;
    }

    const fetchAdminData = async () => {
      try {
        const token = localStorage.getItem("token");
        
        console.log('Token:', token ? 'Present' : 'Missing');
        console.log('User role:', user.role);
        
        // Test authentication first
        try {
          const testResponse = await API.get('/dashboard/test', {
            headers: { Authorization: `Bearer ${token}` }
          });
          console.log('Dashboard test successful:', testResponse.data);
        } catch (testError) {
          console.error('Dashboard test failed:', testError.response?.status, testError.response?.data);
          if (testError.response?.status === 403) {
            alert('Access denied. Please log out and log in again.');
            localStorage.removeItem('token');
            localStorage.removeItem('user');
            window.location.href = '/login';
            return;
          }
        }
        
        // Fetch real-time dashboard metrics
        const [dashboardResponse, usersResponse, analyticsResponse] = await Promise.all([
          API.get('/dashboard/metrics', {
            headers: { Authorization: `Bearer ${token}` }
          }).catch((error) => {
            console.error('Dashboard metrics error:', error.response?.status, error.response?.data);
            return { data: null };
          }),
          API.get('/users', {
            headers: { Authorization: `Bearer ${token}` }
          }).catch(() => ({ data: [] })),
          API.get('/analytics/kpis', {
            headers: { Authorization: `Bearer ${token}` }
          }).catch(() => ({ data: null }))
        ]);
        
        const dashboardData = dashboardResponse.data;
        const users = usersResponse.data;
        const analytics = analyticsResponse.data;
        
        setAdminStats({
          totalCustomers: dashboardData?.totalCustomers || analytics?.totalCustomers || 0,
          monthlyRevenue: analytics?.totalSales || 0,
          activeDeals: dashboardData?.totalEvents || 0,
          conversionRate: dashboardData?.customerGrowth || 0,
          supportTickets: dashboardData?.activeAlerts || 0,
          systemHealth: dashboardData?.systemHealth || 95
        });
      } catch (error) {
        console.error('Failed to fetch admin data:', error);
        setAdminStats({
          totalCustomers: 0,
          monthlyRevenue: 0,
          activeDeals: 0,
          conversionRate: 0,
          supportTickets: 0,
          systemHealth: 95
        });
      } finally {
        setLoading(false);
      }
    };

    fetchAdminData();
  }, [user.role, navigate]);

  const adminCards = [
    {
      title: 'Total Customers',
      value: adminStats.totalCustomers.toLocaleString(),
      icon: Users,
      color: 'text-blue-600',
      bgColor: 'bg-blue-100',
      borderColor: 'border-blue-500',
      change: '+12.5%',
      trend: 'up',
      description: 'Active customers'
    },
    {
      title: 'Monthly Revenue',
      value: `$${adminStats.monthlyRevenue.toLocaleString()}`,
      icon: DollarSign,
      color: 'text-green-600',
      bgColor: 'bg-green-100',
      borderColor: 'border-green-500',
      change: '+18.2%',
      trend: 'up',
      description: 'This month'
    },
    {
      title: 'Active Deals',
      value: adminStats.activeDeals,
      icon: Target,
      color: 'text-purple-600',
      bgColor: 'bg-purple-100',
      borderColor: 'border-purple-500',
      change: '+24',
      trend: 'up',
      description: 'In pipeline'
    },
    {
      title: 'Conversion Rate',
      value: `${adminStats.conversionRate}%`,
      icon: TrendingUp,
      color: 'text-orange-600',
      bgColor: 'bg-orange-100',
      borderColor: 'border-orange-500',
      change: '+3.2%',
      trend: 'up',
      description: 'Lead to customer'
    },
    {
      title: 'Support Tickets',
      value: adminStats.supportTickets,
      icon: AlertTriangle,
      color: 'text-red-600',
      bgColor: 'bg-red-100',
      borderColor: 'border-red-500',
      change: '-8',
      trend: 'down',
      description: 'Open tickets'
    },
    {
      title: 'System Health',
      value: `${adminStats.systemHealth}%`,
      icon: CheckCircle,
      color: 'text-emerald-600',
      bgColor: 'bg-emerald-100',
      borderColor: 'border-emerald-500',
      change: '+0.3%',
      trend: 'up',
      description: 'Uptime'
    }
  ];

  const adminActions = [
    {
      title: 'Customer Management',
      description: 'View and manage customer accounts',
      icon: Users,
      color: 'from-blue-500 to-blue-600',
      action: () => navigate('/customers'),
      count: `${adminStats.totalCustomers.toLocaleString()}`
    },
    {
      title: 'Sales Pipeline',
      description: 'Monitor deals and opportunities',
      icon: Target,
      color: 'from-purple-500 to-purple-600',
      action: () => navigate('/analytics'),
      count: `${adminStats.activeDeals} active`
    },
    {
      title: 'User Management',
      description: 'Manage team members and roles',
      icon: UserPlus,
      color: 'from-green-500 to-green-600',
      action: () => navigate('/admin/users'),
      count: `${adminStats.totalUsers} users`
    },
    {
      title: 'Reports & Analytics',
      description: 'View performance metrics',
      icon: BarChart3,
      color: 'from-orange-500 to-orange-600',
      action: () => navigate('/analytics'),
      count: '24 reports'
    },
    {
      title: 'Security Center',
      description: 'Monitor security and access',
      icon: Shield,
      color: 'from-red-500 to-red-600',
      action: () => navigate('/admin/security'),
      count: `${adminStats.supportTickets} alerts`
    },
    {
      title: 'Database Admin',
      description: 'Manage database operations',
      icon: Database,
      color: 'from-indigo-500 to-indigo-600',
      action: () => navigate('/admin/database'),
      count: `${adminStats.systemHealth}% health`
    }
  ];

  const recentActivities = [
    { 
      action: 'New customer registered', 
      user: 'Sarah Johnson', 
      time: '2 min ago', 
      type: 'success',
      icon: UserPlus,
      details: 'Enterprise plan'
    },
    { 
      action: 'Deal closed successfully', 
      user: 'Mike Chen', 
      time: '15 min ago', 
      type: 'success',
      icon: Award,
      details: '$45,000 value'
    },
    { 
      action: 'Support ticket resolved', 
      user: 'Emma Davis', 
      time: '32 min ago', 
      type: 'info',
      icon: CheckCircle,
      details: 'Priority: High'
    },
    { 
      action: 'New lead generated', 
      user: 'System', 
      time: '1 hour ago', 
      type: 'info',
      icon: Target,
      details: 'Marketing campaign'
    },
    { 
      action: 'Security scan completed', 
      user: 'Security Bot', 
      time: '2 hours ago', 
      type: 'warning',
      icon: Shield,
      details: 'No issues found'
    },
    { 
      action: 'Database backup completed', 
      user: 'System', 
      time: '4 hours ago', 
      type: 'info',
      icon: Database,
      details: '2.1 GB backed up'
    }
  ];

  const systemMetrics = [
    {
      title: 'Sales Performance',
      value: '124%',
      icon: TrendingUp,
      color: 'text-green-600',
      status: 'excellent',
      description: 'vs last month'
    },
    {
      title: 'Customer Satisfaction',
      value: '4.8/5',
      icon: Award,
      color: 'text-blue-600',
      status: 'excellent',
      description: 'Average rating'
    },
    {
      title: 'Response Time',
      value: '< 2h',
      icon: Zap,
      color: 'text-purple-600',
      status: 'optimal',
      description: 'Support tickets'
    },
    {
      title: 'System Uptime',
      value: `${adminStats.systemHealth}%`,
      icon: Server,
      color: 'text-emerald-600',
      status: 'excellent',
      description: 'Last 30 days'
    }
  ];

  const quickStats = [
    { label: 'Today\'s Leads', value: '23', change: '+15%', color: 'text-blue-600' },
    { label: 'Calls Made', value: '156', change: '+8%', color: 'text-green-600' },
    { label: 'Emails Sent', value: '342', change: '+22%', color: 'text-purple-600' },
    { label: 'Meetings Scheduled', value: '18', change: '+12%', color: 'text-orange-600' }
  ];

  if (loading) {
    return (
      <div className="min-h-screen flex bg-gray-50">
        <Sidebar currentPath={location.pathname} />
        <div className="flex-1 lg:ml-72 p-8">
          <div className="animate-pulse space-y-8">
            <div className="h-8 bg-gray-200 rounded w-1/3"></div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="h-32 bg-gray-200 rounded-xl"></div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex bg-gray-50">
      <Sidebar currentPath={location.pathname} />
      <div className="flex-1">
        <UserProfileHeader />
        <main className="p-4 sm:p-6 lg:p-8 lg:ml-80">
          {/* Header Section */}
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center mb-6 sm:mb-8">
            <div className="w-full lg:w-auto">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-center mb-2"
              >
                <Crown className="w-5 h-5 sm:w-6 sm:h-6 text-indigo-600 mr-2" />
                <span className="text-xs sm:text-sm font-semibold text-indigo-600 uppercase tracking-wide">
                  CRM Admin Dashboard
                </span>
              </motion.div>
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900"
              >
                Welcome back, {user.name || user.username || 'Admin'}
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="text-sm sm:text-base text-gray-600 mt-1"
              >
                Complete system overview and administrative controls
                <span className="hidden sm:inline"> • {currentTime.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</span>
              </motion.p>
            </div>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
              className="flex items-center space-x-3 sm:space-x-4 mt-4 lg:mt-0 w-full lg:w-auto justify-end"
            >
              <div className="text-right">
                <p className="text-xs sm:text-sm text-gray-500">Current Time</p>
                <p className="text-sm sm:text-lg font-semibold text-gray-900">
                  {currentTime.toLocaleTimeString('en-US', { hour12: false })}
                </p>
              </div>
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-lg sm:rounded-xl flex items-center justify-center">
                <Clock className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
              </div>
            </motion.div>
          </div>

          {/* Key Metrics Grid */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-3 sm:gap-6 mb-6 sm:mb-8"
          >
            {adminCards.map((card, index) => (
              <motion.div
                key={index}
                whileHover={{ y: -4, scale: 1.02 }}
                className="bg-white p-3 sm:p-6 rounded-lg sm:rounded-xl shadow-sm border border-gray-200 hover:shadow-lg transition-all duration-300 border-l-4 group cursor-pointer"
                style={{ borderLeftColor: card.color.replace('text-', '').replace('-600', '') }}
              >
                <div className="flex items-center justify-between mb-4">
                  <div className={`p-3 rounded-xl ${card.bgColor} group-hover:scale-110 transition-transform duration-200`}>
                    <card.icon className={`w-6 h-6 ${card.color}`} />
                  </div>
                  <div className="text-right">
                    <span className={`text-sm font-bold px-2 py-1 rounded-full ${
                      card.trend === 'up' ? 'text-green-700 bg-green-100' : 
                      card.trend === 'down' ? 'text-red-700 bg-red-100' : 'text-gray-700 bg-gray-100'
                    }`}>
                      {card.change}
                    </span>
                  </div>
                </div>
                <h3 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">
                  {card.title}
                </h3>
                <p className="text-2xl font-bold text-gray-900 mb-1">{card.value}</p>
                <p className="text-xs text-gray-500">{card.description}</p>
                <div className="w-full bg-gray-200 rounded-full h-1.5 mt-3">
                  <div 
                    className={`h-1.5 rounded-full transition-all duration-500 ${
                      card.trend === 'up' ? 'bg-green-500' : 
                      card.trend === 'down' ? 'bg-red-500' : 'bg-blue-500'
                    }`}
                    style={{ 
                      width: card.title.includes('Rate') ? card.value : 
                             card.title.includes('Health') || card.title.includes('Uptime') ? '95%' :
                             card.title.includes('Tickets') ? '30%' : '75%'
                    }}
                  ></div>
                </div>
              </motion.div>
            ))}
          </motion.div>

          <div className="grid grid-cols-1 xl:grid-cols-3 gap-4 sm:gap-8">
            {/* Left Column - Actions */}
            <div className="xl:col-span-2">
              {/* Quick Actions */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-8"
              >
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h2 className="text-xl font-bold text-gray-900">CRM Management Center</h2>
                    <p className="text-sm text-gray-500 mt-1">Quick access to key administrative functions</p>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                    <span className="text-sm text-green-600 font-medium">All systems operational</span>
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {adminActions.map((action, index) => (
                    <motion.div
                      key={index}
                      whileHover={{ scale: 1.02, y: -2 }}
                      whileTap={{ scale: 0.98 }}
                      className="group cursor-pointer"
                      onClick={action.action}
                    >
                      <div className="bg-gradient-to-br from-white to-gray-50 p-5 rounded-xl border border-gray-200 group-hover:border-gray-300 group-hover:shadow-lg transition-all duration-300">
                        <div className="flex items-start justify-between mb-3">
                          <div className={`p-3 rounded-xl bg-gradient-to-r ${action.color} shadow-lg`}>
                            <action.icon className="w-6 h-6 text-white" />
                          </div>
                          <span className="text-xs font-medium text-gray-500 bg-gray-100 px-2 py-1 rounded-full">
                            {action.count}
                          </span>
                        </div>
                        <div>
                          <h3 className="font-bold text-gray-900 group-hover:text-gray-700 mb-1">
                            {action.title}
                          </h3>
                          <p className="text-sm text-gray-600 mb-3">{action.description}</p>
                          <div className="flex items-center justify-between">
                            <span className="text-xs text-gray-500">Click to manage</span>
                            <ChevronRight className="w-4 h-4 text-gray-400 group-hover:text-gray-600 transform group-hover:translate-x-1 transition-transform" />
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>

              {/* Performance Metrics */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="bg-white rounded-xl shadow-sm border border-gray-200 p-6"
              >
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-xl font-bold text-gray-900">Performance Metrics</h2>
                  <select 
                    value={selectedPeriod}
                    onChange={(e) => setSelectedPeriod(e.target.value)}
                    className="text-sm border border-gray-300 rounded-lg px-3 py-1 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="today">Today</option>
                    <option value="week">This Week</option>
                    <option value="month">This Month</option>
                  </select>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {systemMetrics.map((metric, index) => (
                    <div key={index} className="flex items-center p-4 bg-gradient-to-r from-gray-50 to-gray-100/50 rounded-xl border border-gray-200">
                      <div className={`p-3 rounded-xl bg-white border border-gray-200 mr-4 shadow-sm`}>
                        <metric.icon className={`w-6 h-6 ${metric.color}`} />
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-medium text-gray-600">{metric.title}</p>
                        <p className="text-xl font-bold text-gray-900">{metric.value}</p>
                        <p className="text-xs text-gray-500">{metric.description}</p>
                      </div>
                      <div className={`w-3 h-3 rounded-full ${
                        metric.status === 'excellent' ? 'bg-green-500' :
                        metric.status === 'optimal' ? 'bg-blue-500' :
                        metric.status === 'good' ? 'bg-purple-500' : 'bg-orange-500'
                      } animate-pulse`}></div>
                    </div>
                  ))}
                </div>
              </motion.div>

              {/* Quick Stats */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mt-8"
              >
                <h2 className="text-xl font-bold text-gray-900 mb-6">Today's Activity</h2>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {quickStats.map((stat, index) => (
                    <div key={index} className="text-center p-4 bg-gray-50 rounded-xl">
                      <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                      <p className="text-sm text-gray-600 mb-1">{stat.label}</p>
                      <p className={`text-xs font-medium ${stat.color}`}>{stat.change}</p>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>

            {/* Right Column - Recent Activity */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="bg-white rounded-xl shadow-sm border border-gray-200 p-6"
            >
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-gray-900">Recent Activity</h2>
                <button className="text-sm text-blue-600 font-medium hover:text-blue-700 transition-colors">
                  View all
                </button>
              </div>
              <div className="space-y-3">
                {recentActivities.map((activity, index) => (
                  <motion.div 
                    key={index} 
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-center p-4 hover:bg-gray-50 rounded-xl transition-all duration-200 border border-transparent hover:border-gray-200"
                  >
                    <div className={`p-2 rounded-lg mr-4 ${
                      activity.type === 'success' ? 'bg-green-100' :
                      activity.type === 'warning' ? 'bg-yellow-100' : 'bg-blue-100'
                    }`}>
                      <activity.icon className={`w-4 h-4 ${
                        activity.type === 'success' ? 'text-green-600' :
                        activity.type === 'warning' ? 'text-yellow-600' : 'text-blue-600'
                      }`} />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-semibold text-gray-900">{activity.action}</p>
                      <p className="text-xs text-gray-500">by {activity.user} • {activity.details}</p>
                    </div>
                    <div className="text-right">
                      <span className="text-xs text-gray-400">{activity.time}</span>
                    </div>
                  </motion.div>
                ))}
              </div>
              
              {/* Activity Summary */}
              <div className="mt-6 pt-4 border-t border-gray-200">
                <div className="grid grid-cols-3 gap-4 text-center">
                  <div>
                    <p className="text-lg font-bold text-green-600">24</p>
                    <p className="text-xs text-gray-500">Completed</p>
                  </div>
                  <div>
                    <p className="text-lg font-bold text-blue-600">8</p>
                    <p className="text-xs text-gray-500">In Progress</p>
                  </div>
                  <div>
                    <p className="text-lg font-bold text-orange-600">3</p>
                    <p className="text-xs text-gray-500">Pending</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default AdminDashboard;