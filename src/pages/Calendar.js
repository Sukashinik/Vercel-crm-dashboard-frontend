import React, { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import Sidebar from "../components/Sidebar";
import {
  ChevronLeft,
  ChevronRight,
  Plus,
  Users,
  Phone,
  Clock,
  Calendar as CalendarIcon,
  X,
  Edit,
  Trash2,
  User,
  Loader2,
  ArrowLeft,
  LayoutDashboard,
  MapPin,
  MoreVertical,
  CheckCircle,
  AlertCircle,
  RefreshCw
} from "lucide-react";
import API from "../services/api";

const eventTypes = [
  { value: "MEETING", label: "Meeting", icon: Users, color: "bg-blue-500", bgColor: "bg-blue-50", textColor: "text-blue-700" },
  { value: "CALL", label: "Call", icon: Phone, color: "bg-green-500", bgColor: "bg-green-50", textColor: "text-green-700" },
  { value: "APPOINTMENT", label: "Appointment", icon: CalendarIcon, color: "bg-purple-500", bgColor: "bg-purple-50", textColor: "text-purple-700" }
];

const statusOptions = [
  { value: "CONFIRMED", label: "Confirmed", color: "bg-green-100 text-green-800", icon: CheckCircle },
  { value: "PENDING", label: "Pending", color: "bg-yellow-100 text-yellow-800", icon: AlertCircle },
  { value: "CANCELLED", label: "Cancelled", color: "bg-red-100 text-red-800", icon: X }
];

const CalendarHeader = ({ currentMonth, onPrevMonth, onNextMonth, onAddEvent, navigate }) => {
  const monthYear = currentMonth.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
  
  return (
    <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center mb-6 p-4 sm:p-6 bg-white rounded-2xl shadow-sm border border-gray-100 gap-4">
      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 w-full lg:w-auto">
        <button
          onClick={() => navigate('/dashboard')}
          className="flex items-center gap-2 px-4 py-2.5 text-gray-600 hover:text-gray-900 hover:bg-gray-50 rounded-xl transition-all duration-200 text-sm font-medium border border-gray-200 hover:border-gray-300"
        >
          <ArrowLeft className="w-4 h-4" />
          <LayoutDashboard className="w-4 h-4" />
          <span className="font-medium">Dashboard</span>
        </button>
        
        <div className="flex items-center gap-4">
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">Calendar</h1>
          <div className="flex items-center gap-2 bg-gray-50 rounded-xl p-1 border border-gray-200">
            <button 
              onClick={onPrevMonth}
              className="p-2 hover:bg-white rounded-lg transition-all duration-200 hover:shadow-sm"
            >
              <ChevronLeft className="w-4 h-4 text-gray-600" />
            </button>
            <span className="text-lg font-semibold text-gray-800 min-w-[150px] text-center px-4 py-1">
              {monthYear}
            </span>
            <button 
              onClick={onNextMonth}
              className="p-2 hover:bg-white rounded-lg transition-all duration-200 hover:shadow-sm"
            >
              <ChevronRight className="w-4 h-4 text-gray-600" />
            </button>
          </div>
        </div>
      </div>
      
      <motion.button
        onClick={onAddEvent}
        className="bg-gradient-to-r from-blue-500 to-blue-600 text-white px-6 py-3 rounded-xl hover:from-blue-600 hover:to-blue-700 transition-all duration-200 flex items-center justify-center text-sm font-semibold shadow-lg hover:shadow-xl w-full sm:w-auto group"
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
      >
        <Plus className="w-5 h-5 mr-2 group-hover:rotate-90 transition-transform duration-200" />
        <span>Add Event</span>
      </motion.button>
    </div>
  );
};

const EventForm = ({ isOpen, onClose, event, onSave, customers, loading }) => {
  const [formData, setFormData] = useState({
    title: '',
    type: 'MEETING',
    customerId: '',
    date: '',
    time: '',
    duration: 60,
    status: 'PENDING',
    location: '',
    description: ''
  });

  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (event) {
      const eventDate = new Date(event.date);
      setFormData({
        title: event.title || '',
        type: event.type || 'MEETING',
        customerId: event.customer?.id?.toString() || '',
        date: eventDate.toISOString().split('T')[0],
        time: eventDate.toTimeString().slice(0, 5),
        duration: event.duration || 60,
        status: event.status || 'PENDING',
        location: event.location || '',
        description: event.description || ''
      });
    } else {
      const now = new Date();
      now.setHours(now.getHours() + 1, 0, 0, 0);
      setFormData(prev => ({
        ...prev,
        date: now.toISOString().split('T')[0],
        time: now.toTimeString().slice(0, 5)
      }));
    }
  }, [event]);

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.title.trim()) newErrors.title = 'Title is required';
    if (!formData.date) newErrors.date = 'Date is required';
    if (!formData.time) newErrors.time = 'Time is required';
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) return;

    const [hours, minutes] = formData.time.split(':');
    const dateTime = new Date(formData.date);
    dateTime.setHours(parseInt(hours), parseInt(minutes));
    
    const eventData = {
      title: formData.title,
      type: formData.type,
      date: dateTime.toISOString(),
      duration: formData.duration,
      status: formData.status,
      location: formData.location,
      description: formData.description
    };
    
    // Only include customerId if a customer is selected
    if (formData.customerId) {
      eventData.customer = { id: parseInt(formData.customerId) };
    }
    
    await onSave(eventData, event?.id);
  };

  const handleClose = () => {
    setErrors({});
    onClose();
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-hidden"
        >
          <div className="flex justify-between items-center p-6 border-b border-gray-200 bg-gradient-to-r from-gray-50 to-white">
            <div>
              <h2 className="text-2xl font-bold text-gray-900">
                {event ? 'Edit Event' : 'Schedule New Event'}
              </h2>
              <p className="text-gray-600 text-sm mt-1">
                {event ? 'Update your event details' : 'Create a new calendar event'}
              </p>
            </div>
            <button
              onClick={handleClose}
              className="p-2 hover:bg-gray-100 rounded-xl transition-all duration-200"
            >
              <X className="w-6 h-6 text-gray-500" />
            </button>
          </div>

          <form onSubmit={handleSubmit} className="p-6 overflow-y-auto max-h-[60vh]">
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-3">
                  Event Title *
                </label>
                <input
                  type="text"
                  value={formData.title}
                  onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
                  className={`w-full px-4 py-3 border-2 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all ${
                    errors.title ? 'border-red-500' : 'border-gray-200'
                  }`}
                  placeholder="Enter event title"
                />
                {errors.title && <p className="text-red-500 text-sm mt-2">{errors.title}</p>}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-3">
                    Event Type
                  </label>
                  <div className="space-y-2">
                    {eventTypes.map(type => {
                      const Icon = type.icon;
                      return (
                        <label
                          key={type.value}
                          className={`flex items-center p-3 rounded-xl border-2 cursor-pointer transition-all ${
                            formData.type === type.value 
                              ? 'border-blue-500 bg-blue-50' 
                              : 'border-gray-200 hover:border-gray-300'
                          }`}
                        >
                          <input
                            type="radio"
                            value={type.value}
                            checked={formData.type === type.value}
                            onChange={(e) => setFormData(prev => ({ ...prev, type: e.target.value }))}
                            className="hidden"
                          />
                          <div className={`p-2 rounded-lg ${type.color} text-white mr-3`}>
                            <Icon className="w-4 h-4" />
                          </div>
                          <span className="font-medium text-gray-700">{type.label}</span>
                        </label>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-3">
                    Status
                  </label>
                  <div className="space-y-2">
                    {statusOptions.map(status => {
                      const Icon = status.icon;
                      return (
                        <label
                          key={status.value}
                          className={`flex items-center p-3 rounded-xl border-2 cursor-pointer transition-all ${
                            formData.status === status.value 
                              ? 'border-blue-500 bg-blue-50' 
                              : 'border-gray-200 hover:border-gray-300'
                          }`}
                        >
                          <input
                            type="radio"
                            value={status.value}
                            checked={formData.status === status.value}
                            onChange={(e) => setFormData(prev => ({ ...prev, status: e.target.value }))}
                            className="hidden"
                          />
                          <Icon className={`w-4 h-4 mr-3 ${
                            status.value === 'CONFIRMED' ? 'text-green-500' :
                            status.value === 'PENDING' ? 'text-yellow-500' : 'text-red-500'
                          }`} />
                          <span className="font-medium text-gray-700">{status.label}</span>
                        </label>
                      );
                    })}
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-3">
                  Customer
                </label>
                <select
                  value={formData.customerId}
                  onChange={(e) => setFormData(prev => ({ ...prev, customerId: e.target.value }))}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                >
                  <option value="">Select customer (optional)</option>
                  {customers.map(customer => (
                    <option key={customer.id} value={customer.id}>
                      {customer.name} {customer.company ? `- ${customer.company}` : ''}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-3">
                    Date *
                  </label>
                  <input
                    type="date"
                    value={formData.date}
                    onChange={(e) => setFormData(prev => ({ ...prev, date: e.target.value }))}
                    className={`w-full px-4 py-3 border-2 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all ${
                      errors.date ? 'border-red-500' : 'border-gray-200'
                    }`}
                  />
                  {errors.date && <p className="text-red-500 text-sm mt-2">{errors.date}</p>}
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-3">
                    Time *
                  </label>
                  <input
                    type="time"
                    value={formData.time}
                    onChange={(e) => setFormData(prev => ({ ...prev, time: e.target.value }))}
                    className={`w-full px-4 py-3 border-2 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all ${
                      errors.time ? 'border-red-500' : 'border-gray-200'
                    }`}
                  />
                  {errors.time && <p className="text-red-500 text-sm mt-2">{errors.time}</p>}
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-3">
                    Duration
                  </label>
                  <select
                    value={formData.duration}
                    onChange={(e) => setFormData(prev => ({ ...prev, duration: parseInt(e.target.value) }))}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                  >
                    <option value={30}>30 minutes</option>
                    <option value={60}>1 hour</option>
                    <option value={90}>1.5 hours</option>
                    <option value={120}>2 hours</option>
                    <option value={180}>3 hours</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-3">
                  Location
                </label>
                <div className="relative">
                  <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <input
                    type="text"
                    value={formData.location}
                    onChange={(e) => setFormData(prev => ({ ...prev, location: e.target.value }))}
                    className="w-full pl-11 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                    placeholder="Enter location or meeting link"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-3">
                  Description
                </label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
                  rows={3}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all resize-none"
                  placeholder="Add event description or notes..."
                />
              </div>
            </div>

            <div className="flex justify-end space-x-4 mt-8 pt-6 border-t border-gray-200">
              <motion.button
                type="button"
                onClick={handleClose}
                className="px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-xl hover:bg-gray-50 transition-all duration-200 font-medium"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                disabled={loading}
              >
                Cancel
              </motion.button>
              <motion.button
                type="submit"
                className="px-6 py-3 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-xl hover:from-blue-600 hover:to-blue-700 transition-all duration-200 font-medium flex items-center shadow-lg hover:shadow-xl"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                disabled={loading}
              >
                {loading && <Loader2 className="w-4 h-4 animate-spin mr-2" />}
                {event ? 'Update Event' : 'Create Event'}
              </motion.button>
            </div>
          </form>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

const EventCard = ({ event, onEdit, onDelete }) => {
  const [showMenu, setShowMenu] = useState(false);
  const eventType = eventTypes.find(t => t.value === event.type);
  const status = statusOptions.find(s => s.value === event.status);
  const Icon = eventType?.icon || Users;
  const StatusIcon = status?.icon || AlertCircle;

  const formatTime = (date) => {
    return new Date(date).toLocaleTimeString('en-US', { 
      hour: 'numeric', 
      minute: '2-digit',
      hour12: true 
    });
  };

  const formatDuration = (minutes) => {
    if (minutes < 60) return `${minutes} min`;
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return mins > 0 ? `${hours}h ${mins}m` : `${hours}h`;
  };

  return (
    <motion.div 
      className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4 hover:shadow-md transition-all duration-200 group"
      whileHover={{ y: -2 }}
    >
      <div className="flex justify-between items-start mb-3">
        <div className="flex items-center space-x-3">
          <div className={`p-2 rounded-xl ${eventType?.color} text-white shadow-sm`}>
            <Icon className="w-4 h-4" />
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="font-semibold text-gray-900 truncate">{event.title}</h3>
            <div className="flex items-center gap-2 mt-1">
              <StatusIcon className={`w-3 h-3 ${
                event.status === 'CONFIRMED' ? 'text-green-500' :
                event.status === 'PENDING' ? 'text-yellow-500' : 'text-red-500'
              }`} />
              <span className={`text-xs px-2 py-1 rounded-full ${status?.color} font-medium`}>
                {status?.label}
              </span>
            </div>
          </div>
        </div>
        
        <div className="relative">
          <button
            onClick={() => setShowMenu(!showMenu)}
            className="p-1.5 hover:bg-gray-100 rounded-lg transition-all opacity-0 group-hover:opacity-100"
          >
            <MoreVertical className="w-4 h-4 text-gray-400" />
          </button>
          
          {showMenu && (
            <div className="absolute right-0 top-8 bg-white rounded-xl shadow-lg border border-gray-200 py-2 z-10 min-w-[120px]">
              <button
                onClick={() => {
                  setShowMenu(false);
                  onEdit(event);
                }}
                className="flex items-center w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
              >
                <Edit className="w-4 h-4 mr-2" />
                Edit
              </button>
              <button
                onClick={() => {
                  setShowMenu(false);
                  onDelete(event.id);
                }}
                className="flex items-center w-full px-4 py-2 text-sm text-red-600 hover:bg-red-50 transition-colors"
              >
                <Trash2 className="w-4 h-4 mr-2" />
                Delete
              </button>
            </div>
          )}
        </div>
      </div>

      <div className="space-y-2 text-sm text-gray-600">
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <Clock className="w-4 h-4 mr-2 text-gray-400" />
            <span className="font-medium">{formatTime(event.date)}</span>
          </div>
          <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full">
            {formatDuration(event.duration)}
          </span>
        </div>
        
        {event.customer && (
          <div className="flex items-center">
            <User className="w-4 h-4 mr-2 text-gray-400" />
            <span className="truncate">{event.customer.name}</span>
          </div>
        )}
        
        {event.location && (
          <div className="flex items-center">
            <MapPin className="w-4 h-4 mr-2 text-gray-400" />
            <span className="truncate text-xs">{event.location}</span>
          </div>
        )}
      </div>
    </motion.div>
  );
};

const MonthView = ({ currentMonth, events, onEventClick }) => {
  const startOfMonth = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), 1);
  const endOfMonth = new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 0);
  const startDate = new Date(startOfMonth);
  startDate.setDate(startOfMonth.getDate() - startOfMonth.getDay());
  
  const endDate = new Date(endOfMonth);
  endDate.setDate(endOfMonth.getDate() + (6 - endOfMonth.getDay()));
  
  const days = [];
  const currentDate = new Date(startDate);
  
  while (currentDate <= endDate) {
    days.push(new Date(currentDate));
    currentDate.setDate(currentDate.getDate() + 1);
  }

  const dayEvents = (date) => {
    return events.filter(event => {
      const eventDate = new Date(event.date);
      return eventDate.toDateString() === date.toDateString();
    });
  };

  const isToday = (date) => {
    return date.toDateString() === new Date().toDateString();
  };

  const isCurrentMonth = (date) => {
    return date.getMonth() === currentMonth.getMonth();
  };

  const getEventColor = (event) => {
    const type = eventTypes.find(t => t.value === event.type);
    return type?.bgColor || 'bg-blue-50';
  };

  return (
    <motion.div 
      className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <div className="grid grid-cols-7 bg-gradient-to-r from-gray-50 to-gray-100 border-b border-gray-200">
        {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
          <div key={day} className="p-4 text-center text-sm font-semibold text-gray-600">
            {day}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-7">
        {days.map((date, index) => (
          <motion.div
            key={index}
            className={`min-h-[120px] border-r border-b border-gray-100 p-3 transition-all duration-200 ${
              !isCurrentMonth(date) ? 'bg-gray-50/50' : 'hover:bg-gray-50'
            } ${isToday(date) ? 'bg-blue-50' : ''}`}
            whileHover={{ scale: 1.02 }}
          >
            <div className="flex justify-between items-start mb-2">
              <span className={`text-sm font-semibold ${
                isToday(date) 
                  ? 'bg-blue-500 text-white w-7 h-7 rounded-full flex items-center justify-center'
                  : !isCurrentMonth(date) 
                    ? 'text-gray-400' 
                    : 'text-gray-900'
              }`}>
                {date.getDate()}
              </span>
              {isToday(date) && (
                <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
              )}
            </div>
            
            <div className="space-y-1">
              {dayEvents(date).slice(0, 3).map(event => (
                <motion.div
                  key={event.id}
                  className={`text-xs p-2 rounded-lg cursor-pointer ${getEventColor(event)} border-l-2 ${
                    event.type === 'MEETING' ? 'border-l-blue-500' :
                    event.type === 'CALL' ? 'border-l-green-500' : 'border-l-purple-500'
                  } hover:shadow-sm transition-all`}
                  onClick={() => onEventClick(event)}
                  whileHover={{ scale: 1.05 }}
                  title={event.title}
                >
                  <div className="font-medium text-gray-700 truncate">
                    {event.title}
                  </div>
                  <div className="text-gray-500 truncate">
                    {new Date(event.date).toLocaleTimeString('en-US', { 
                      hour: 'numeric', 
                      minute: '2-digit',
                      hour12: true 
                    })}
                  </div>
                </motion.div>
              ))}
              {dayEvents(date).length > 3 && (
                <div className="text-xs text-gray-500 text-center py-1">
                  +{dayEvents(date).length - 3} more
                </div>
              )}
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

export default function Calendar() {
  const location = useLocation();
  const navigate = useNavigate();
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [events, setEvents] = useState([]);
  const [customers, setCustomers] = useState([]);
  const [showEventForm, setShowEventForm] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [loading, setLoading] = useState(false);
  const [formLoading, setFormLoading] = useState(false);
  const [error, setError] = useState('');

  // Fetch data on component mount
  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setLoading(true);
    setError('');
    try {
      const [eventsResponse, customersResponse] = await Promise.all([
        API.get("/events"),
        API.get("/customers")
      ]);
      
      const processedEvents = eventsResponse.data.map(event => ({
        ...event,
        date: new Date(event.date)
      }));
      
      setEvents(processedEvents);
      setCustomers(customersResponse.data);

    } catch (err) {
      console.error("Error fetching data:", err);
      setError('Failed to load calendar data. Please try again.');
      
      // Fallback to empty arrays
      setEvents([]);
      setCustomers([]);
    } finally {
      setLoading(false);
    }
  };

  const nextMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 1));
  };

  const prevMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1, 1));
  };

  const handleAddEvent = () => {
    setSelectedEvent(null);
    setShowEventForm(true);
  };

  const handleEditEvent = (event) => {
    setSelectedEvent(event);
    setShowEventForm(true);
  };

  const handleEventClick = (event) => {
    handleEditEvent(event);
  };

  const handleSaveEvent = async (eventData, eventId) => {
    setFormLoading(true);
    setError('');
    try {
      let response;
      
      if (eventId) {
        // Update existing event
        response = await API.put(`/events/${eventId}`, eventData);
        setEvents(prev => prev.map(e => 
          e.id === eventId ? { ...response.data, date: new Date(response.data.date) } : e
        ));
      } else {
        // Create new event
        response = await API.post("/events", eventData);
        setEvents(prev => [...prev, { ...response.data, date: new Date(response.data.date) }]);
      }
      
      setShowEventForm(false);
      setSelectedEvent(null);
    } catch (err) {
      console.error("Error saving event:", err);
      if (err.response?.status === 403) {
        setError('You do not have permission to perform this action. Please check your login.');
      } else {
        setError('Error saving event. Please try again.');
      }
    } finally {
      setFormLoading(false);
    }
  };

  const handleDeleteEvent = async (eventId) => {
    if (window.confirm('Are you sure you want to delete this event?')) {
      try {
        await API.delete(`/events/${eventId}`);
        setEvents(prev => prev.filter(e => e.id !== eventId));
      } catch (err) {
        console.error("Error deleting event:", err);
        if (err.response?.status === 403) {
          setError('You do not have permission to delete this event.');
        } else {
          setError('Error deleting event. Please try again.');
        }
      }
    }
  };

  // Add retry function
  const handleRetry = () => {
    fetchData();
  };

  const upcomingEvents = events
    .filter(event => new Date(event.date) >= new Date().setHours(0, 0, 0, 0))
    .sort((a, b) => new Date(a.date) - new Date(b.date))
    .slice(0, 5);

  const todayEvents = events.filter(event => {
    const today = new Date();
    const eventDate = new Date(event.date);
    return eventDate.toDateString() === today.toDateString();
  });

  return (
    <div className="min-h-screen flex bg-gradient-to-br from-gray-50 to-gray-100">
      <Sidebar currentPath={location.pathname} />
      <div className="flex-1 lg:ml-80">
        <div className="p-4 sm:p-6 lg:p-8">
          <div className="max-w-7xl mx-auto">
            <CalendarHeader
              currentMonth={currentMonth}
              onPrevMonth={prevMonth}
              onNextMonth={nextMonth}
              onAddEvent={handleAddEvent}
              navigate={navigate}
            />

            {/* Error Message */}
            {error && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-red-50 border border-red-200 rounded-xl p-4 mb-6"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <AlertCircle className="w-5 h-5 text-red-500 mr-3" />
                    <p className="text-red-700">{error}</p>
                  </div>
                  <button
                    onClick={handleRetry}
                    className="flex items-center text-red-700 hover:text-red-800"
                  >
                    <RefreshCw className="w-4 h-4 mr-1" />
                    Retry
                  </button>
                </div>
              </motion.div>
            )}

            {loading ? (
              <div className="flex justify-center items-center py-20">
                <div className="text-center">
                  <Loader2 className="w-12 h-12 animate-spin text-blue-600 mx-auto mb-4" />
                  <p className="text-gray-600">Loading calendar...</p>
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
                <div className="lg:col-span-3">
                  <MonthView
                    currentMonth={currentMonth}
                    events={events}
                    onEventClick={handleEventClick}
                  />
                </div>
                
                <div className="space-y-6">
                  {/* Today's Events */}
                  <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                      <CalendarIcon className="w-5 h-5 mr-2 text-blue-500" />
                      Today's Events
                    </h3>
                    {todayEvents.length === 0 ? (
                      <div className="text-center py-6">
                        <Clock className="w-8 h-8 text-gray-300 mx-auto mb-2" />
                        <p className="text-gray-500 text-sm">No events today</p>
                      </div>
                    ) : (
                      <div className="space-y-3">
                        {todayEvents.map(event => (
                          <EventCard
                            key={event.id}
                            event={event}
                            onEdit={handleEditEvent}
                            onDelete={handleDeleteEvent}
                          />
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Upcoming Events */}
                  <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Upcoming Events</h3>
                    {upcomingEvents.length === 0 ? (
                      <div className="text-center py-6">
                        <CalendarIcon className="w-8 h-8 text-gray-300 mx-auto mb-2" />
                        <p className="text-gray-500 text-sm mb-4">No upcoming events</p>
                        <button
                          onClick={handleAddEvent}
                          className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 text-sm font-medium transition-colors"
                        >
                          Schedule Event
                        </button>
                      </div>
                    ) : (
                      <div className="space-y-3">
                        {upcomingEvents.map(event => (
                          <EventCard
                            key={event.id}
                            event={event}
                            onEdit={handleEditEvent}
                            onDelete={handleDeleteEvent}
                          />
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Quick Stats */}
                  <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl shadow-lg p-6 text-white">
                    <h3 className="text-lg font-semibold mb-4">Calendar Stats</h3>
                    <div className="space-y-4">
                      <div className="flex justify-between items-center">
                        <span>Total Events</span>
                        <span className="font-bold text-2xl">{events.length}</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span>This Month</span>
                        <span className="font-bold text-xl">
                          {events.filter(e => 
                            new Date(e.date).getMonth() === currentMonth.getMonth() &&
                            new Date(e.date).getFullYear() === currentMonth.getFullYear()
                          ).length}
                        </span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span>Confirmed</span>
                        <span className="font-bold text-xl text-green-300">
                          {events.filter(e => e.status === 'CONFIRMED').length}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          <EventForm
            isOpen={showEventForm}
            onClose={() => {
              setShowEventForm(false);
              setSelectedEvent(null);
              setError('');
            }}
            event={selectedEvent}
            onSave={handleSaveEvent}
            customers={customers}
            loading={formLoading}
          />
        </div>
      </div>
    </div>
  );
}