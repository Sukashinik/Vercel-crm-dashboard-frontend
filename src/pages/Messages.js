import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import Sidebar from '../components/Sidebar';
import UserProfileHeader from '../components/UserProfileHeader';
import API from '../services/api';
import { 
  Mail, 
  Send, 
  Search, 
  Filter,
  MoreVertical,
  Star,
  Archive,
  Trash2,
  Reply,
  Forward,
  Paperclip
} from 'lucide-react';

const Messages = () => {
  const location = useLocation();
  const [messages, setMessages] = useState([]);
  const [selectedMessage, setSelectedMessage] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filter, setFilter] = useState('all');
  const [loading, setLoading] = useState(false);
  const [newMessage, setNewMessage] = useState({ to: '', subject: '', body: '' });
  const [showCompose, setShowCompose] = useState(false);

  useEffect(() => {
    fetchMessages();
  }, []);

  const fetchMessages = async () => {
    setLoading(true);
    try {
      const token = localStorage.getItem('token');
      const response = await API.get('/messages', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setMessages(response.data || mockMessages);
    } catch (error) {
      console.error('Failed to fetch messages:', error);
      setMessages(mockMessages);
    } finally {
      setLoading(false);
    }
  };

  const mockMessages = [
    {
      id: 1,
      from: 'admin@company.com',
      to: 'user@company.com',
      subject: 'Welcome to CRM System',
      body: 'Welcome to our CRM system! We are excited to have you on board.',
      timestamp: new Date(Date.now() - 3600000),
      read: false,
      starred: false,
      type: 'inbox'
    },
    {
      id: 2,
      from: 'support@company.com',
      to: 'user@company.com',
      subject: 'System Maintenance Notice',
      body: 'We will be performing scheduled maintenance on Sunday from 2:00 AM to 4:00 AM.',
      timestamp: new Date(Date.now() - 7200000),
      read: true,
      starred: true,
      type: 'inbox'
    },
    {
      id: 3,
      from: 'user@company.com',
      to: 'client@example.com',
      subject: 'Follow-up on Meeting',
      body: 'Thank you for the productive meeting yesterday. Here are the next steps...',
      timestamp: new Date(Date.now() - 86400000),
      read: true,
      starred: false,
      type: 'sent'
    }
  ];

  const sendMessage = async () => {
    try {
      const token = localStorage.getItem('token');
      await API.post('/messages', newMessage, {
        headers: { Authorization: `Bearer ${token}` }
      });
      
      setNewMessage({ to: '', subject: '', body: '' });
      setShowCompose(false);
      fetchMessages();
    } catch (error) {
      console.error('Failed to send message:', error);
      alert('Failed to send message');
    }
  };

  const markAsRead = async (messageId) => {
    try {
      const token = localStorage.getItem('token');
      await API.put(`/messages/${messageId}/read`, {}, {
        headers: { Authorization: `Bearer ${token}` }
      });
      
      setMessages(messages.map(msg => 
        msg.id === messageId ? { ...msg, read: true } : msg
      ));
    } catch (error) {
      console.error('Failed to mark as read:', error);
    }
  };

  const toggleStar = async (messageId) => {
    try {
      const token = localStorage.getItem('token');
      const message = messages.find(msg => msg.id === messageId);
      
      await API.put(`/messages/${messageId}/star`, { starred: !message.starred }, {
        headers: { Authorization: `Bearer ${token}` }
      });
      
      setMessages(messages.map(msg => 
        msg.id === messageId ? { ...msg, starred: !msg.starred } : msg
      ));
    } catch (error) {
      console.error('Failed to toggle star:', error);
    }
  };

  const deleteMessage = async (messageId) => {
    if (!window.confirm('Are you sure you want to delete this message?')) return;
    
    try {
      const token = localStorage.getItem('token');
      await API.delete(`/messages/${messageId}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      
      setMessages(messages.filter(msg => msg.id !== messageId));
      setSelectedMessage(null);
    } catch (error) {
      console.error('Failed to delete message:', error);
    }
  };

  const filteredMessages = messages.filter(message => {
    const matchesSearch = message.subject.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         message.from.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filter === 'all' || 
                         (filter === 'unread' && !message.read) ||
                         (filter === 'starred' && message.starred) ||
                         (filter === 'sent' && message.type === 'sent');
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="min-h-screen flex bg-gray-50">
      <Sidebar currentPath={location.pathname} />
      <div className="flex-1">
        <UserProfileHeader />
        <div className="lg:ml-80 p-6 lg:p-8">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-gradient-to-r from-green-600 to-teal-700 text-white p-8 rounded-3xl shadow-2xl mb-8"
          >
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold">Messages</h1>
                <p className="text-xl opacity-90 mt-2">Manage your communications</p>
              </div>
              <button
                onClick={() => setShowCompose(true)}
                className="flex items-center px-6 py-3 bg-white/20 text-white rounded-lg hover:bg-white/30 transition-colors"
              >
                <Send className="w-5 h-5 mr-2" />
                Compose
              </button>
            </div>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Message List */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-2xl shadow-lg border border-gray-200">
                {/* Search and Filter */}
                <div className="p-4 border-b border-gray-200">
                  <div className="relative mb-4">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input
                      type="text"
                      placeholder="Search messages..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
                    />
                  </div>
                  <select
                    value={filter}
                    onChange={(e) => setFilter(e.target.value)}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-green-500 focus:border-green-500"
                  >
                    <option value="all">All Messages</option>
                    <option value="unread">Unread</option>
                    <option value="starred">Starred</option>
                    <option value="sent">Sent</option>
                  </select>
                </div>

                {/* Message List */}
                <div className="max-h-96 overflow-y-auto">
                  {filteredMessages.map((message) => (
                    <div
                      key={message.id}
                      onClick={() => {
                        setSelectedMessage(message);
                        if (!message.read) markAsRead(message.id);
                      }}
                      className={`p-4 border-b border-gray-100 cursor-pointer hover:bg-gray-50 transition-colors ${
                        selectedMessage?.id === message.id ? 'bg-green-50 border-green-200' : ''
                      } ${!message.read ? 'bg-blue-50' : ''}`}
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center space-x-2">
                            <p className={`text-sm truncate ${!message.read ? 'font-bold text-gray-900' : 'text-gray-700'}`}>
                              {message.type === 'sent' ? `To: ${message.to}` : `From: ${message.from}`}
                            </p>
                            {message.starred && <Star className="w-4 h-4 text-yellow-500 fill-current" />}
                          </div>
                          <p className={`text-sm truncate mt-1 ${!message.read ? 'font-semibold' : 'text-gray-600'}`}>
                            {message.subject}
                          </p>
                          <p className="text-xs text-gray-500 mt-1">
                            {message.timestamp.toLocaleString()}
                          </p>
                        </div>
                        {!message.read && <div className="w-2 h-2 bg-blue-500 rounded-full"></div>}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Message Content */}
            <div className="lg:col-span-2">
              <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-6">
                {selectedMessage ? (
                  <div>
                    {/* Message Header */}
                    <div className="flex items-center justify-between mb-6 pb-4 border-b border-gray-200">
                      <div>
                        <h2 className="text-xl font-bold text-gray-900">{selectedMessage.subject}</h2>
                        <p className="text-sm text-gray-600 mt-1">
                          {selectedMessage.type === 'sent' ? `To: ${selectedMessage.to}` : `From: ${selectedMessage.from}`}
                        </p>
                        <p className="text-xs text-gray-500">{selectedMessage.timestamp.toLocaleString()}</p>
                      </div>
                      <div className="flex items-center space-x-2">
                        <button
                          onClick={() => toggleStar(selectedMessage.id)}
                          className={`p-2 rounded-lg transition-colors ${
                            selectedMessage.starred ? 'text-yellow-500 bg-yellow-50' : 'text-gray-400 hover:text-yellow-500'
                          }`}
                        >
                          <Star className="w-5 h-5" />
                        </button>
                        <button className="p-2 text-gray-400 hover:text-blue-600 rounded-lg transition-colors">
                          <Reply className="w-5 h-5" />
                        </button>
                        <button className="p-2 text-gray-400 hover:text-blue-600 rounded-lg transition-colors">
                          <Forward className="w-5 h-5" />
                        </button>
                        <button
                          onClick={() => deleteMessage(selectedMessage.id)}
                          className="p-2 text-gray-400 hover:text-red-600 rounded-lg transition-colors"
                        >
                          <Trash2 className="w-5 h-5" />
                        </button>
                      </div>
                    </div>

                    {/* Message Body */}
                    <div className="prose max-w-none">
                      <p className="text-gray-700 leading-relaxed">{selectedMessage.body}</p>
                    </div>
                  </div>
                ) : (
                  <div className="text-center py-12">
                    <Mail className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                    <p className="text-gray-500">Select a message to read</p>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Compose Modal */}
          {showCompose && (
            <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl mx-4"
              >
                <div className="p-6 border-b border-gray-200">
                  <h3 className="text-lg font-bold text-gray-900">Compose Message</h3>
                </div>
                <div className="p-6 space-y-4">
                  <input
                    type="email"
                    placeholder="To:"
                    value={newMessage.to}
                    onChange={(e) => setNewMessage({...newMessage, to: e.target.value})}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
                  />
                  <input
                    type="text"
                    placeholder="Subject:"
                    value={newMessage.subject}
                    onChange={(e) => setNewMessage({...newMessage, subject: e.target.value})}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
                  />
                  <textarea
                    placeholder="Message body..."
                    value={newMessage.body}
                    onChange={(e) => setNewMessage({...newMessage, body: e.target.value})}
                    rows="8"
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
                  />
                </div>
                <div className="p-6 border-t border-gray-200 flex justify-end space-x-3">
                  <button
                    onClick={() => setShowCompose(false)}
                    className="px-4 py-2 text-gray-600 hover:text-gray-800 transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={sendMessage}
                    className="flex items-center px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
                  >
                    <Send className="w-4 h-4 mr-2" />
                    Send
                  </button>
                </div>
              </motion.div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Messages;