// src/pages/CreateCoursePage.jsx
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

function CreateCoursePage() {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [duration, setDuration] = useState('');
  const [price, setPrice] = useState('');
  const { currentUser } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!currentUser) {
      alert("You must be logged in to create a course.");
      return;
    }

    const newCourse = {
      title,
      description,
      duration,
      price: parseInt(price),
      artistId: currentUser.id,
      artistName: currentUser.username,
    };

    fetch('http://localhost:3001/courses', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newCourse),
    })
    .then(res => res.json())
    .then(course => {
      alert(`Course "${course.title}" created successfully!`);
      navigate('/courses'); // Redirect to the list of all courses
    })
    .catch(err => console.error("Error creating course:", err));
  };

  return (
    <div className="container" style={{ paddingTop: '50px' }}>
      <div className="form-container">
        <h1>Create a New Course</h1>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Course Title</label>
            <input type="text" className="form-input" value={title} onChange={(e) => setTitle(e.target.value)} required />
          </div>
          <div className="form-group">
            <label className="form-label">Description</label>
            <textarea className="form-input" value={description} onChange={(e) => setDescription(e.target.value)} required></textarea>
          </div>
          <div className="form-group">
            <label className="form-label">Duration (e.g., 6 weeks)</label>
            <input type="text" className="form-input" value={duration} onChange={(e) => setDuration(e.target.value)} required />
          </div>
          <div className="form-group">
            <label className="form-label">Price (₹)</label>
            <input type="number" className="form-input" value={price} onChange={(e) => setPrice(e.target.value)} required />
          </div>
          <div className="form-actions">
            <button type="submit" className="btn btn-submit">Create Course</button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default CreateCoursePage;