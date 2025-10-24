// src/pages/AdminDashboard.jsx
import React, { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';

function AdminDashboard() {
  const [pendingArtists, setPendingArtists] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Fetch only users who are artists AND have a pending status
    fetch('http://localhost:3001/users?role=artist&status=pending')
      .then(res => res.json())
      .then(data => {
        setPendingArtists(data);
        setLoading(false);
      });
  }, []);

  const handleApprove = (artistId) => {
    fetch(`http://localhost:3001/users/${artistId}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ status: 'approved' }), // We are only updating the status
  })
  .then(res => res.json())
  .then(() => {
    alert(`Artist ${artistId} has been approved.`);
    // Remove the approved artist from the list on the screen
    setPendingArtists(prevArtists => prevArtists.filter(artist => artist.id !== artistId));
  })
  .catch(err => console.error("Approval failed:", err));
};
  return (
    <>
      <Navbar />
      <div className="container" style={{ paddingTop: '50px' }}>
        <h1>Admin Dashboard</h1>
        <h2 style={{ marginTop: '30px' }}>Pending Artist Approvals</h2>
        {pendingArtists.length === 0 ? (
          <p>No artists are currently pending approval.</p>
        ) : (
          <table style={{ width: '100%', marginTop: '20px' }}>
            <thead>
              <tr>
                <th>Username</th>
                <th>Email</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {pendingArtists.map(artist => (
                <tr key={artist.id}>
                  <td>{artist.username}</td>
                  <td>{artist.email}</td>
                  <td>
                    <button onClick={() => handleApprove(artist.id)} className="btn-submit">
                      Approve
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </>
  );
}

export default AdminDashboard;