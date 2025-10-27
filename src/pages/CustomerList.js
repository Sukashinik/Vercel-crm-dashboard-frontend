import React, { useEffect, useState } from "react";
import { getPaginatedCustomers, deleteCustomer } from "../services/customerService";
import { useNavigate, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import Sidebar from "../components/Sidebar";
import { 
  Plus, 
  Search, 
  Edit, 
  Trash2, 
  Users, 
  ChevronLeft, 
  ChevronRight, 
  Loader2, 
  ArrowLeft, 
  Download,
  Eye,
  Mail,
  Phone,
  Building,
  User,
  Calendar,
  LayoutDashboard
} from "lucide-react";

export default function CustomerList() {
  const [customers, setCustomers] = useState([]);
  const [page, setPage] = useState(0);
  const [size, setSize] = useState(10);
  const [totalPages, setTotalPages] = useState(0);
  const [totalElements, setTotalElements] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [deleteLoading, setDeleteLoading] = useState(null);
  const [statusFilter, setStatusFilter] = useState("all");
  const [sortBy, setSortBy] = useState("name");

  const navigate = useNavigate();
  const location = useLocation();

  const fetchCustomers = React.useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const response = await getPaginatedCustomers(page, size);
      console.log("API Response:", response.data);
      
      // Handle direct Page object response from Spring Boot
      if (response.data.content) {
        setCustomers(response.data.content);
        setTotalPages(response.data.totalPages);
        setTotalElements(response.data.totalElements);
      } else {
        // Fallback if response structure is different
        setCustomers(Array.isArray(response.data) ? response.data : []);
        setTotalPages(1);
        setTotalElements(Array.isArray(response.data) ? response.data.length : 0);
      }
    } catch (err) {
      console.error("Error fetching customers:", err);
      console.error("Error details:", err.response?.data);
      setError(`Failed to load customers: ${err.response?.data?.message || err.message}`);
    } finally {
      setLoading(false);
    }
  }, [page, size]);

  useEffect(() => {
    fetchCustomers();
  }, [fetchCustomers]);



  const handleDelete = async (id, name) => {
    if (!window.confirm(`Are you sure you want to delete ${name}? This action cannot be undone.`)) {
      return;
    }

    setDeleteLoading(id);
    try {
      await deleteCustomer(id);
      if (customers.length === 1 && page > 0) {
        setPage(page - 1);
      } else {
        fetchCustomers();
      }
    } catch (err) {
      console.error("Delete failed:", err);
      alert("Failed to delete customer. Please try again.");
    } finally {
      setDeleteLoading(null);
    }
  };

  const handlePageChange = (newPage) => {
    setPage(newPage);
  };

  const generatePageNumbers = () => {
    const pages = [];
    const maxVisiblePages = 5;
    
    let startPage = Math.max(0, page - Math.floor(maxVisiblePages / 2));
    let endPage = Math.min(totalPages - 1, startPage + maxVisiblePages - 1);
    
    if (endPage - startPage + 1 < maxVisiblePages) {
      startPage = Math.max(0, endPage - maxVisiblePages + 1);
    }
    
    for (let i = startPage; i <= endPage; i++) {
      pages.push(i);
    }
    
    return pages;
  };

  const handleBackToDashboard = () => {
    navigate("/dashboard");
  };

  const getStatusColor = (status) => {
    switch (status?.toLowerCase()) {
      case 'vip': return { bg: 'bg-purple-500', text: 'text-purple-700', light: 'bg-purple-50' };
      case 'active': return { bg: 'bg-green-500', text: 'text-green-700', light: 'bg-green-50' };
      case 'at risk': return { bg: 'bg-yellow-500', text: 'text-yellow-700', light: 'bg-yellow-50' };
      case 'inactive': return { bg: 'bg-red-500', text: 'text-red-700', light: 'bg-red-50' };
      default: return { bg: 'bg-gray-500', text: 'text-gray-700', light: 'bg-gray-50' };
    }
  };

  const filteredCustomers = customers.filter(customer => {
    const matchesSearch = 
      customer.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      customer.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      customer.company?.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = statusFilter === "all" || customer.status?.toLowerCase() === statusFilter;
    
    return matchesSearch && matchesStatus;
  });

  // Sort customers
  const sortedCustomers = [...filteredCustomers].sort((a, b) => {
    switch (sortBy) {
      case 'name':
        return (a.name || '').localeCompare(b.name || '');
      case 'company':
        return (a.company || '').localeCompare(b.company || '');
      case 'status':
        return (a.status || '').localeCompare(b.status || '');
      default:
        return 0;
    }
  });

  const StatusBadge = ({ status }) => {
    const colors = getStatusColor(status);
    return (
      <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${colors.light} ${colors.text}`}>
        <span className={`w-2 h-2 rounded-full mr-2 ${colors.bg}`}></span>
        {status || 'Unknown'}
      </span>
    );
  };

  return (
    <div className="min-h-screen flex bg-gradient-to-br from-gray-50 via-blue-50/30 to-indigo-50/20">
      <Sidebar currentPath={location.pathname} />
      <div className="flex-1 lg:ml-80">
        <div className="p-4 sm:p-6">
          <div className="max-w-7xl mx-auto">
            {/* Header */}
            <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center mb-6 sm:mb-8">
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 mb-4 lg:mb-0 w-full lg:w-auto">
                <motion.button
                  onClick={handleBackToDashboard}
                  className="flex items-center px-3 sm:px-4 py-2 bg-white text-gray-700 border border-gray-200 rounded-lg hover:bg-gray-50 transition-all shadow-sm hover:shadow-md text-sm sm:text-base"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <ArrowLeft className="w-4 h-4 mr-1 sm:mr-2" />
                  <LayoutDashboard className="w-4 h-4 mr-1 sm:mr-2" />
                  <span className="hidden sm:inline">Dashboard</span>
                </motion.button>
                <div>
                  <h1 className="text-xl sm:text-2xl font-bold text-gray-900">Customer Management</h1>
                  <p className="text-gray-600 text-xs sm:text-sm">Manage your customer relationships and information</p>
                </div>
              </div>
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 sm:gap-3 w-full lg:w-auto">
                <motion.button
                  className="flex items-center justify-center px-3 sm:px-4 py-2 bg-white text-gray-700 border border-gray-200 rounded-lg hover:bg-gray-50 transition-all shadow-sm text-sm sm:text-base"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <Download className="w-4 h-4 mr-1 sm:mr-2" />
                  Export
                </motion.button>
                <motion.button
                  onClick={() => navigate("/customers/new")}
                  className="flex items-center justify-center px-3 sm:px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all shadow-sm hover:shadow-md text-sm sm:text-base"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <Plus className="w-4 h-4 mr-1 sm:mr-2" />
                  <span className="hidden sm:inline">Add Customer</span>
                  <span className="sm:hidden">Add</span>
                </motion.button>
              </div>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6 mb-6 sm:mb-8">
              <div className="bg-white rounded-lg sm:rounded-xl p-4 sm:p-6 shadow-sm border border-gray-100">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs sm:text-sm font-medium text-gray-600">Total</p>
                    <p className="text-lg sm:text-2xl font-bold text-gray-900 mt-1">{totalElements}</p>
                  </div>
                  <div className="bg-blue-50 p-2 sm:p-3 rounded-lg">
                    <Users className="w-4 h-4 sm:w-6 sm:h-6 text-blue-600" />
                  </div>
                </div>
              </div>
              
              <div className="bg-white rounded-lg sm:rounded-xl p-4 sm:p-6 shadow-sm border border-gray-100">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs sm:text-sm font-medium text-gray-600">Active</p>
                    <p className="text-lg sm:text-2xl font-bold text-gray-900 mt-1">
                      {customers.filter(c => c.status === 'Active').length}
                    </p>
                  </div>
                  <div className="bg-green-50 p-2 sm:p-3 rounded-lg">
                    <User className="w-4 h-4 sm:w-6 sm:h-6 text-green-600" />
                  </div>
                </div>
              </div>
              
              <div className="bg-white rounded-lg sm:rounded-xl p-4 sm:p-6 shadow-sm border border-gray-100">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs sm:text-sm font-medium text-gray-600">VIP</p>
                    <p className="text-lg sm:text-2xl font-bold text-gray-900 mt-1">
                      {customers.filter(c => c.status === 'VIP').length}
                    </p>
                  </div>
                  <div className="bg-purple-50 p-2 sm:p-3 rounded-lg">
                    <User className="w-4 h-4 sm:w-6 sm:h-6 text-purple-600" />
                  </div>
                </div>
              </div>
              
              <div className="bg-white rounded-lg sm:rounded-xl p-4 sm:p-6 shadow-sm border border-gray-100">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs sm:text-sm font-medium text-gray-600">At Risk</p>
                    <p className="text-lg sm:text-2xl font-bold text-gray-900 mt-1">
                      {customers.filter(c => c.status === 'At Risk').length}
                    </p>
                  </div>
                  <div className="bg-yellow-50 p-2 sm:p-3 rounded-lg">
                    <User className="w-4 h-4 sm:w-6 sm:h-6 text-yellow-600" />
                  </div>
                </div>
              </div>
            </div>

            {/* Filters and Search */}
            <div className="bg-white rounded-lg sm:rounded-xl shadow-sm border border-gray-100 p-4 sm:p-6 mb-6">
              <div className="flex flex-col lg:flex-row gap-4 justify-between items-start lg:items-center">
                <div className="flex flex-col sm:flex-row gap-4 flex-1 w-full">
                  <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input
                      type="text"
                      placeholder="Search customers..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all text-sm sm:text-base"
                    />
                  </div>
                  
                  <div className="flex flex-col sm:flex-row gap-2 sm:gap-3">
                    <select
                      value={statusFilter}
                      onChange={(e) => setStatusFilter(e.target.value)}
                      className="border border-gray-300 rounded-lg px-3 py-2.5 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm sm:text-base"
                    >
                      <option value="all">All Status</option>
                      <option value="active">Active</option>
                      <option value="vip">VIP</option>
                      <option value="at risk">At Risk</option>
                      <option value="inactive">Inactive</option>
                    </select>

                    <select
                      value={sortBy}
                      onChange={(e) => setSortBy(e.target.value)}
                      className="border border-gray-300 rounded-lg px-3 py-2.5 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm sm:text-base"
                    >
                      <option value="name">Sort by Name</option>
                      <option value="company">Sort by Company</option>
                      <option value="status">Sort by Status</option>
                    </select>
                  </div>
                </div>
                
                <div className="flex items-center gap-2 w-full sm:w-auto">
                  <label className="text-xs sm:text-sm text-gray-600 whitespace-nowrap">Show:</label>
                  <select
                    value={size}
                    onChange={(e) => {
                      setSize(Number(e.target.value));
                      setPage(0);
                    }}
                    className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm sm:text-base flex-1 sm:flex-none"
                  >
                    <option value={5}>5</option>
                    <option value={10}>10</option>
                    <option value={20}>20</option>
                    <option value={50}>50</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Customers Table */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
              {loading ? (
                <div className="flex justify-center items-center py-12">
                  <Loader2 className="w-8 h-8 animate-spin text-blue-600" />
                </div>
              ) : error ? (
                <div className="text-center py-12">
                  <Users className="w-12 h-12 mx-auto mb-4 text-gray-300" />
                  <p className="text-lg font-medium text-gray-900 mb-2">Failed to load customers</p>
                  <p className="text-gray-500 mb-6">{error}</p>
                  <div className="flex justify-center gap-3">
                    <button
                      onClick={fetchCustomers}
                      className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                    >
                      Try Again
                    </button>
                    <button
                      onClick={handleBackToDashboard}
                      className="px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors"
                    >
                      Back to Dashboard
                    </button>
                  </div>
                </div>
              ) : sortedCustomers.length === 0 ? (
                <div className="text-center py-12">
                  <Users className="w-12 h-12 mx-auto mb-4 text-gray-300" />
                  <p className="text-lg font-medium text-gray-900 mb-2">
                    {searchTerm || statusFilter !== "all" ? "No customers found" : "No customers yet"}
                  </p>
                  <p className="text-gray-500 mb-6">
                    {searchTerm || statusFilter !== "all" 
                      ? "Try adjusting your search or filter terms" 
                      : "Get started by adding your first customer"}
                  </p>
                  {!searchTerm && statusFilter === "all" && (
                    <motion.button
                      onClick={() => navigate("/customers/new")}
                      className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      Add Your First Customer
                    </motion.button>
                  )}
                </div>
              ) : (
                <>
                  <div className="overflow-x-auto">
                    <table className="w-full min-w-[800px]">
                      <thead className="bg-gray-50 border-b border-gray-200">
                        <tr>
                          <th className="text-left p-3 sm:p-4 font-semibold text-gray-700 text-xs sm:text-sm uppercase tracking-wider">Customer</th>
                          <th className="text-left p-3 sm:p-4 font-semibold text-gray-700 text-xs sm:text-sm uppercase tracking-wider hidden sm:table-cell">Contact</th>
                          <th className="text-left p-3 sm:p-4 font-semibold text-gray-700 text-xs sm:text-sm uppercase tracking-wider hidden md:table-cell">Company</th>
                          <th className="text-left p-3 sm:p-4 font-semibold text-gray-700 text-xs sm:text-sm uppercase tracking-wider">Status</th>
                          <th className="text-left p-3 sm:p-4 font-semibold text-gray-700 text-xs sm:text-sm uppercase tracking-wider">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-200">
                        <AnimatePresence>
                          {sortedCustomers.map((customer, index) => (
                            <motion.tr
                              key={customer.id}
                              initial={{ opacity: 0, y: 10 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={{ opacity: 0, y: -10 }}
                              transition={{ delay: index * 0.05 }}
                              className="hover:bg-gray-50 transition-colors group"
                            >
                              <td className="p-3 sm:p-4">
                                <div className="flex items-center">
                                  <div className="bg-gradient-to-r from-blue-500 to-purple-600 p-1.5 sm:p-2 rounded-lg mr-2 sm:mr-3">
                                    <User className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
                                  </div>
                                  <div>
                                    <p className="font-semibold text-gray-900 group-hover:text-blue-600 transition-colors text-sm sm:text-base">
                                      {customer.name}
                                    </p>
                                    <p className="text-xs sm:text-sm text-gray-500">ID: {customer.id}</p>
                                    {/* Show contact info on mobile when contact column is hidden */}
                                    <div className="sm:hidden mt-1">
                                      <p className="text-xs text-gray-600">{customer.email}</p>
                                    </div>
                                  </div>
                                </div>
                              </td>
                              <td className="p-3 sm:p-4 hidden sm:table-cell">
                                <div className="space-y-1">
                                  <div className="flex items-center text-sm text-gray-900">
                                    <Mail className="w-4 h-4 mr-2 text-gray-400" />
                                    <span className="truncate">{customer.email}</span>
                                  </div>
                                  {customer.phone && (
                                    <div className="flex items-center text-sm text-gray-500">
                                      <Phone className="w-4 h-4 mr-2 text-gray-400" />
                                      {customer.phone}
                                    </div>
                                  )}
                                </div>
                              </td>
                              <td className="p-3 sm:p-4 hidden md:table-cell">
                                {customer.company ? (
                                  <div className="flex items-center text-gray-700">
                                    <Building className="w-4 h-4 mr-2 text-gray-400" />
                                    <span className="truncate">{customer.company}</span>
                                  </div>
                                ) : (
                                  <span className="text-gray-400">No company</span>
                                )}
                              </td>
                              <td className="p-3 sm:p-4">
                                <StatusBadge status={customer.status} />
                              </td>
                              <td className="p-3 sm:p-4">
                                <div className="flex items-center space-x-0.5 sm:space-x-1">
                                  <motion.button
                                    onClick={() => navigate(`/customers/${customer.id}`)}
                                    className="p-1.5 sm:p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                                    whileHover={{ scale: 1.1 }}
                                    whileTap={{ scale: 0.9 }}
                                    title="View customer"
                                  >
                                    <Eye className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                                  </motion.button>
                                  <motion.button
                                    onClick={() => navigate(`/customers/${customer.id}`)}
                                    className="p-1.5 sm:p-2 text-gray-400 hover:text-green-600 hover:bg-green-50 rounded-lg transition-colors"
                                    whileHover={{ scale: 1.1 }}
                                    whileTap={{ scale: 0.9 }}
                                    title="Edit customer"
                                  >
                                    <Edit className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                                  </motion.button>
                                  <motion.button
                                    onClick={() => handleDelete(customer.id, customer.name)}
                                    disabled={deleteLoading === customer.id}
                                    className="p-1.5 sm:p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors disabled:opacity-50"
                                    whileHover={{ scale: 1.1 }}
                                    whileTap={{ scale: 0.9 }}
                                    title="Delete customer"
                                  >
                                    {deleteLoading === customer.id ? (
                                      <Loader2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 animate-spin" />
                                    ) : (
                                      <Trash2 className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                                    )}
                                  </motion.button>
                                </div>
                              </td>
                            </motion.tr>
                          ))}
                        </AnimatePresence>
                      </tbody>
                    </table>
                  </div>

                  {/* Pagination */}
                  {totalPages > 1 && (
                    <div className="flex flex-col sm:flex-row justify-between items-center p-6 border-t border-gray-200 gap-4">
                      <div className="text-sm text-gray-500">
                        Showing {Math.min(size, sortedCustomers.length)} of {totalElements} customers
                      </div>
                      <div className="flex items-center space-x-2">
                        <motion.button
                          onClick={() => handlePageChange(Math.max(0, page - 1))}
                          disabled={page === 0}
                          className="flex items-center px-3 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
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
                              className={`w-8 h-8 rounded-lg text-sm transition-colors ${
                                page === pageNumber
                                  ? "bg-blue-600 text-white shadow-sm"
                                  : "text-gray-600 hover:bg-gray-100"
                              }`}
                            >
                              {pageNumber + 1}
                            </button>
                          ))}
                        </div>

                        <motion.button
                          onClick={() => handlePageChange(Math.min(totalPages - 1, page + 1))}
                          disabled={page >= totalPages - 1}
                          className="flex items-center px-3 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                        >
                          Next
                          <ChevronRight className="w-4 h-4 ml-1" />
                        </motion.button>
                      </div>
                    </div>
                  )}
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}