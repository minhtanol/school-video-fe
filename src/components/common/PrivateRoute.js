import React from 'react';
import { Navigate } from 'react-router-dom';
import authService from '../../services/authService';

const PrivateRoute = ({ children, allowedRoles }) => {
  const { role, token } = authService.getCurrentUser();
  if (!token) return <Navigate to="/login" />;
  if (allowedRoles && !allowedRoles.includes(role)) {
    return <Navigate to="/login" />;
  }
  return children;
};

export default PrivateRoute;