// src/context/AuthContext.jsx
import React, { createContext, useContext, useState, useEffect } from 'react';

// 1. Create the context
const AuthContext = createContext(null);

// 2. Create the provider component
export function AuthProvider({ children }) {
  // We'll use 'user' instead of 'currentUser' to match our code
  const [user, setUser] = useState(null);

  // 3. NEW: Check localStorage when the app first loads
  // This keeps the user logged in even after a page refresh
  useEffect(() => {
    const storedUser = localStorage.getItem('artique_user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []); // The empty [] means this runs only once on app start

  // 4. UPDATED: The login function
  const login = (userData) => {
    // userData will be the { artist_id, username } object from your API
    const userToStore = {
        id: userData.artist_id, // Standardize on 'id'
        username: userData.username,
        role: 'artist' // We can add this role
    };
    
    // Save to localStorage (as a string)
    localStorage.setItem('artique_user', JSON.stringify(userToStore));
    
    // Save to state
    setUser(userToStore);
  };

  // 5. UPDATED: The logout function
  const logout = () => {
    // Remove from localStorage
    localStorage.removeItem('artique_user');
    
    // Remove from state
    setUser(null);
  };

  // 6. Pass the values to all children
  // We provide 'user' to match our new state variable
  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

// 7. Your custom hook (this is perfect)
export function useAuth() {
  return useContext(AuthContext);
}