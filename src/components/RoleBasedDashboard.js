import React from 'react';
import { Navigate } from 'react-router-dom';
import CrmDashboard from '../pages/CrmDashboard';
import AdminDashboard from '../pages/AdminDashboard';

const RoleBasedDashboard = () => {
  const user = JSON.parse(localStorage.getItem('user') || '{}');
  const token = localStorage.getItem('token');

  // Redirect to landing page if no token
  if (!token) {
    return <Navigate to="/" replace />;
  }

  // Route based on user role
  switch (user.role) {
    case 'ADMIN':
      return <AdminDashboard />;
    case 'SALES_REP':
    case 'ANALYST':
    default:
      return <CrmDashboard />;
  }
};

export default RoleBasedDashboard;