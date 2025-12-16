import React from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';

export default function TaskChart({ tasks }) {
  // Count tasks by status for a simple bar chart
  const statusCounts = ['Pending', 'In Progress', 'Completed'].map(status => ({
    status,
    count: tasks.filter(t => t.status === status).length
  }));

  return (
    <div style={{ width: '100%', maxWidth: 500, margin: '0 auto 24px auto', background: 'rgba(24,28,47,0.85)', borderRadius: 16, padding: 16 }}>
      <h3 style={{ color: '#21d4fd', marginBottom: 8 }}>Task Status Overview</h3>
      <ResponsiveContainer width="100%" height={220}>
        <BarChart data={statusCounts}>
          <CartesianGrid strokeDasharray="3 3" stroke="#333" />
          <XAxis dataKey="status" stroke="#fff" />
          <YAxis allowDecimals={false} stroke="#fff" />
          <Tooltip />
          <Bar dataKey="count" fill="#21d4fd" radius={[8,8,0,0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
