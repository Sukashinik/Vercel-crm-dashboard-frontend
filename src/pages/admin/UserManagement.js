import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import Sidebar from '../../components/Sidebar';
import UserProfileHeader from '../../components/UserProfileHeader';
import API from '../../services/api';
import { 
  Users, 
  UserPlus, 
  Edit, 
  Trash2, 
  Shield, 
  Crown, 
  Search,
  AlertCircle,
  Loader2,
  RefreshCw,
  Download,
  Mail,
  Calendar,
  User,
  ChevronLeft,
  ChevronRight,
  ArrowLeft,
  LayoutDashboard
} from 'lucide-react';

const UserManagement = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [roleFilter, setRoleFilter] = useState('all');
  const [statusFilter] = useState('all');
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);
  const [actionLoading, setActionLoading] = useState(null);
  const [refreshing, setRefreshing] = useState(false);
  
  // Pagination state
  const [currentPage, setCurrentPage] = useState(0);
  const [pageSize, setPageSize] = useState(10);
  const [totalPages, setTotalPages] = useState(0);
  const [totalItems, setTotalItems] = useState(0);
  const [sortBy, setSortBy] = useState('id');
  const [sortDir, setSortDir] = useState('asc');

  const [newUser, setNewUser] = useState({
    username: '',
    email: '',
    password: '',
    name: '',
    role: 'SALES_REP'
  });

  const fetchUsers = React.useCallback(async (isRefresh = false, page = currentPage) => {
    if (isRefresh) {
      setRefreshing(true);
    } else {
      setLoading(true);
    }
    setError('');

    try {
      const response = await API.get('/users/paginated', {
        params: {
          page,
          size: pageSize,
          sortBy,
          sortDir
        }
      });
      
      // API returns paginated response
      setUsers(response.data.users || []);
      setCurrentPage(response.data.currentPage);
      setTotalPages(response.data.totalPages);
      setTotalItems(response.data.totalItems);
    } catch (error) {
      console.error('Failed to fetch users:', error);
      setError('Failed to load users. Please check your authentication.');
      
      // Check if it's a 403 error and provide better error message
      if (error.response?.status === 403) {
        setError('Access denied. Please ensure you are logged in as an administrator.');
      }
      
      // Fallback data matching User model
      setUsers([
        { 
          id: 1, 
          name: 'John Admin', 
          email: 'john@company.com', 
          role: 'ADMIN', 
          username: 'admin',
          createdAt: '2023-06-01T09:00:00'
        },
        { 
          id: 2, 
          name: 'Sarah Sales', 
          email: 'sarah@company.com', 
          role: 'SALES_REP', 
          username: 'sarah.sales',
          createdAt: '2023-07-15T11:30:00'
        },
        { 
          id: 3, 
          name: 'Mike Analyst', 
          email: 'mike@company.com', 
          role: 'ANALYST', 
          username: 'mike.analyst',
          createdAt: '2023-08-20T13:15:00'
        }
      ]);
      setTotalItems(3);
      setTotalPages(1);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, [currentPage, pageSize, sortBy, sortDir]);

  const createUser = async () => {
    // Validate required fields
    if (!newUser.username || !newUser.email || !newUser.password || !newUser.name) {
      alert('Please fill in all required fields');
      return;
    }

    setActionLoading('create');
    try {
      await API.post('/users', newUser);
      
      // Refresh current page after adding user
      await fetchUsers(false, currentPage);
      setShowAddModal(false);
      setNewUser({
        username: '',
        email: '',
        password: '',
        name: '',
        role: 'SALES_REP'
      });
    } catch (error) {
      console.error('Failed to create user:', error);
      if (error.response?.status === 403) {
        alert('Access denied. You do not have permission to create users.');
      } else if (error.response?.status === 401) {
        alert('Authentication failed. Please log in again.');
      } else if (error.response?.status === 400) {
        alert(`Invalid data: ${error.response?.data?.message || 'Please check your input'}`);
      } else {
        alert(`Failed to create user: ${error.response?.data?.message || error.message}`);
      }
    } finally {
      setActionLoading(null);
    }
  };

  const updateUser = async () => {
    if (!selectedUser) return;

    // Validate required fields
    if (!selectedUser.username || !selectedUser.email || !selectedUser.name) {
      alert('Please fill in all required fields');
      return;
    }

    setActionLoading('update');
    try {
      console.log('Updating user:', selectedUser.id, selectedUser);
      const response = await API.put(`/users/${selectedUser.id}`, {
        username: selectedUser.username,
        email: selectedUser.email,
        name: selectedUser.name,
        role: selectedUser.role
      });
      
      console.log('Update response:', response.data);
      // Refresh current page after updating user
      await fetchUsers(false, currentPage);
      setShowEditModal(false);
      setSelectedUser(null);
      alert('User updated successfully!');
    } catch (error) {
      console.error('Failed to update user:', error);
      console.error('Error response:', error.response);
      if (error.response?.status === 403) {
        alert('Access denied. You do not have permission to update users.');
      } else if (error.response?.status === 401) {
        alert('Authentication failed. Please log in again.');
      } else if (error.response?.status === 404) {
        alert('User not found. It may have been deleted.');
      } else {
        alert(`Failed to update user: ${error.response?.data || error.message}`);
      }
    } finally {
      setActionLoading(null);
    }
  };

  const deleteUser = async (userId, userName) => {
    if (!window.confirm(`Are you sure you want to delete ${userName}? This action cannot be undone.`)) {
      return;
    }

    setActionLoading(`delete-${userId}`);
    try {
      console.log('Deleting user:', userId);
      const response = await API.delete(`/users/${userId}`);
      console.log('Delete response:', response.data);
      
      // Refresh current page after deleting user
      await fetchUsers(false, currentPage);
      alert('User deleted successfully!');
    } catch (error) {
      console.error('Failed to delete user:', error);
      console.error('Error response:', error.response);
      if (error.response?.status === 403) {
        alert('Access denied. You do not have permission to delete users. Only administrators can delete users.');
      } else if (error.response?.status === 401) {
        alert('Authentication failed. Please log in again.');
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        window.location.href = '/login';
      } else if (error.response?.status === 404) {
        alert('User not found. It may have already been deleted.');
        await fetchUsers(false, currentPage);
      } else {
        const errorMsg = error.response?.data?.error || error.response?.data || error.message;
        if (errorMsg.includes('foreign key constraint')) {
          alert('Cannot delete user: This user has associated data (interactions, etc.). Please contact system administrator.');
        } else {
          alert(`Failed to delete user: ${errorMsg}`);
        }
      }
    } finally {
      setActionLoading(null);
    }
  };

  // Check authentication and role on component mount
  useEffect(() => {
    const token = localStorage.getItem('token');
    const user = JSON.parse(localStorage.getItem('user') || '{}');
    
    if (!token) {
      setError('Please log in to access user management.');
      return;
    }
    
    if (user.role !== 'ADMIN') {
      console.log('User role:', user.role);
      setError('Access denied. Only administrators can access user management.');
      return;
    }
    
    fetchUsers();
  }, []);

  // Refetch when pagination parameters change
  useEffect(() => {
    fetchUsers();
  }, [fetchUsers]);

  // Client-side filtering for current page
  const filteredUsers = users.filter(user => {
    const matchesSearch = 
      user.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.username?.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesRole = roleFilter === 'all' || user.role === roleFilter;
    const matchesStatus = statusFilter === 'all';
    
    return matchesSearch && matchesRole && matchesStatus;
  });

  const handlePageChange = (newPage) => {
    setCurrentPage(newPage);
  };

  const handlePageSizeChange = (newSize) => {
    setPageSize(newSize);
    setCurrentPage(0); // Reset to first page
  };



  const generatePageNumbers = () => {
    const pages = [];
    const maxVisiblePages = 5;
    let startPage = Math.max(0, currentPage - Math.floor(maxVisiblePages / 2));
    let endPage = Math.min(totalPages - 1, startPage + maxVisiblePages - 1);

    if (endPage - startPage + 1 < maxVisiblePages) {
      startPage = Math.max(0, endPage - maxVisiblePages + 1);
    }

    for (let i = startPage; i <= endPage; i++) {
      pages.push(i);
    }

    return pages;
  };

  const getRoleIcon = (role) => {
    switch (role) {
      case 'ADMIN': return Crown;
      case 'SALES_REP': return Users;
      case 'ANALYST': return Shield;
      default: return User;
    }
  };

  const getRoleColor = (role) => {
    switch (role) {
      case 'ADMIN': return 'bg-red-100 text-red-800';
      case 'SALES_REP': return 'bg-blue-100 text-blue-800';
      case 'ANALYST': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };



  const formatDate = (dateString) => {
    if (!dateString) return 'Never';
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const UserModal = ({ isOpen, onClose, title, user, onSave, isEdit = false }) => {
    if (!isOpen) return null;

    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white rounded-xl p-6 w-full max-w-md mx-4"
        >
          <h3 className="text-lg font-semibold mb-4">{title}</h3>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Name <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={isEdit ? selectedUser?.name || '' : newUser.name}
                onChange={(e) => isEdit 
                  ? setSelectedUser(prev => ({ ...prev, name: e.target.value }))
                  : setNewUser(prev => ({ ...prev, name: e.target.value }))
                }
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="Enter full name"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Username <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={isEdit ? selectedUser?.username || '' : newUser.username}
                onChange={(e) => isEdit 
                  ? setSelectedUser(prev => ({ ...prev, username: e.target.value }))
                  : setNewUser(prev => ({ ...prev, username: e.target.value }))
                }
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="Enter username"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Email <span className="text-red-500">*</span>
              </label>
              <input
                type="email"
                value={isEdit ? selectedUser?.email || '' : newUser.email}
                onChange={(e) => isEdit 
                  ? setSelectedUser(prev => ({ ...prev, email: e.target.value }))
                  : setNewUser(prev => ({ ...prev, email: e.target.value }))
                }
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="Enter email address"
              />
            </div>

            {!isEdit && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Password <span className="text-red-500">*</span>
                </label>
                <input
                  type="password"
                  value={newUser.password}
                  onChange={(e) => setNewUser(prev => ({ ...prev, password: e.target.value }))}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Enter password"
                />
              </div>
            )}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Role</label>
              <select
                value={isEdit ? selectedUser?.role || '' : newUser.role}
                onChange={(e) => isEdit 
                  ? setSelectedUser(prev => ({ ...prev, role: e.target.value }))
                  : setNewUser(prev => ({ ...prev, role: e.target.value }))
                }
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="SALES_REP">Sales Representative</option>
                <option value="ANALYST">Analyst</option>
                <option value="ADMIN">Administrator</option>
              </select>
            </div>
          </div>
          <div className="flex justify-end space-x-3 mt-6">
            <button
              onClick={onClose}
              disabled={actionLoading}
              className="px-4 py-2 text-gray-600 border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50"
            >
              Cancel
            </button>
            <button
              onClick={onSave}
              disabled={actionLoading}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 flex items-center"
            >
              {actionLoading && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
              {isEdit ? 'Update' : 'Create'}
            </button>
          </div>
        </motion.div>
      </div>
    );
  };

  return (
    <div className="min-h-screen flex bg-gradient-to-br from-slate-50 via-blue-50/20 to-indigo-50/10">
      <Sidebar currentPath={location.pathname} />
      <div className="flex-1">
        <UserProfileHeader />
        <div className="flex-1 lg:ml-80">
          <div className="p-4 sm:p-6 lg:p-8">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-gradient-to-r from-blue-600 to-purple-700 text-white p-4 sm:p-6 lg:p-8 rounded-2xl sm:rounded-3xl shadow-2xl mb-6 sm:mb-8"
          >
            <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4 lg:gap-6">
              <div className="w-full lg:w-auto">
                <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-6 mb-2 sm:mb-4">
                  <button
                    onClick={() => navigate('/dashboard')}
                    className="flex items-center gap-2 bg-white/20 hover:bg-white/30 px-3 sm:px-4 py-2 rounded-lg transition-colors text-sm sm:text-base"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    <LayoutDashboard className="w-4 h-4" />
                    <span className="hidden sm:inline">Dashboard</span>
                  </button>
                  <div className="flex items-center">
                    <Users className="w-6 h-6 sm:w-8 sm:h-8 mr-2 sm:mr-3" />
                    <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold">User Management</h1>
                  </div>
                </div>
                <p className="text-sm sm:text-lg lg:text-xl opacity-90">Manage user accounts, roles, and permissions</p>
              </div>
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 sm:gap-3 w-full lg:w-auto">
                <button
                  onClick={() => fetchUsers(true)}
                  disabled={refreshing}
                  className="flex items-center justify-center px-3 sm:px-4 py-2 bg-white/20 text-white rounded-lg hover:bg-white/30 transition-colors disabled:opacity-50 text-sm sm:text-base"
                >
                  <RefreshCw className={`w-4 h-4 mr-2 ${refreshing ? 'animate-spin' : ''}`} />
                  Refresh
                </button>
                <button 
                  className="flex items-center justify-center px-3 sm:px-4 py-2 bg-white/20 text-white rounded-lg hover:bg-white/30 transition-colors text-sm sm:text-base"
                  onClick={() => alert('Export feature coming soon!')}
                >
                  <Download className="w-4 h-4 mr-2" />
                  Export
                </button>
              </div>
            </div>
          </motion.div>

          {/* Error Banner */}
          {error && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-6 flex items-center"
            >
              <AlertCircle className="w-5 h-5 text-yellow-600 mr-2" />
              <span className="text-yellow-800 text-sm">{error}</span>
            </motion.div>
          )}

          {/* Stats Cards */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6 mb-6 sm:mb-8">
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Total Users</p>
                  <p className="text-2xl font-bold text-gray-900 mt-1">{users.length}</p>
                </div>
                <div className="bg-blue-50 p-3 rounded-lg">
                  <Users className="w-6 h-6 text-blue-600" />
                </div>
              </div>
            </div>
            
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Sales Reps</p>
                  <p className="text-2xl font-bold text-gray-900 mt-1">
                    {users.filter(u => u.role === 'SALES_REP').length}
                  </p>
                </div>
                <div className="bg-green-50 p-3 rounded-lg">
                  <Users className="w-6 h-6 text-green-600" />
                </div>
              </div>
            </div>
            
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Administrators</p>
                  <p className="text-2xl font-bold text-gray-900 mt-1">
                    {users.filter(u => u.role === 'ADMIN').length}
                  </p>
                </div>
                <div className="bg-red-50 p-3 rounded-lg">
                  <Crown className="w-6 h-6 text-red-600" />
                </div>
              </div>
            </div>
            
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Analysts</p>
                  <p className="text-2xl font-bold text-gray-900 mt-1">
                    {users.filter(u => u.role === 'ANALYST').length}
                  </p>
                </div>
                <div className="bg-purple-50 p-3 rounded-lg">
                  <Shield className="w-6 h-6 text-purple-600" />
                </div>
              </div>
            </div>
          </div>

          {/* Filters and Search */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 mb-6">
            <div className="flex flex-col lg:flex-row gap-4 justify-between items-start lg:items-center">
              <div className="flex flex-col sm:flex-row gap-4 flex-1">
                <div className="relative flex-1 max-w-md">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search users by name, email, or username..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>
                
                <div className="flex gap-3">
                  <select
                    value={roleFilter}
                    onChange={(e) => setRoleFilter(e.target.value)}
                    className="border border-gray-300 rounded-lg px-3 py-2.5 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  >
                    <option value="all">All Roles</option>
                    <option value="ADMIN">Administrator</option>
                    <option value="SALES_REP">Sales Rep</option>
                    <option value="ANALYST">Analyst</option>
                  </select>
                  
                  {/* Page size selector (Show per page) */}
                  <div className="flex items-center">
                    <label className="text-sm text-gray-600 mr-2">Show:</label>
                    <select
                      value={pageSize}
                      onChange={(e) => handlePageSizeChange(Number(e.target.value))}
                      className="border border-gray-300 rounded-lg px-3 py-2 text-sm"
                    >
                      <option value={5}>5</option>
                      <option value={10}>10</option>
                      <option value={15}>15</option>
                      <option value={20}>20</option>
                      <option value={50}>50</option>
                    </select>
                  </div>
                </div>
              </div>
              
              <button
                onClick={() => setShowAddModal(true)}
                className="flex items-center px-4 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                <UserPlus className="w-4 h-4 mr-2" />
                Add User
              </button>
            </div>
          </div>

          {/* Users Table */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
            {loading ? (
              <div className="flex justify-center items-center py-12">
                <Loader2 className="w-8 h-8 animate-spin text-blue-600" />
              </div>
            ) : filteredUsers.length === 0 ? (
              <div className="text-center py-12">
                <Users className="w-12 h-12 mx-auto mb-4 text-gray-300" />
                <p className="text-lg font-medium text-gray-900 mb-2">No users found</p>
                <p className="text-gray-500 mb-6">
                  {searchTerm || roleFilter !== 'all' || statusFilter !== 'all' 
                    ? 'Try adjusting your search or filter terms' 
                    : 'Get started by adding your first user'}
                </p>
                <button
                  onClick={() => setShowAddModal(true)}
                  className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                  Add First User
                </button>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50 border-b border-gray-200">
                    <tr>
                      <th className="text-left p-4 font-semibold text-gray-700 text-sm uppercase tracking-wider">User</th>
                      <th className="text-left p-4 font-semibold text-gray-700 text-sm uppercase tracking-wider">Email</th>
                      <th className="text-left p-4 font-semibold text-gray-700 text-sm uppercase tracking-wider">Role</th>
                      <th className="text-left p-4 font-semibold text-gray-700 text-sm uppercase tracking-wider">Created</th>
                      <th className="text-left p-4 font-semibold text-gray-700 text-sm uppercase tracking-wider">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    <AnimatePresence>
                      {filteredUsers.map((user, index) => {
                        const RoleIcon = getRoleIcon(user.role);
                        return (
                          <motion.tr
                            key={user.id}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            transition={{ delay: index * 0.05 }}
                            className="hover:bg-gray-50 transition-colors group"
                          >
                            <td className="p-4">
                              <div className="flex items-center">
                                <div className="bg-gradient-to-r from-blue-500 to-purple-600 p-2 rounded-lg mr-3">
                                  <User className="w-5 h-5 text-white" />
                                </div>
                                <div>
                                  <p className="font-semibold text-gray-900">{user.name}</p>
                                  <p className="text-sm text-gray-500">@{user.username}</p>
                                </div>
                              </div>
                            </td>
                            <td className="p-4">
                              <div className="flex items-center text-sm text-gray-900">
                                <Mail className="w-4 h-4 mr-2 text-gray-400" />
                                {user.email}
                              </div>
                            </td>
                            <td className="p-4">
                              <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${getRoleColor(user.role)}`}>
                                <RoleIcon className="w-3 h-3 mr-1" />
                                {user.role}
                              </span>
                            </td>
                            <td className="p-4">
                              <div className="flex items-center text-sm text-gray-500">
                                <Calendar className="w-4 h-4 mr-2" />
                                {formatDate(user.createdAt)}
                              </div>
                            </td>
                            <td className="p-4">
                              <div className="flex items-center space-x-1">
                                <button
                                  onClick={() => {
                                    setSelectedUser(user);
                                    setShowEditModal(true);
                                  }}
                                  className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                                  title="Edit user"
                                >
                                  <Edit className="w-4 h-4" />
                                </button>

                                <button
                                  onClick={() => deleteUser(user.id, user.name)}
                                  disabled={actionLoading === `delete-${user.id}`}
                                  className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors disabled:opacity-50"
                                  title="Delete user"
                                >
                                  {actionLoading === `delete-${user.id}` ? (
                                    <Loader2 className="w-4 h-4 animate-spin" />
                                  ) : (
                                    <Trash2 className="w-4 h-4" />
                                  )}
                                </button>
                              </div>
                            </td>
                          </motion.tr>
                        );
                      })}
                    </AnimatePresence>
                  </tbody>
                </table>
              </div>
            )}
            
            {/* Pagination */}
            {totalPages > 1 && (
              <div className="flex flex-col sm:flex-row justify-between items-center p-6 border-t border-gray-200 gap-4 bg-gray-50">
                <div className="text-sm text-gray-700">
                  Showing {currentPage * pageSize + 1} to {Math.min((currentPage + 1) * pageSize, totalItems)} of {totalItems} users
                </div>

                <div className="flex items-center space-x-2">
                  <select
                    value={pageSize}
                    onChange={(e) => handlePageSizeChange(Number(e.target.value))}
                    className="border border-gray-300 rounded px-2 py-1 text-sm"
                  >
                    <option value={5}>5</option>
                    <option value={10}>10</option>
                    <option value={15}>15</option>
                    <option value={20}>20</option>
                    <option value={50}>50</option>
                  </select>

                  <div className="flex items-center space-x-2">
                    <motion.button
                      onClick={() => handlePageChange(Math.max(0, currentPage - 1))}
                      disabled={currentPage === 0}
                      className="flex items-center px-3 py-2 border border-gray-300 rounded-lg hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <ChevronLeft className="w-4 h-4 mr-1" />
                      Previous
                    </motion.button>

                    <div className="flex items-center space-x-1 mx-2">
                      {generatePageNumbers().map((pageNumber) => (
                        <button
                          key={pageNumber}
                          onClick={() => handlePageChange(pageNumber)}
                          className={`w-9 h-9 rounded-lg text-sm transition-colors ${
                            currentPage === pageNumber ? 'bg-blue-600 text-white shadow-sm' : 'text-gray-600 hover:bg-gray-100'
                          }`}
                        >
                          {pageNumber + 1}
                        </button>
                      ))}
                    </div>

                    <motion.button
                      onClick={() => handlePageChange(Math.min(totalPages - 1, currentPage + 1))}
                      disabled={currentPage >= totalPages - 1}
                      className="flex items-center px-3 py-2 border border-gray-300 rounded-lg hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      Next
                      <ChevronRight className="w-4 h-4 ml-1" />
                    </motion.button>
                  </div>
                </div>
              </div>
            )}
          </div>
          </div>
        </div>
      </div>

      {/* Add User Modal */}
      <UserModal
        isOpen={showAddModal}
        onClose={() => setShowAddModal(false)}
        title="Add New User"
        onSave={createUser}
      />

      {/* Edit User Modal */}
      <UserModal
        isOpen={showEditModal}
        onClose={() => {
          setShowEditModal(false);
          setSelectedUser(null);
        }}
        title="Edit User"
        user={selectedUser}
        onSave={updateUser}
        isEdit={true}
      />
    </div>
  );
};

export default UserManagement;