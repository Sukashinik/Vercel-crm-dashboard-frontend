// src/components/Interactions.js
import React, { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import Sidebar from "../components/Sidebar";
import { Activity, Search, Phone, Mail, Users, FileText, Loader2, Eye, Edit, Trash2, Plus, ArrowLeft, LayoutDashboard } from "lucide-react";
import API from "../services/api";
import InteractionForm from "./InteractionForm";

// Interaction Log Component (same as before)
const InteractionLog = ({ 
  type, 
  notes, 
  timestamp, 
  customer, 
  user, 
  onView, 
  onEdit, 
  onDelete,
  isDeleting 
}) => {
  let Icon = Activity;
  let color = "text-indigo-500";
  let bgColor = "bg-indigo-50";
  
  const displayType = type ? type.replace(/_/g, ' ').toLowerCase() : 'activity';

  if (type === "CALL") { 
    Icon = Phone; 
    color = "text-green-500";
    bgColor = "bg-green-50";
  }
  else if (type === "EMAIL") { 
    Icon = Mail; 
    color = "text-blue-500";
    bgColor = "bg-blue-50";
  }
  else if (type === "SUPPORT_TICKET") { 
    Icon = FileText; 
    color = "text-red-500";
    bgColor = "bg-red-50";
  }
  else if (type === "MEETING") { 
    Icon = Users; 
    color = "text-purple-500";
    bgColor = "bg-purple-50";
  }

  const customerName = customer?.name || "Unknown Customer";
  const userName = user?.name || "System";
  
  const formatDate = (isoString) => {
    try {
      const date = new Date(isoString);
      return date.toLocaleDateString("en-US", { 
        year: 'numeric', 
        month: 'short', 
        day: 'numeric', 
        hour: '2-digit', 
        minute: '2-digit' 
      });
    } catch {
      return 'N/A';
    }
  };
  
  const formattedDate = formatDate(timestamp);

  return (
    <motion.div
      className="p-4 bg-white rounded-xl shadow-sm border border-gray-100 mb-4 hover:shadow-lg transition-all hover:border-indigo-200 group"
      initial={{ x: -10, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 0.3 }}
      whileHover={{ x: 5 }}
    >
      <div className="flex justify-between items-start">
        <div className="flex items-center">
          <div className={`p-2 rounded-lg mr-3 ${bgColor}`}>
            <Icon className={`w-4 h-4 ${color}`} />
          </div>
          <div>
            <p className="text-base font-bold text-gray-900">
              {customerName}
            </p>
            <span className={`text-xs font-medium px-2 py-1 rounded-full capitalize ${bgColor} ${color}`}>
              {displayType}
            </span>
          </div>
        </div>
        <p className="text-xs text-gray-500">{formattedDate}</p>
      </div>
      <p className="text-sm text-gray-700 mt-3 pl-11">
        {notes || "No notes provided."}
      </p>
      <div className="flex justify-between items-center mt-3 pl-11">
        <p className="text-xs text-gray-500">
          Logged by <span className="font-medium text-gray-700">{userName}</span>
        </p>
        <div className="flex space-x-2 opacity-0 group-hover:opacity-100 transition-opacity">
          <button 
            className="text-xs text-indigo-600 hover:text-indigo-800 flex items-center"
            onClick={onView}
            title="View Details"
          >
            <Eye className="w-3 h-3 mr-1" />
            View
          </button>
          <button 
            className="text-xs text-green-600 hover:text-green-800 flex items-center"
            onClick={onEdit}
            title="Edit Interaction"
          >
            <Edit className="w-3 h-3 mr-1" />
            Edit
          </button>
          <button 
            className="text-xs text-red-600 hover:text-red-800 flex items-center disabled:opacity-50"
            onClick={onDelete}
            disabled={isDeleting}
            title="Delete Interaction"
          >
            {isDeleting ? (
              <Loader2 className="w-3 h-3 mr-1 animate-spin" />
            ) : (
              <Trash2 className="w-3 h-3 mr-1" />
            )}
            Delete
          </button>
        </div>
      </div>
    </motion.div>
  );
};

// Main Interactions Component
export default function Interactions({ loading: propLoading, onAddInteraction }) {
  const navigate = useNavigate();
  const location = useLocation();
  const [interactions, setInteractions] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [activeFilter, setActiveFilter] = useState("all");
  const [deleteLoading, setDeleteLoading] = useState(null);
  const [viewModal, setViewModal] = useState(null);
  const [editModal, setEditModal] = useState(null);
  const [createModal, setCreateModal] = useState(false);
  const [loading, setLoading] = useState(false);

  // Mock data for fallback
  const mockInteractions = [
    { id: 101, type: "CALL", notes: "Discussed Q4 contract renewal and budget forecast.", timestamp: "2025-10-10T10:30:00", customer: { id: 1, name: "Tony Stark" }, user: { id: 201, name: "Jane Doe" } },
    { id: 102, type: "EMAIL", notes: "Sent customized proposal documents and technical spec sheet.", timestamp: "2025-10-09T15:15:00", customer: { id: 2, name: "Bruce Wayne" }, user: { id: 202, name: "John Smith" } },
    { id: 103, type: "MEETING", notes: "Initial discovery meeting with new VP of Operations.", timestamp: "2025-10-08T09:00:00", customer: { id: 3, name: "Norman Osborn" }, user: { id: 201, name: "Jane Doe" } },
    { id: 104, type: "SUPPORT_TICKET", notes: "Resolved minor bug report; confirmed service stability.", timestamp: "2025-10-07T11:45:00", customer: { id: 4, name: "Wile E. Coyote" }, user: { id: 203, name: "Tech Support" } },
    { id: 105, type: "CALL", notes: "Follow-up regarding the Acme order shipment status.", timestamp: "2025-10-07T10:00:00", customer: { id: 4, name: "Wile E. Coyote" }, user: { id: 201, name: "Jane Doe" } },
  ];

  const fetchInteractions = React.useCallback(async () => {
    setLoading(true);
    try {
      const token = localStorage.getItem("token");
      console.log("Token exists:", !!token);
      if (!token) {
        console.warn("No token found, using mock data");
        setInteractions(mockInteractions);
        return;
      }
      const response = await API.get("/interactions", {
        headers: { Authorization: `Bearer ${token}` }
      });
      setInteractions(response.data);
    } catch (err) {
      console.warn("Interactions fetch failed, using mock data.", err);
      setInteractions(mockInteractions);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchInteractions();
  }, [fetchInteractions]);



  const handleCreate = () => {
    setCreateModal(true);
  };

  const handleSuccess = (interaction, action) => {
    if (action === 'created') {
      // Add new interaction to the beginning of the list
      setInteractions(prev => [interaction, ...prev]);
    } else if (action === 'updated') {
      // Update existing interaction
      setInteractions(prev => 
        prev.map(item => 
          item.id === interaction.id ? interaction : item
        )
      );
    }
    
    // Show success message
    alert(`Interaction ${action} successfully!`);
  };

  const handleView = (interaction) => {
    setViewModal(interaction);
  };

  const handleEdit = (interaction) => {
    setEditModal(interaction);
  };

  const handleDelete = async (interaction) => {
    if (!window.confirm(`Are you sure you want to delete this ${interaction.type.toLowerCase()} interaction?`)) {
      return;
    }

    setDeleteLoading(interaction.id);
    try {
      const token = localStorage.getItem("token");
      await API.delete(`/interactions/${interaction.id}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      
      // Remove from local state
      setInteractions(prev => prev.filter(i => i.id !== interaction.id));
      alert("Interaction deleted successfully!");
      
    } catch (err) {
      console.error("Delete failed:", err);
      alert("Failed to delete interaction. Please try again.");
    } finally {
      setDeleteLoading(null);
    }
  };

  const filteredInteractions = interactions.filter(interaction => {
    const matchesSearch = interaction.notes?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         interaction.type?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         interaction.customer?.name?.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = activeFilter === "all" || interaction.type?.toLowerCase() === activeFilter.toLowerCase();
    return matchesSearch && matchesFilter;
  });

  const displayLoading = loading || propLoading;

  // Check if this is being used as an embedded component (no sidebar needed)
  const isEmbedded = onAddInteraction !== undefined;

  if (isEmbedded) {
    return (
      <section id="interactions">
      {/* Modals for embedded version */}
      {createModal && (
        <InteractionForm
          onClose={() => setCreateModal(false)}
          onSuccess={(interaction) => handleSuccess(interaction, 'created')}
        />
      )}

      {editModal && (
        <InteractionForm
          editInteraction={editModal}
          onClose={() => setEditModal(null)}
          onSuccess={(interaction) => handleSuccess(interaction, 'updated')}
        />
      )}

      {viewModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <motion.div 
            className="bg-white rounded-xl p-6 max-w-md w-full"
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
          >
            <h3 className="text-lg font-bold mb-4">Interaction Details</h3>
            <div className="space-y-3">
              <div>
                <label className="text-sm font-medium text-gray-500">Customer</label>
                <p className="font-semibold">{viewModal.customer?.name}</p>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-500">Type</label>
                <p className="font-semibold capitalize">{viewModal.type?.toLowerCase().replace('_', ' ')}</p>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-500">Notes</label>
                <p className="mt-1 bg-gray-50 p-3 rounded-lg">{viewModal.notes}</p>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-500">Date & Time</label>
                <p>{new Date(viewModal.timestamp).toLocaleString()}</p>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-500">Logged By</label>
                <p>{viewModal.user?.name}</p>
              </div>
            </div>
            <div className="flex justify-end gap-3 mt-6">
              <button
                onClick={() => setViewModal(null)}
                className="px-4 py-2 text-gray-600 hover:text-gray-800 font-medium"
              >
                Close
              </button>
              <button
                onClick={() => {
                  handleEdit(viewModal);
                  setViewModal(null);
                }}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium"
              >
                Edit
              </button>
            </div>
          </motion.div>
        </div>
      )}

      {/* Header Section */}
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center mb-6">
        <div>
          <h2 className="text-3xl font-bold text-gray-900 mb-2">Customer Interactions</h2>
          <p className="text-gray-600">Track and manage all customer communications</p>
        </div>
        <div className="flex space-x-3 mt-4 lg:mt-0">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search interactions..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 w-64 transition"
            />
          </div>
          <motion.button 
            className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-5 py-2.5 rounded-lg font-semibold hover:from-blue-700 hover:to-purple-700 transition-all shadow-lg flex items-center"
            onClick={handleCreate}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Plus className="w-4 h-4 mr-2" /> 
            Log Interaction
          </motion.button>
        </div>
      </div>

      {/* Interaction Filters */}
      <div className="flex space-x-2 mb-6 overflow-x-auto pb-2">
        {["all", "call", "email", "meeting", "support_ticket"].map((filter) => (
          <button
            key={filter}
            className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition ${
              activeFilter === filter 
                ? "bg-blue-600 text-white shadow-sm" 
                : "bg-white text-gray-700 border border-gray-300 hover:bg-gray-50"
            }`}
            onClick={() => setActiveFilter(filter)}
          >
            {filter === "all" ? "All Activities" : filter.replace('_', ' ').toUpperCase()}
          </button>
        ))}
      </div>

      {/* Stats Summary */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <div className="bg-white p-4 rounded-lg border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Interactions</p>
              <p className="text-2xl font-bold text-gray-900">{interactions.length}</p>
            </div>
            <Activity className="w-8 h-8 text-blue-600" />
          </div>
        </div>
        <div className="bg-white p-4 rounded-lg border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Calls</p>
              <p className="text-2xl font-bold text-gray-900">
                {interactions.filter(i => i.type === 'CALL').length}
              </p>
            </div>
            <Phone className="w-8 h-8 text-green-600" />
          </div>
        </div>
        <div className="bg-white p-4 rounded-lg border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Emails</p>
              <p className="text-2xl font-bold text-gray-900">
                {interactions.filter(i => i.type === 'EMAIL').length}
              </p>
            </div>
            <Mail className="w-8 h-8 text-blue-600" />
          </div>
        </div>
        <div className="bg-white p-4 rounded-lg border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Meetings</p>
              <p className="text-2xl font-bold text-gray-900">
                {interactions.filter(i => i.type === 'MEETING').length}
              </p>
            </div>
            <Users className="w-8 h-8 text-purple-600" />
          </div>
        </div>
      </div>

      {/* Interactions List */}
      {displayLoading ? (
        <div className="bg-white rounded-2xl shadow-lg p-8 flex items-center justify-center">
          <div className="text-center">
            <Loader2 className="w-8 h-8 animate-spin text-blue-600 mx-auto mb-4" />
            <p className="text-gray-500">Loading interactions...</p>
          </div>
        </div>
      ) : filteredInteractions.length === 0 ? (
        <div className="bg-white rounded-2xl shadow-lg p-8 text-center">
          <Activity className="w-12 h-12 text-gray-300 mx-auto mb-4" />
          <p className="text-gray-500 text-lg mb-2">
            {searchTerm || activeFilter !== "all" 
              ? "No interactions match your search criteria" 
              : "No interactions yet"}
          </p>
          <p className="text-gray-400 text-sm mb-4">
            {searchTerm || activeFilter !== "all" 
              ? "Try adjusting your search or filter terms" 
              : "Get started by logging your first customer interaction"}
          </p>
          {!searchTerm && activeFilter === "all" && (
            <motion.button
              onClick={handleCreate}
              className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Plus className="w-4 h-4 mr-2 inline" />
              Log First Interaction
            </motion.button>
          )}
        </div>
      ) : (
        <div className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100 space-y-4 max-h-[600px] overflow-y-auto">
          <div className="flex justify-between items-center mb-4">
            <p className="text-sm text-gray-500">
              Showing {filteredInteractions.length} of {interactions.length} interactions
            </p>
            <button
              onClick={handleCreate}
              className="text-sm text-blue-600 hover:text-blue-800 font-medium flex items-center"
            >
              <Plus className="w-4 h-4 mr-1" />
              Add New
            </button>
          </div>
          
          {filteredInteractions.map((interaction) => (
            <InteractionLog
              key={interaction.id}
              type={interaction.type}
              notes={interaction.notes}
              timestamp={interaction.timestamp}
              customer={interaction.customer}
              user={interaction.user}
              onView={() => handleView(interaction)}
              onEdit={() => handleEdit(interaction)}
              onDelete={() => handleDelete(interaction)}
              isDeleting={deleteLoading === interaction.id}
            />
          ))}
        </div>
      )}
    </section>
    );
  }

  return (
    <div className="min-h-screen flex bg-gradient-to-br from-gray-50 via-blue-50/30 to-indigo-50/20">
      <Sidebar currentPath={location.pathname} />
      <div className="flex-1 lg:ml-80">
        <div className="p-4 sm:p-6">
        <section id="interactions">
          {/* Create Modal */}
          {createModal && (
            <InteractionForm
              onClose={() => setCreateModal(false)}
              onSuccess={(interaction) => handleSuccess(interaction, 'created')}
            />
          )}

          {/* Edit Modal */}
          {editModal && (
            <InteractionForm
              editInteraction={editModal}
              onClose={() => setEditModal(null)}
              onSuccess={(interaction) => handleSuccess(interaction, 'updated')}
            />
          )}

          {/* View Modal */}
          {viewModal && (
            <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
              <motion.div 
                className="bg-white rounded-xl p-6 max-w-md w-full"
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
              >
                <h3 className="text-lg font-bold mb-4">Interaction Details</h3>
                <div className="space-y-3">
                  <div>
                    <label className="text-sm font-medium text-gray-500">Customer</label>
                    <p className="font-semibold">{viewModal.customer?.name}</p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-500">Type</label>
                    <p className="font-semibold capitalize">{viewModal.type?.toLowerCase().replace('_', ' ')}</p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-500">Notes</label>
                    <p className="mt-1 bg-gray-50 p-3 rounded-lg">{viewModal.notes}</p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-500">Date & Time</label>
                    <p>{new Date(viewModal.timestamp).toLocaleString()}</p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-500">Logged By</label>
                    <p>{viewModal.user?.name}</p>
                  </div>
                </div>
                <div className="flex justify-end gap-3 mt-6">
                  <button
                    onClick={() => setViewModal(null)}
                    className="px-4 py-2 text-gray-600 hover:text-gray-800 font-medium"
                  >
                    Close
                  </button>
                  <button
                    onClick={() => {
                      handleEdit(viewModal);
                      setViewModal(null);
                    }}
                    className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium"
                  >
                    Edit
                  </button>
                </div>
              </motion.div>
            </div>
          )}

          {/* Header Section */}
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center mb-6">
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 mb-4 lg:mb-0 w-full lg:w-auto">
              <button
                onClick={() => navigate('/dashboard')}
                className="flex items-center gap-2 px-3 sm:px-4 py-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors text-sm sm:text-base"
              >
                <ArrowLeft className="w-4 h-4" />
                <LayoutDashboard className="w-4 h-4" />
                <span className="font-medium hidden sm:inline">Back to Dashboard</span>
                <span className="font-medium sm:hidden">Dashboard</span>
              </button>
              <div>
                <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900 mb-1 sm:mb-2">Customer Interactions</h2>
                <p className="text-sm sm:text-base text-gray-600">Track and manage all customer communications</p>
              </div>
            </div>
            <div className="flex flex-col sm:flex-row gap-2 sm:gap-3 w-full lg:w-auto">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search interactions..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 w-64 transition"
                />
              </div>
              <motion.button 
                className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-5 py-2.5 rounded-lg font-semibold hover:from-blue-700 hover:to-purple-700 transition-all shadow-lg flex items-center"
                onClick={handleCreate}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Plus className="w-4 h-4 mr-2" /> 
                Log Interaction
              </motion.button>
            </div>
          </div>

          {/* Interaction Filters */}
          <div className="flex space-x-2 mb-6 overflow-x-auto pb-2">
            {["all", "call", "email", "meeting", "support_ticket"].map((filter) => (
              <button
                key={filter}
                className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition ${
                  activeFilter === filter 
                    ? "bg-blue-600 text-white shadow-sm" 
                    : "bg-white text-gray-700 border border-gray-300 hover:bg-gray-50"
                }`}
                onClick={() => setActiveFilter(filter)}
              >
                {filter === "all" ? "All Activities" : filter.replace('_', ' ').toUpperCase()}
              </button>
            ))}
          </div>

          {/* Stats Summary */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-6">
            <div className="bg-white p-4 rounded-lg border border-gray-200">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Total Interactions</p>
                  <p className="text-2xl font-bold text-gray-900">{interactions.length}</p>
                </div>
                <Activity className="w-8 h-8 text-blue-600" />
              </div>
            </div>
            <div className="bg-white p-4 rounded-lg border border-gray-200">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Calls</p>
                  <p className="text-2xl font-bold text-gray-900">
                    {interactions.filter(i => i.type === 'CALL').length}
                  </p>
                </div>
                <Phone className="w-8 h-8 text-green-600" />
              </div>
            </div>
            <div className="bg-white p-4 rounded-lg border border-gray-200">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Emails</p>
                  <p className="text-2xl font-bold text-gray-900">
                    {interactions.filter(i => i.type === 'EMAIL').length}
                  </p>
                </div>
                <Mail className="w-8 h-8 text-blue-600" />
              </div>
            </div>
            <div className="bg-white p-4 rounded-lg border border-gray-200">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Meetings</p>
                  <p className="text-2xl font-bold text-gray-900">
                    {interactions.filter(i => i.type === 'MEETING').length}
                  </p>
                </div>
                <Users className="w-8 h-8 text-purple-600" />
              </div>
            </div>
          </div>

          {/* Interactions List */}
          {displayLoading ? (
            <div className="bg-white rounded-2xl shadow-lg p-8 flex items-center justify-center">
              <div className="text-center">
                <Loader2 className="w-8 h-8 animate-spin text-blue-600 mx-auto mb-4" />
                <p className="text-gray-500">Loading interactions...</p>
              </div>
            </div>
          ) : filteredInteractions.length === 0 ? (
            <div className="bg-white rounded-2xl shadow-lg p-8 text-center">
              <Activity className="w-12 h-12 text-gray-300 mx-auto mb-4" />
              <p className="text-gray-500 text-lg mb-2">
                {searchTerm || activeFilter !== "all" 
                  ? "No interactions match your search criteria" 
                  : "No interactions yet"}
              </p>
              <p className="text-gray-400 text-sm mb-4">
                {searchTerm || activeFilter !== "all" 
                  ? "Try adjusting your search or filter terms" 
                  : "Get started by logging your first customer interaction"}
              </p>
              {!searchTerm && activeFilter === "all" && (
                <motion.button
                  onClick={handleCreate}
                  className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Plus className="w-4 h-4 mr-2 inline" />
                  Log First Interaction
                </motion.button>
              )}
            </div>
          ) : (
            <div className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100 space-y-4 max-h-[600px] overflow-y-auto">
              <div className="flex justify-between items-center mb-4">
                <p className="text-sm text-gray-500">
                  Showing {filteredInteractions.length} of {interactions.length} interactions
                </p>
                <button
                  onClick={handleCreate}
                  className="text-sm text-blue-600 hover:text-blue-800 font-medium flex items-center"
                >
                  <Plus className="w-4 h-4 mr-1" />
                  Add New
                </button>
              </div>
              
              {filteredInteractions.map((interaction) => (
                <InteractionLog
                  key={interaction.id}
                  type={interaction.type}
                  notes={interaction.notes}
                  timestamp={interaction.timestamp}
                  customer={interaction.customer}
                  user={interaction.user}
                  onView={() => handleView(interaction)}
                  onEdit={() => handleEdit(interaction)}
                  onDelete={() => handleDelete(interaction)}
                  isDeleting={deleteLoading === interaction.id}
                />
              ))}
            </div>
          )}
        </section>
        </div>
      </div>
    </div>
  );
}