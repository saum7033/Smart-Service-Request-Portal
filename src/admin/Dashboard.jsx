import React, { useState, useEffect } from "react";
import AdminLayout from "./AdminLayout";

const Dashboard = () => {
  const [stats, setStats] = useState({});

  useEffect(() => {
    fetch('/api/admin/dashboard')
      .then(response => response.json())
      .then(data => setStats(data))
      .catch(error => console.error('Error fetching dashboard stats:', error));
  }, []);

  const statItems = [
    { title: "Total Requests", value: stats.totalRequests || 0, className: "kpi-primary" },
    { title: "Pending Requests", value: stats.pendingRequests || 0, className: "kpi-warning" },
    { title: "Assigned Requests", value: stats.assignedRequests || 0, className: "kpi-info" },
    { title: "Completed Requests", value: stats.completedRequests || 0, className: "kpi-success" },
    { title: "Technicians", value: stats.technicians || 0, className: "kpi-dark" },
    { title: "Assets", value: stats.assets || 0, className: "kpi-secondary" },
  ];

  return (
    <AdminLayout>
      <h3>Dashboard</h3>

      <div className="kpi-grid">
        {statItems.map((s, i) => (
          <div key={i} className={`kpi-card ${s.className}`}>
            <div className="kpi-value">{s.value}</div>
            <div className="kpi-title">{s.title}</div>
          </div>
        ))}
      </div>
    </AdminLayout>
  );
};

export default Dashboard;
