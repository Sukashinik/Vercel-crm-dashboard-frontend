import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { X, Save, Loader2, User, Calendar, FileText } from "lucide-react";
import API from "../services/api";

export default function InteractionForm({ onClose, onSuccess, editInteraction = null }) {
  const [formData, setFormData] = useState({
    type: "CALL",
    notes: "",
    timestamp: new Date().toISOString().slice(0, 16),
    customerId: "",
    userId: ""
  });
  const [customers, setCustomers] = useState([]);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [fetchLoading, setFetchLoading] = useState(true);

  const isEdit = Boolean(editInteraction);

  // Mock users data - remove API call completely
  const mockUsers = [
    { id: 201, name: "Jane Doe" },
    { id: 202, name: "John Smith" },
    { id: 203, name: "Tech Support" }
  ];

  const mockCustomers = [
    { id: 1, name: "Tony Stark" },
    { id: 2, name: "Bruce Wayne" },
    { id: 3, name: "Norman Osborn" },
    { id: 4, name: "Wile E. Coyote" }
  ];

  useEffect(() => {
    fetchDropdownData();
    
    if (editInteraction) {
      setFormData({
        type: editInteraction.type || "CALL",
        notes: editInteraction.notes || "",
        timestamp: editInteraction.timestamp ? new Date(editInteraction.timestamp).toISOString().slice(0, 16) : new Date().toISOString().slice(0, 16),
        customerId: editInteraction.customer?.id?.toString() || "",
        userId: editInteraction.user?.id?.toString() || ""
      });
    } else {
      // Set default user (current user) and get from localStorage or context
      const currentUser = JSON.parse(localStorage.getItem("user") || "{}");
      if (currentUser.id) {
        setFormData(prev => ({
          ...prev,
          userId: currentUser.id.toString()
        }));
      }
    }
  }, [editInteraction]);

  const fetchDropdownData = async () => {
    try {
      const token = localStorage.getItem("token");
      
      // Fetch customers only (since we have customers endpoint)
      try {
        const customersResponse = await API.get("/customers", {
          headers: { Authorization: `Bearer ${token}` }
        });
        setCustomers(customersResponse.data || []);
      } catch (customerError) {
        console.error("Error fetching customers:", customerError);
        // Fallback to mock customers if API fails
        setCustomers(mockCustomers);
      }

      // Use mock users directly - no API call
      setUsers(mockUsers);

    } catch (err) {
      console.error("Error fetching dropdown data:", err);
      // Use mock data if API fails
      setCustomers(mockCustomers);
      setUsers(mockUsers);
    } finally {
      setFetchLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const token = localStorage.getItem("token");
      
      if (isEdit) {
        // Update existing interaction
        const response = await API.put(`/interactions/${editInteraction.id}`, {
          type: formData.type,
          notes: formData.notes,
          timestamp: new Date(formData.timestamp).toISOString()
        }, {
          headers: { Authorization: `Bearer ${token}` }
        });
        
        onSuccess(response.data, 'updated');
      } else {
        // Create new interaction
        const response = await API.post(`/interactions?customerId=${formData.customerId}&userId=${formData.userId}`, {
          type: formData.type,
          notes: formData.notes,
          timestamp: new Date(formData.timestamp).toISOString()
        }, {
          headers: { Authorization: `Bearer ${token}` }
        });
        
        onSuccess(response.data, 'created');
      }
      
      onClose();
    } catch (err) {
      const errorMessage = err.response?.data?.message || "Failed to save interaction. Please try again.";
      setError(errorMessage);
      console.error("Save failed:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <motion.div 
        className="bg-white rounded-xl p-6 max-w-md w-full max-h-[90vh] overflow-y-auto"
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
      >
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-bold">
            {isEdit ? "Edit Interaction" : "Log New Interaction"}
          </h3>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {!isEdit && (
            <>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  <User className="w-4 h-4 inline mr-1" />
                  Customer *
                </label>
                <select
                  name="customerId"
                  value={formData.customerId}
                  onChange={handleChange}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  required
                  disabled={fetchLoading}
                >
                  <option value="">Select a customer</option>
                  {customers.map(customer => (
                    <option key={customer.id} value={customer.id}>
                      {customer.name}
                    </option>
                  ))}
                </select>
              </div>

        
            </>
          )}

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Interaction Type *
            </label>
            <select
              name="type"
              value={formData.type}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              required
            >
              <option value="CALL">Phone Call</option>
              <option value="EMAIL">Email</option>
              <option value="MEETING">Meeting</option>
              <option value="SUPPORT_TICKET">Support Ticket</option>
              <option value="DEMO">Product Demo</option>
              <option value="FOLLOW_UP">Follow Up</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              <Calendar className="w-4 h-4 inline mr-1" />
              Date & Time *
            </label>
            <input
              type="datetime-local"
              name="timestamp"
              value={formData.timestamp}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              <FileText className="w-4 h-4 inline mr-1" />
              Notes *
            </label>
            <textarea
              name="notes"
              value={formData.notes}
              onChange={handleChange}
              rows="4"
              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              placeholder="Enter detailed notes about the interaction..."
              required
            />
            <p className="text-xs text-gray-500 mt-1">
              Be specific about what was discussed, next steps, and any important details.
            </p>
          </div>

          {error && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-3">
              <p className="text-red-600 text-sm">{error}</p>
            </div>
          )}

          <div className="flex justify-end gap-3 mt-6 pt-4 border-t border-gray-200">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-gray-600 hover:text-gray-800 font-medium"
              disabled={loading}
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading || fetchLoading}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 flex items-center font-medium"
            >
              {loading ? (
                <Loader2 className="w-4 h-4 animate-spin mr-2" />
              ) : (
                <Save className="w-4 h-4 mr-2" />
              )}
              {isEdit ? "Update Interaction" : "Log Interaction"}
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  );
}