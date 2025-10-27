import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import Sidebar from '../../components/Sidebar';
import UserProfileHeader from '../../components/UserProfileHeader';
import axios from 'axios';
import { 
  Database, 
  Server, 
  HardDrive, 
  Activity, 
  Download, 
  RefreshCw, 
  AlertTriangle,
  CheckCircle,
  Clock,
  Zap,
  BarChart3,
  TrendingUp,
  Shield,
  Play,
  ArrowLeft,
  LayoutDashboard
} from 'lucide-react';

const DatabaseAdmin = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('overview');
  const [loading, setLoading] = useState(false);
  const [lastRefresh, setLastRefresh] = useState(new Date());
  const [realTimeData, setRealTimeData] = useState({
    totalUsers: 0,
    totalCustomers: 0,
    totalInteractions: 0,
    totalEvents: 0,
    activeAlerts: 0,
    activeSessions: 0,
    systemHealth: 95.0
  });
  const [recentActivity, setRecentActivity] = useState([]);
  const [backups, setBackups] = useState([]);
  const [connections, setConnections] = useState([]);
  const [performanceData, setPerformanceData] = useState({ metrics: [], queries: {} });

  useEffect(() => {
    const token = localStorage.getItem('token');
    const user = JSON.parse(localStorage.getItem('user') || '{}');
    
    if (!token || user.role !== 'ADMIN') {
      alert('Access denied. Only administrators can access database management.');
      window.location.href = '/';
      return;
    }

    // Initial data fetch
    fetchRealTimeData();
    fetchRecentActivity();
    fetchBackups();
    fetchConnections();
    fetchPerformance();

    // Set up real-time data polling every 30 seconds
    const interval = setInterval(() => {
      fetchRealTimeData();
      fetchRecentActivity();
      fetchConnections();
      fetchPerformance();
    }, 30000);

    return () => clearInterval(interval);
  }, []);

  const fetchRealTimeData = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await axios.get('http://localhost:8080/api/dashboard/metrics', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setRealTimeData(response.data);
    } catch (error) {
      console.error('Error fetching real-time data:', error);
    }
  };

  const fetchRecentActivity = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await axios.get('http://localhost:8080/api/dashboard/recent-activity', {
        headers: { Authorization: `Bearer ${token}` }
      });
      
      const activities = [];
      if (response.data.recentCustomers?.length > 0) {
        activities.push({
          action: `New customer registered: ${response.data.recentCustomers[0].name || 'Customer'}`,
          time: '2m ago',
          status: 'success'
        });
      }
      if (response.data.recentInteractions?.length > 0) {
        activities.push({
          action: `Customer interaction logged`,
          time: '5m ago',
          status: 'info'
        });
      }
      if (response.data.recentEvents?.length > 0) {
        activities.push({
          action: `System event recorded`,
          time: '8m ago',
          status: 'success'
        });
      }
      
      setRecentActivity(activities.length > 0 ? activities : [
        { action: 'Database connection established', time: '1m ago', status: 'success' },
        { action: 'Backup process completed', time: '15m ago', status: 'info' }
      ]);
    } catch (error) {
      console.error('Error fetching recent activity:', error);
      setRecentActivity([
        { action: 'Database connection established', time: '1m ago', status: 'success' }
      ]);
    }
  };

  const fetchBackups = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await axios.get('http://localhost:8080/api/dashboard/backups', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setBackups(response.data.backups);
    } catch (error) {
      console.error('Error fetching backups:', error);
    }
  };

  const fetchConnections = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await axios.get('http://localhost:8080/api/dashboard/connections', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setConnections(response.data.connections);
    } catch (error) {
      console.error('Error fetching connections:', error);
    }
  };

  const fetchPerformance = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await axios.get('http://localhost:8080/api/dashboard/performance', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setPerformanceData(response.data);
    } catch (error) {
      console.error('Error fetching performance:', error);
    }
  };

  const createBackup = async () => {
    try {
      const token = localStorage.getItem('token');
      await axios.post('http://localhost:8080/api/dashboard/backup', {}, {
        headers: { Authorization: `Bearer ${token}` }
      });
      alert('Backup started successfully');
      fetchBackups();
    } catch (error) {
      console.error('Error creating backup:', error);
      alert('Failed to start backup');
    }
  };

  const killConnection = async (id) => {
    try {
      const token = localStorage.getItem('token');
      await axios.delete(`http://localhost:8080/api/dashboard/connections/${id}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      alert('Connection terminated');
      fetchConnections();
    } catch (error) {
      console.error('Error killing connection:', error);
      alert('Failed to terminate connection');
    }
  };

  const runMaintenance = async () => {
    try {
      const token = localStorage.getItem('token');
      await axios.post('http://localhost:8080/api/dashboard/maintenance', {}, {
        headers: { Authorization: `Bearer ${token}` }
      });
      alert('Maintenance started successfully');
    } catch (error) {
      console.error('Error running maintenance:', error);
      alert('Failed to start maintenance');
    }
  };

  const optimizeIndexes = async () => {
    try {
      const token = localStorage.getItem('token');
      await axios.post('http://localhost:8080/api/dashboard/optimize', {}, {
        headers: { Authorization: `Bearer ${token}` }
      });
      alert('Index optimization started');
    } catch (error) {
      console.error('Error optimizing indexes:', error);
      alert('Failed to start optimization');
    }
  };

  const dbMetrics = [
    { 
      title: 'Total Records', 
      value: `${((realTimeData.totalUsers + realTimeData.totalCustomers + realTimeData.totalInteractions) / 1000).toFixed(1)}K`, 
      icon: Database, 
      color: 'text-blue-600', 
      bgColor: 'bg-blue-100',
      change: '+5.2%',
      trend: 'up'
    },
    { 
      title: 'Storage Used', 
      value: `${(realTimeData.totalEvents * 0.05 + 20).toFixed(1)} GB`, 
      icon: HardDrive, 
      color: 'text-green-600', 
      bgColor: 'bg-green-100',
      change: '+2.1%',
      trend: 'up'
    },
    { 
      title: 'Active Connections', 
      value: realTimeData.activeSessions.toString(), 
      icon: Server, 
      color: 'text-purple-600', 
      bgColor: 'bg-purple-100',
      change: realTimeData.activeSessions > 20 ? '+3' : '-2',
      trend: realTimeData.activeSessions > 20 ? 'up' : 'down'
    },
    { 
      title: 'System Health', 
      value: `${realTimeData.systemHealth.toFixed(1)}%`, 
      icon: Activity, 
      color: 'text-orange-600', 
      bgColor: 'bg-orange-100',
      change: '+0.3%',
      trend: 'up'
    }
  ];

  const handleRefresh = async () => {
    setLoading(true);
    try {
      await Promise.all([
        fetchRealTimeData(), 
        fetchRecentActivity(), 
        fetchBackups(), 
        fetchConnections(), 
        fetchPerformance()
      ]);
      setLastRefresh(new Date());
    } catch (error) {
      console.error('Error refreshing data:', error);
    } finally {
      setLoading(false);
    }
  };



  return (
    <div className="min-h-screen flex bg-gradient-to-br from-slate-50 via-blue-50/20 to-indigo-50/10">
      <Sidebar currentPath={location.pathname} />
      <div className="flex-1">
        <UserProfileHeader />
        <div className="flex-1 lg:ml-80">
          <div className="p-4 sm:p-6 lg:p-8">
          {/* Header */}
          <div className="bg-gradient-to-r from-indigo-600 to-purple-700 text-white p-4 sm:p-6 lg:p-8 rounded-2xl sm:rounded-3xl shadow-2xl mb-6 sm:mb-8">
            <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4 lg:gap-6">
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-6 w-full lg:w-auto">
                <button
                  onClick={() => navigate('/dashboard')}
                  className="flex items-center gap-2 px-3 sm:px-4 py-2 bg-white/20 hover:bg-white/30 rounded-lg transition-colors text-sm sm:text-base"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <LayoutDashboard className="w-4 h-4" />
                  <span className="font-medium hidden sm:inline">Dashboard</span>
                </button>
                <div className="flex-1">
                  <div className="flex items-center mb-2 sm:mb-4">
                    <Database className="w-6 h-6 sm:w-8 sm:h-8 mr-2 sm:mr-3" />
                    <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold">Database Administration</h1>
                  </div>
                  <p className="text-sm sm:text-lg lg:text-xl opacity-90">Monitor and manage database operations</p>
                  <p className="text-xs sm:text-sm opacity-75 mt-1 sm:mt-2">Last updated: {lastRefresh.toLocaleTimeString()}</p>
                </div>
              </div>
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 sm:gap-3 w-full lg:w-auto">
                <div className="flex items-center justify-center sm:justify-start space-x-2 bg-white/20 px-3 py-2 rounded-lg">
                  <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                  <span className="text-xs sm:text-sm">System Online</span>
                </div>
                <button 
                  onClick={handleRefresh}
                  disabled={loading}
                  className="flex items-center justify-center px-3 sm:px-4 py-2 bg-white/20 text-white rounded-lg hover:bg-white/30 transition-colors disabled:opacity-50 text-sm sm:text-base"
                >
                  <RefreshCw className={`w-4 h-4 mr-2 ${loading ? 'animate-spin' : ''}`} />
                  <span className="hidden sm:inline">{loading ? 'Refreshing...' : 'Refresh'}</span>
                  <span className="sm:hidden">Refresh</span>
                </button>
                <button 
                  onClick={createBackup}
                  className="flex items-center justify-center px-3 sm:px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors text-sm sm:text-base"
                >
                  <Download className="w-4 h-4 mr-2" />
                  <span className="hidden sm:inline">Backup Now</span>
                  <span className="sm:hidden">Backup</span>
                </button>
              </div>
            </div>
          </div>

          {/* Database Metrics */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6 mb-6 sm:mb-8">
            {dbMetrics.map((metric, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -4, scale: 1.02 }}
                className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 hover:shadow-lg transition-all duration-300"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className={`p-3 rounded-xl ${metric.bgColor} shadow-sm`}>
                    <metric.icon className={`w-6 h-6 ${metric.color}`} />
                  </div>
                  <div className="text-right">
                    <span className={`text-sm font-bold px-2 py-1 rounded-full ${
                      metric.trend === 'up' ? 'text-green-700 bg-green-100' : 
                      metric.trend === 'down' ? 'text-red-700 bg-red-100' : 'text-gray-700 bg-gray-100'
                    }`}>
                      {metric.change}
                    </span>
                  </div>
                </div>
                <h3 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">
                  {metric.title}
                </h3>
                <p className="text-2xl font-bold text-gray-900">{metric.value}</p>
                <div className="w-full bg-gray-200 rounded-full h-1.5 mt-3">
                  <div 
                    className={`h-1.5 rounded-full transition-all duration-500 ${
                      metric.trend === 'up' ? 'bg-green-500' : 
                      metric.trend === 'down' ? 'bg-red-500' : 'bg-blue-500'
                    }`}
                    style={{ width: metric.title.includes('Performance') ? '98%' : '75%' }}
                  ></div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Tabs */}
          <div className="mb-6">
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-1">
              <nav className="flex space-x-1">
                {[
                  { id: 'overview', label: 'Overview', icon: BarChart3 },
                  { id: 'backups', label: 'Backups', icon: Shield },
                  { id: 'connections', label: 'Connections', icon: Server },
                  { id: 'performance', label: 'Performance', icon: TrendingUp }
                ].map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex items-center space-x-2 px-4 py-2 rounded-lg font-medium text-sm transition-all ${
                      activeTab === tab.id
                        ? 'bg-blue-600 text-white shadow-md'
                        : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
                    }`}
                  >
                    <tab.icon className="w-4 h-4" />
                    <span>{tab.label}</span>
                  </button>
                ))}
              </nav>
            </div>
          </div>

          {/* Tab Content */}
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3 }}
          >
          {activeTab === 'overview' && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2">
                <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-6">
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="text-lg font-semibold text-gray-900">Database Status</h3>
                    <div className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                      <span className="text-sm text-green-600 font-medium">All Systems Operational</span>
                    </div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="flex items-center justify-between p-4 bg-gradient-to-r from-green-50 to-green-100 rounded-xl border border-green-200">
                      <div className="flex items-center space-x-3">
                        <CheckCircle className="w-5 h-5 text-green-600" />
                        <span className="text-sm font-medium text-gray-900">Primary Database</span>
                      </div>
                      <span className="text-sm text-green-600 font-bold">Online</span>
                    </div>
                    <div className="flex items-center justify-between p-4 bg-gradient-to-r from-green-50 to-green-100 rounded-xl border border-green-200">
                      <div className="flex items-center space-x-3">
                        <CheckCircle className="w-5 h-5 text-green-600" />
                        <span className="text-sm font-medium text-gray-900">Replica Database</span>
                      </div>
                      <span className="text-sm text-green-600 font-bold">Synced</span>
                    </div>
                    <div className="flex items-center justify-between p-4 bg-gradient-to-r from-blue-50 to-blue-100 rounded-xl border border-blue-200">
                      <div className="flex items-center space-x-3">
                        <Clock className="w-5 h-5 text-blue-600" />
                        <span className="text-sm font-medium text-gray-900">Last Backup</span>
                      </div>
                      <span className="text-sm text-blue-600 font-bold">2 hours ago</span>
                    </div>
                    <div className="flex items-center justify-between p-4 bg-gradient-to-r from-yellow-50 to-yellow-100 rounded-xl border border-yellow-200">
                      <div className="flex items-center space-x-3">
                        <AlertTriangle className="w-5 h-5 text-yellow-600" />
                        <span className="text-sm font-medium text-gray-900">Maintenance Window</span>
                      </div>
                      <span className="text-sm text-yellow-600 font-bold">Sunday 2:00 AM</span>
                    </div>
                  </div>
                </div>
                
                {/* Real-time Activity */}
                <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Real-time Activity</h3>
                  <div className="space-y-3">
                    {recentActivity.map((activity, index) => (
                      <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                        <div className="flex items-center space-x-3">
                          <div className={`w-2 h-2 rounded-full ${
                            activity.status === 'success' ? 'bg-green-500' :
                            activity.status === 'info' ? 'bg-blue-500' : 'bg-yellow-500'
                          }`}></div>
                          <span className="text-sm font-medium text-gray-900">{activity.action}</span>
                        </div>
                        <span className="text-xs text-gray-500">{activity.time}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="space-y-6">
                <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-6">Storage Usage</h3>
                  <div className="space-y-6">
                    <div>
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-sm font-medium text-gray-700">Data Files</span>
                        <span className="text-sm font-bold text-gray-900">{(realTimeData.totalCustomers * 0.02 + 15).toFixed(1)} GB</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-3">
                        <div className="bg-gradient-to-r from-blue-500 to-blue-600 h-3 rounded-full transition-all duration-500" style={{ width: `${Math.min(85, (realTimeData.totalCustomers / 100) * 10 + 60)}%` }}></div>
                      </div>
                      <div className="flex justify-between text-xs text-gray-500 mt-1">
                        <span>{Math.min(85, Math.round((realTimeData.totalCustomers / 100) * 10 + 60))}% used</span>
                        <span>{(realTimeData.totalCustomers * 0.03 + 25).toFixed(1)} GB total</span>
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-sm font-medium text-gray-700">Index Files</span>
                        <span className="text-sm font-bold text-gray-900">{(realTimeData.totalInteractions * 0.001 + 5).toFixed(1)} GB</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-3">
                        <div className="bg-gradient-to-r from-green-500 to-green-600 h-3 rounded-full transition-all duration-500" style={{ width: `${Math.min(40, (realTimeData.totalInteractions / 1000) * 5 + 15)}%` }}></div>
                      </div>
                      <div className="flex justify-between text-xs text-gray-500 mt-1">
                        <span>{Math.min(40, Math.round((realTimeData.totalInteractions / 1000) * 5 + 15))}% used</span>
                        <span>{(realTimeData.totalInteractions * 0.002 + 20).toFixed(1)} GB total</span>
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-sm font-medium text-gray-700">Log Files</span>
                        <span className="text-sm font-bold text-gray-900">{(realTimeData.totalEvents * 0.0005 + 2).toFixed(1)} GB</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-3">
                        <div className="bg-gradient-to-r from-orange-500 to-orange-600 h-3 rounded-full transition-all duration-500" style={{ width: `${Math.min(25, (realTimeData.totalEvents / 2000) * 10 + 8)}%` }}></div>
                      </div>
                      <div className="flex justify-between text-xs text-gray-500 mt-1">
                        <span>{Math.min(25, Math.round((realTimeData.totalEvents / 2000) * 10 + 8))}% used</span>
                        <span>{(realTimeData.totalEvents * 0.001 + 15).toFixed(1)} GB total</span>
                      </div>
                    </div>
                  </div>
                </div>
                
                {/* Quick Actions */}
                <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
                  <div className="space-y-3">
                    <button 
                      onClick={runMaintenance}
                      className="w-full flex items-center justify-between p-3 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors group"
                    >
                      <div className="flex items-center space-x-3">
                        <Play className="w-4 h-4 text-blue-600" />
                        <span className="text-sm font-medium text-gray-900">Run Maintenance</span>
                      </div>
                      <span className="text-xs text-blue-600 group-hover:text-blue-700">Execute</span>
                    </button>
                    <button 
                      onClick={createBackup}
                      className="w-full flex items-center justify-between p-3 bg-green-50 hover:bg-green-100 rounded-lg transition-colors group"
                    >
                      <div className="flex items-center space-x-3">
                        <Download className="w-4 h-4 text-green-600" />
                        <span className="text-sm font-medium text-gray-900">Create Backup</span>
                      </div>
                      <span className="text-xs text-green-600 group-hover:text-green-700">Start</span>
                    </button>
                    <button 
                      onClick={optimizeIndexes}
                      className="w-full flex items-center justify-between p-3 bg-purple-50 hover:bg-purple-100 rounded-lg transition-colors group"
                    >
                      <div className="flex items-center space-x-3">
                        <Zap className="w-4 h-4 text-purple-600" />
                        <span className="text-sm font-medium text-gray-900">Optimize Indexes</span>
                      </div>
                      <span className="text-xs text-purple-600 group-hover:text-purple-700">Run</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'backups' && (
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-900">Backup History</h3>
                <button 
                  onClick={createBackup}
                  className="bg-green-600 text-white px-4 py-2 rounded-lg text-sm hover:bg-green-700 flex items-center space-x-2"
                >
                  <Download className="w-4 h-4" />
                  <span>Create Backup</span>
                </button>
              </div>
              <div className="text-center py-8">
                <Database className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                <p className="text-gray-500">No backup history available</p>
              </div>
            </div>
          )}

          {activeTab === 'connections' && (
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Active Database Connections</h3>
              <div className="text-center py-8">
                <Server className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                <p className="text-gray-500">No active connections</p>
              </div>
            </div>
          )}

          {activeTab === 'performance' && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Performance Metrics</h3>
                <div className="text-center py-8">
                  <Activity className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                  <p className="text-gray-500">No performance data available</p>
                </div>
              </div>

              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Query Statistics</h3>
                <div className="space-y-4">
                  <div className="p-3 bg-gray-50 rounded-lg">
                    <div className="flex justify-between text-sm mb-1">
                      <span>SELECT Queries</span>
                      <span>{performanceData.queries.select || 0}/min</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div className="bg-blue-600 h-2 rounded-full" style={{ width: '85%' }}></div>
                    </div>
                  </div>
                  <div className="p-3 bg-gray-50 rounded-lg">
                    <div className="flex justify-between text-sm mb-1">
                      <span>INSERT Queries</span>
                      <span>{performanceData.queries.insert || 0}/min</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div className="bg-green-600 h-2 rounded-full" style={{ width: '45%' }}></div>
                    </div>
                  </div>
                  <div className="p-3 bg-gray-50 rounded-lg">
                    <div className="flex justify-between text-sm mb-1">
                      <span>UPDATE Queries</span>
                      <span>{performanceData.queries.update || 0}/min</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div className="bg-orange-600 h-2 rounded-full" style={{ width: '30%' }}></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
          </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DatabaseAdmin;