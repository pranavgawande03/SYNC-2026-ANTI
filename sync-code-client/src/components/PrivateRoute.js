import React from 'react';
import { Navigate } from 'react-router-dom';
import { authAPI } from '../services/api';

/**
 * PrivateRoute Component
 * Protects routes that require authentication
 * If no valid token, redirects to login page
 */
export default function PrivateRoute({ children }) {
  const token = localStorage.getItem('token');
  const user = localStorage.getItem('user');

  // Check if user has valid token and user data
  if (!token || !user) {
    // Clear any potentially corrupted data
    authAPI.logout();
    
    // Redirect to login
    return <Navigate to="/" replace />;
  }

  // Validate user data is parseable
  try {
    JSON.parse(user);
  } catch (err) {
    console.error('Invalid user data format:', err);
    // Clear corrupted data and redirect to login
    authAPI.logout();
    return <Navigate to="/" replace />;
  }

  // User is authenticated, render the protected component
  return children;
}
