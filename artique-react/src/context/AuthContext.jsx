// src/context/AuthContext.jsx
import React, { createContext, useState, useContext } from 'react';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(null);

  const login = (user) => {
    setCurrentUser(user);
    // In a real app, you'd also save a token to localStorage here
  };

  const logout = () => {
    setCurrentUser(null);
    // And remove the token from localStorage
  };

  const value = { currentUser, login, logout };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

// A custom hook to make it easier to use the auth context
export function useAuth() {
  return useContext(AuthContext);
}