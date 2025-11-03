import React from 'react';

export default function AdminDashboard() {
  return (
    <div>
      <h2>Admin Dashboard</h2>
      <button style={{ color: 'red' }}>Create Feedback Forms</button>
      <button>View Submitted Feedback</button>
      <button style={{ color: 'red' }}>Analyze Feedback (Charts, Reports)</button>
    </div>
  );
}
