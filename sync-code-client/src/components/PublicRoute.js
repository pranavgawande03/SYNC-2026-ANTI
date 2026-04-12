import React from 'react';
import { Navigate } from 'react-router-dom';

/**
 * PublicRoute Component
 * Redirects authenticated users away from public pages (login, register)
 * If user has valid token, redirects to editor
 * Otherwise renders the public page
 */
export default function PublicRoute({ children }) {
  const token = localStorage.getItem('token');
  const user = localStorage.getItem('user');

  // If user is authenticated, redirect to editor
  if (token && user) {
    try {
      // Verify user data is valid JSON
      JSON.parse(user);
      return <Navigate to="/editor" replace />;
    } catch (e) {
      // Invalid user data, clear storage and allow access to login
      localStorage.removeItem('token');
      localStorage.removeItem('user');
    }
  }

  // User is not authenticated or data is invalid, render the public page
  return children;
}
