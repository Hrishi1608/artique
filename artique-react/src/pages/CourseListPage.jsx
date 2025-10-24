// src/pages/CoursesListPage.jsx
import React, { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
// You'll want to create a CSS file for this page's specific styles
// import '../assets/Courses.css'; 

function CoursesListPage() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('http://localhost:3001/courses')
      .then(res => res.json())
      .then(data => {
        setCourses(data);
        setLoading(false);
      });
  }, []);

  if (loading) return <div>Loading courses...</div>;

  return (
    <>
      <Navbar />
      <div className="container" style={{ paddingTop: '50px' }}>
        <h1 style={{ marginBottom: '30px' }}>Available Courses</h1>
        <div className="classes-grid"> {/* Reusing class from ArtistProfile.css */}
          {courses.map(course => (
            <div className="class-card" key={course.id}>
              <div className="class-info">
                <h3 className="class-title">{course.title}</h3>
                <p style={{color: '#666', marginBottom: '10px' }}>By {course.artistName}</p>
                <p className="class-description">{course.description}</p>
                <div className="class-meta">
                  <span className="class-duration">⏱️ {course.duration}</span>
                  <span style={{ fontSize: '1.2rem', fontWeight: 'bold' }}>₹{course.price}</span>
                </div>
                <button className="enroll-btn" style={{width: '100%', marginTop: '15px'}}>Enroll Now</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

export default CoursesListPage;