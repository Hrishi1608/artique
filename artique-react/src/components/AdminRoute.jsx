// src/components/AdminRoute.jsx
import React from 'react';
import { useAuth } from '../context/AuthContext';
import { Navigate } from 'react-router-dom';

function AdminRoute({ children }) {
  const { currentUser } = useAuth();

  // If there's no user or the user is not an admin, redirect them to the homepage.
  if (!currentUser || currentUser.role !== 'admin') {
    return <Navigate to="/" />;
  }

  // If the user is an admin, show the page they were trying to access.
  return children;
}

export default AdminRoute;