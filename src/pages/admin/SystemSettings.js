import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import Sidebar from '../../components/Sidebar';
import UserProfileHeader from '../../components/UserProfileHeader';
import API from '../../services/api';
import { 
  Settings, 
  Save, 
  RefreshCw, 
  Building,
  Shield,
  Bell,
  Database,
  Mail,
  Eye,
  EyeOff,
  CheckCircle,
  AlertCircle,
  Loader2,
  ArrowLeft,
  LayoutDashboard
} from 'lucide-react';

const SystemSettings = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });
  const [showPassword, setShowPassword] = useState(false);

  // System settings state
  const [settings, setSettings] = useState({
    companyName: 'EnterpriseCRM',
    timeZone: 'UTC-5',
    dateFormat: 'MM/DD/YYYY',
    language: 'en',
    maxUsers: 50,
    twoFactorAuth: true,
    passwordExpiryDays: 90,
    sessionTimeout: 30,
    failedLoginAttempts: 5,
    requireStrongPassword: true,
    emailNotifications: true,
    slackNotifications: false,
    salesAlerts: true,
    systemAlerts: true,
    dailyReports: false,
    autoBackup: true,
    backupFrequency: 'daily',
    dataRetention: 365,
    maxFileSize: 10,
    smtpHost: 'smtp.company.com',
    smtpPort: 587,
    smtpUsername: '',
    smtpPassword: '',
    fromEmail: 'noreply@company.com',
    emailEnabled: true
  });

  // Fetch current settings from API
  const fetchSettings = async () => {
    setLoading(true);
    try {
      const response = await API.get('/settings');
      if (response.data) {
        setSettings(prev => ({ ...prev, ...response.data }));
      }
    } catch (error) {
      console.error('Failed to fetch settings:', error);
      setMessage({ 
        type: 'error', 
        text: 'Failed to load settings. Using default values.' 
      });
    } finally {
      setLoading(false);
    }
  };

  // Save settings to API
  const saveSettings = async () => {
    setSaving(true);
    setMessage({ type: '', text: '' });
    
    try {
      if (!settings.companyName.trim()) {
        setMessage({ type: 'error', text: 'Company name is required' });
        return;
      }

      if (settings.smtpPassword && !settings.smtpUsername) {
        setMessage({ type: 'error', text: 'SMTP username is required when setting password' });
        return;
      }

      await API.put('/settings', settings);
      
      setMessage({ 
        type: 'success', 
        text: 'Settings saved successfully!' 
      });
      
      setTimeout(() => setMessage({ type: '', text: '' }), 3000);
      
    } catch (error) {
      console.error('Failed to save settings:', error);
      setMessage({ 
        type: 'error', 
        text: error.response?.data?.message || 'Failed to save settings. Please try again.' 
      });
    } finally {
      setSaving(false);
    }
  };

  // Reset to defaults
  const resetSettings = () => {
    if (window.confirm('Are you sure you want to reset all settings to default values? This cannot be undone.')) {
      const defaults = {
        companyName: 'EnterpriseCRM',
        timeZone: 'UTC-5',
        dateFormat: 'MM/DD/YYYY',
        language: 'en',
        maxUsers: 50,
        twoFactorAuth: true,
        passwordExpiryDays: 90,
        sessionTimeout: 30,
        failedLoginAttempts: 5,
        requireStrongPassword: true,
        emailNotifications: true,
        slackNotifications: false,
        salesAlerts: true,
        systemAlerts: true,
        dailyReports: false,
        autoBackup: true,
        backupFrequency: 'daily',
        dataRetention: 365,
        maxFileSize: 10,
        smtpHost: 'smtp.company.com',
        smtpPort: 587,
        smtpUsername: '',
        smtpPassword: '',
        fromEmail: 'noreply@company.com',
        emailEnabled: true
      };
      setSettings(defaults);
      setMessage({ type: 'info', text: 'Settings reset to defaults' });
    }
  };

  // Test email configuration
  const testEmailConfig = async () => {
    try {
      await API.post('/settings/test-email');
      setMessage({ type: 'success', text: 'Test email sent successfully!' });
    } catch (error) {
      setMessage({ type: 'error', text: 'Failed to send test email. Check your configuration.' });
    }
  };

  useEffect(() => {
    fetchSettings();
  }, []);

  // Handle input changes - SIMPLE VERSION
  const handleInputChange = (field, value) => {
    setSettings(prev => ({
      ...prev,
      [field]: value
    }));
  };

  // Handle toggle changes
  const handleToggleChange = (field, value) => {
    setSettings(prev => ({
      ...prev,
      [field]: value
    }));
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
            className="bg-gradient-to-r from-purple-600 to-indigo-700 text-white p-4 sm:p-6 lg:p-8 rounded-2xl sm:rounded-3xl shadow-2xl mb-6 sm:mb-8"
          >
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
                    <Settings className="w-6 h-6 sm:w-8 sm:h-8 mr-2 sm:mr-3" />
                    <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold">System Settings</h1>
                  </div>
                  <p className="text-sm sm:text-lg lg:text-xl opacity-90">Configure system-wide settings and preferences</p>
                </div>
              </div>
              <button
                onClick={fetchSettings}
                disabled={loading}
                className="flex items-center justify-center px-3 sm:px-4 py-2 bg-white/20 text-white rounded-lg hover:bg-white/30 transition-colors disabled:opacity-50 text-sm sm:text-base w-full sm:w-auto"
              >
                <RefreshCw className={`w-4 h-4 mr-2 ${loading ? 'animate-spin' : ''}`} />
                Refresh
              </button>
            </div>
          </motion.div>

          {/* Message Banner */}
          {message.text && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className={`rounded-lg p-4 mb-6 flex items-center ${
                message.type === 'success' 
                  ? 'bg-green-50 border border-green-200 text-green-800'
                  : message.type === 'error'
                  ? 'bg-red-50 border border-red-200 text-red-800'
                  : 'bg-blue-50 border border-blue-200 text-blue-800'
              }`}
            >
              {message.type === 'success' ? (
                <CheckCircle className="w-5 h-5 mr-2" />
              ) : (
                <AlertCircle className="w-5 h-5 mr-2" />
              )}
              <span className="text-sm font-medium">{message.text}</span>
            </motion.div>
          )}

          {loading ? (
            <div className="flex justify-center items-center py-12">
              <Loader2 className="w-8 h-8 animate-spin text-blue-600" />
            </div>
          ) : (
            <div className="space-y-6">
              {/* General Settings */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white rounded-2xl shadow-lg border border-gray-200 p-6"
              >
                <div className="flex items-center mb-6 pb-4 border-b border-gray-200">
                  <div className="bg-blue-100 p-2 rounded-lg mr-3">
                    <Building className="w-5 h-5 text-blue-600" />
                  </div>
                  <h2 className="text-xl font-bold text-gray-900">General Settings</h2>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Company Name *
                    </label>
                    <input
                      type="text"
                      value={settings.companyName}
                      onChange={(e) => handleInputChange('companyName', e.target.value)}
                      className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      placeholder="Enter company name"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Time Zone
                    </label>
                    <select
                      value={settings.timeZone}
                      onChange={(e) => handleInputChange('timeZone', e.target.value)}
                      className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    >
                      <option value="UTC-5">UTC-5 (Eastern Time)</option>
                      <option value="UTC-8">UTC-8 (Pacific Time)</option>
                      <option value="UTC+0">UTC+0 (GMT)</option>
                      <option value="UTC+1">UTC+1 (Central European Time)</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Date Format
                    </label>
                    <select
                      value={settings.dateFormat}
                      onChange={(e) => handleInputChange('dateFormat', e.target.value)}
                      className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    >
                      <option value="MM/DD/YYYY">MM/DD/YYYY</option>
                      <option value="DD/MM/YYYY">DD/MM/YYYY</option>
                      <option value="YYYY-MM-DD">YYYY-MM-DD</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Maximum Users
                    </label>
                    <input
                      type="number"
                      value={settings.maxUsers}
                      onChange={(e) => handleInputChange('maxUsers', parseInt(e.target.value) || 1)}
                      className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      min="1"
                      max="1000"
                    />
                  </div>
                </div>
              </motion.div>

              {/* Security Settings */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white rounded-2xl shadow-lg border border-gray-200 p-6"
              >
                <div className="flex items-center mb-6 pb-4 border-b border-gray-200">
                  <div className="bg-blue-100 p-2 rounded-lg mr-3">
                    <Shield className="w-5 h-5 text-blue-600" />
                  </div>
                  <h2 className="text-xl font-bold text-gray-900">Security Settings</h2>
                </div>
                <div className="space-y-4">
                  {/* Two Factor Auth Toggle */}
                  <div className="flex items-center justify-between py-3">
                    <div className="flex-1">
                      <label className="text-sm font-medium text-gray-900">Two-Factor Authentication</label>
                      <p className="text-sm text-gray-500 mt-1">Require 2FA for all user accounts</p>
                    </div>
                    <button
                      type="button"
                      className={`${
                        settings.twoFactorAuth ? 'bg-blue-600' : 'bg-gray-200'
                      } relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2`}
                      onClick={() => handleToggleChange('twoFactorAuth', !settings.twoFactorAuth)}
                    >
                      <span
                        className={`${
                          settings.twoFactorAuth ? 'translate-x-5' : 'translate-x-0'
                        } pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out`}
                      />
                    </button>
                  </div>

                  {/* Strong Password Toggle */}
                  <div className="flex items-center justify-between py-3">
                    <div className="flex-1">
                      <label className="text-sm font-medium text-gray-900">Require Strong Passwords</label>
                      <p className="text-sm text-gray-500 mt-1">Enforce password complexity requirements</p>
                    </div>
                    <button
                      type="button"
                      className={`${
                        settings.requireStrongPassword ? 'bg-blue-600' : 'bg-gray-200'
                      } relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2`}
                      onClick={() => handleToggleChange('requireStrongPassword', !settings.requireStrongPassword)}
                    >
                      <span
                        className={`${
                          settings.requireStrongPassword ? 'translate-x-5' : 'translate-x-0'
                        } pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out`}
                      />
                    </button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4 border-t border-gray-200">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Password Expiry (days)
                      </label>
                      <input
                        type="number"
                        value={settings.passwordExpiryDays}
                        onChange={(e) => handleInputChange('passwordExpiryDays', parseInt(e.target.value) || 1)}
                        className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        min="1"
                        max="365"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Session Timeout (minutes)
                      </label>
                      <input
                        type="number"
                        value={settings.sessionTimeout}
                        onChange={(e) => handleInputChange('sessionTimeout', parseInt(e.target.value) || 5)}
                        className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        min="5"
                        max="480"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Failed Login Attempts
                      </label>
                      <input
                        type="number"
                        value={settings.failedLoginAttempts}
                        onChange={(e) => handleInputChange('failedLoginAttempts', parseInt(e.target.value) || 1)}
                        className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        min="1"
                        max="10"
                      />
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Notification Settings */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white rounded-2xl shadow-lg border border-gray-200 p-6"
              >
                <div className="flex items-center mb-6 pb-4 border-b border-gray-200">
                  <div className="bg-blue-100 p-2 rounded-lg mr-3">
                    <Bell className="w-5 h-5 text-blue-600" />
                  </div>
                  <h2 className="text-xl font-bold text-gray-900">Notification Settings</h2>
                </div>
                <div className="space-y-4">
                  {[
                    { key: 'emailNotifications', label: 'Email Notifications', description: 'Send notifications via email' },
                    { key: 'slackNotifications', label: 'Slack Notifications', description: 'Send notifications to Slack' },
                    { key: 'salesAlerts', label: 'Sales Alerts', description: 'Notify about new sales and opportunities' },
                    { key: 'systemAlerts', label: 'System Alerts', description: 'Notify about system events and errors' },
                    { key: 'dailyReports', label: 'Daily Reports', description: 'Send daily summary reports' }
                  ].map((item) => (
                    <div key={item.key} className="flex items-center justify-between py-3">
                      <div className="flex-1">
                        <label className="text-sm font-medium text-gray-900">{item.label}</label>
                        <p className="text-sm text-gray-500 mt-1">{item.description}</p>
                      </div>
                      <button
                        type="button"
                        className={`${
                          settings[item.key] ? 'bg-blue-600' : 'bg-gray-200'
                        } relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2`}
                        onClick={() => handleToggleChange(item.key, !settings[item.key])}
                      >
                        <span
                          className={`${
                            settings[item.key] ? 'translate-x-5' : 'translate-x-0'
                          } pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out`}
                        />
                      </button>
                    </div>
                  ))}
                </div>
              </motion.div>

              {/* Email Configuration */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white rounded-2xl shadow-lg border border-gray-200 p-6"
              >
                <div className="flex items-center mb-6 pb-4 border-b border-gray-200">
                  <div className="bg-blue-100 p-2 rounded-lg mr-3">
                    <Mail className="w-5 h-5 text-blue-600" />
                  </div>
                  <h2 className="text-xl font-bold text-gray-900">Email Configuration</h2>
                </div>
                <div className="space-y-4">
                  {/* Email Enabled Toggle */}
                  <div className="flex items-center justify-between py-3">
                    <div className="flex-1">
                      <label className="text-sm font-medium text-gray-900">Enable Email System</label>
                      <p className="text-sm text-gray-500 mt-1">Allow the system to send emails</p>
                    </div>
                    <button
                      type="button"
                      className={`${
                        settings.emailEnabled ? 'bg-blue-600' : 'bg-gray-200'
                      } relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2`}
                      onClick={() => handleToggleChange('emailEnabled', !settings.emailEnabled)}
                    >
                      <span
                        className={`${
                          settings.emailEnabled ? 'translate-x-5' : 'translate-x-0'
                        } pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out`}
                      />
                    </button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        SMTP Host
                      </label>
                      <input
                        type="text"
                        value={settings.smtpHost}
                        onChange={(e) => handleInputChange('smtpHost', e.target.value)}
                        className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        placeholder="smtp.company.com"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        SMTP Port
                      </label>
                      <input
                        type="number"
                        value={settings.smtpPort}
                        onChange={(e) => handleInputChange('smtpPort', parseInt(e.target.value) || 587)}
                        className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        min="1"
                        max="65535"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        SMTP Username
                      </label>
                      <input
                        type="text"
                        value={settings.smtpUsername}
                        onChange={(e) => handleInputChange('smtpUsername', e.target.value)}
                        className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        placeholder="username"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        SMTP Password
                      </label>
                      <div className="relative">
                        <input
                          type={showPassword ? "text" : "password"}
                          value={settings.smtpPassword}
                          onChange={(e) => handleInputChange('smtpPassword', e.target.value)}
                          className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 pr-10"
                          placeholder="••••••••"
                        />
                        <button
                          type="button"
                          className="absolute inset-y-0 right-0 pr-3 flex items-center"
                          onClick={() => setShowPassword(!showPassword)}
                        >
                          {showPassword ? (
                            <EyeOff className="h-4 w-4 text-gray-400" />
                          ) : (
                            <Eye className="h-4 w-4 text-gray-400" />
                          )}
                        </button>
                      </div>
                    </div>

                    <div className="md:col-span-2">
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        From Email
                      </label>
                      <input
                        type="email"
                        value={settings.fromEmail}
                        onChange={(e) => handleInputChange('fromEmail', e.target.value)}
                        className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        placeholder="noreply@company.com"
                      />
                    </div>
                  </div>

                  <div className="flex justify-end pt-4 border-t border-gray-200">
                    <button
                      onClick={testEmailConfig}
                      disabled={!settings.emailEnabled}
                      className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      Test Email Configuration
                    </button>
                  </div>
                </div>
              </motion.div>

              {/* Data & Storage Settings */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white rounded-2xl shadow-lg border border-gray-200 p-6"
              >
                <div className="flex items-center mb-6 pb-4 border-b border-gray-200">
                  <div className="bg-blue-100 p-2 rounded-lg mr-3">
                    <Database className="w-5 h-5 text-blue-600" />
                  </div>
                  <h2 className="text-xl font-bold text-gray-900">Data & Storage</h2>
                </div>
                <div className="space-y-4">
                  {/* Auto Backup Toggle */}
                  <div className="flex items-center justify-between py-3">
                    <div className="flex-1">
                      <label className="text-sm font-medium text-gray-900">Automatic Backups</label>
                      <p className="text-sm text-gray-500 mt-1">Automatically backup system data</p>
                    </div>
                    <button
                      type="button"
                      className={`${
                        settings.autoBackup ? 'bg-blue-600' : 'bg-gray-200'
                      } relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2`}
                      onClick={() => handleToggleChange('autoBackup', !settings.autoBackup)}
                    >
                      <span
                        className={`${
                          settings.autoBackup ? 'translate-x-5' : 'translate-x-0'
                        } pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out`}
                      />
                    </button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Backup Frequency
                      </label>
                      <select
                        value={settings.backupFrequency}
                        onChange={(e) => handleInputChange('backupFrequency', e.target.value)}
                        className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      >
                        <option value="hourly">Hourly</option>
                        <option value="daily">Daily</option>
                        <option value="weekly">Weekly</option>
                        <option value="monthly">Monthly</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Data Retention (days)
                      </label>
                      <input
                        type="number"
                        value={settings.dataRetention}
                        onChange={(e) => handleInputChange('dataRetention', parseInt(e.target.value) || 1)}
                        className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        min="1"
                        max="1095"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Max File Size (MB)
                      </label>
                      <input
                        type="number"
                        value={settings.maxFileSize}
                        onChange={(e) => handleInputChange('maxFileSize', parseInt(e.target.value) || 1)}
                        className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        min="1"
                        max="100"
                      />
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          )}

          {/* Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex justify-end space-x-4 mt-8 pt-6 border-t border-gray-200"
          >
            <button
              onClick={resetSettings}
              disabled={saving}
              className="flex items-center px-6 py-3 bg-gray-600 text-white rounded-lg hover:bg-gray-700 disabled:opacity-50"
            >
              <RefreshCw className="w-4 h-4 mr-2" />
              Reset to Defaults
            </button>
            <button
              onClick={saveSettings}
              disabled={saving}
              className="flex items-center px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50"
            >
              {saving ? (
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
              ) : (
                <Save className="w-4 h-4 mr-2" />
              )}
              {saving ? 'Saving...' : 'Save Changes'}
            </button>
          </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SystemSettings;