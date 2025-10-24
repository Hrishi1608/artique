// src/App.jsx
import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import './assets/guestPage.css';

// Import all your page components
import GuestPage from './pages/GuestPage';
import LoginPage from './pages/LoginPage';
import MarketplacePage from './pages/MarketplacePage';
import ArtistSignUpPage from './pages/ArtistSignUpPage';
import ArtistProfilePage from './pages/ArtistProfilePage';
import AddProductPage from './pages/AddProductPage';
import CreateCoursePage from './pages/CreateCoursePage';
import CoursesListPage from './pages/CourseListPage';
import AdminDashboard from './pages/AdminDashboard';
import AdminRoute from './components/AdminRoute';

function App() {
  return (
    <BrowserRouter>
      <div className="ambient-bg">
        <div className="ambient-shape shape-1"></div>
        <div className="ambient-shape shape-2"></div>
      </div>

      {/* You should only have one <Routes> block */}
      <Routes>
        <Route index element={<GuestPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/marketplace" element={<MarketplacePage />} />
        <Route path="/signup/artist" element={<ArtistSignUpPage />} />
        <Route path="/artist/:artistId" element={<ArtistProfilePage />} />
        <Route path="/products/new" element={<AddProductPage />} />
        <Route path="/courses/new" element={<CreateCoursePage />} />
        <Route path="/courses" element={<CoursesListPage />} />
        <Route
          path="/admin"
          element={
            <AdminRoute>
              <AdminDashboard />
            </AdminRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;