import React, { useState, useEffect } from "react";
import AdminLayout from "./AdminLayout";

const technicians = [
  "Amit Kumar",
  "Zahir Khan",
  "Suresh Rao",
];

const WorkOrder = () => {
  const [requests, setRequests] = useState([]);
  const [statusUpdates, setStatusUpdates] = useState({}); // Track status changes per request

  useEffect(() => {
    fetch('/api/admin/work-orders')
      .then(response => response.json())
      .then(data => setRequests(data))
      .catch(error => console.error('Error fetching work orders:', error));
  }, []);

  const handleStatusChange = (id, newStatus) => {
    setStatusUpdates(prev => ({ ...prev, [id]: newStatus }));
  };

  const saveStatus = (id) => {
    const newStatus = statusUpdates[id] || requests.find(r => r.id === id)?.status;
    if (!newStatus) return;

    fetch(`/api/admin/requests/${id}?status=${newStatus}`, {
      method: 'PUT'
    })
    .then(response => {
      if (response.ok) {
        // Refresh requests
        fetch('/api/admin/work-orders')
          .then(response => response.json())
          .then(data => setRequests(data));
        setStatusUpdates(prev => ({ ...prev, [id]: undefined })); // Clear update
      } else {
        alert('Failed to update status');
      }
    })
    .catch(error => console.error('Error updating status:', error));
  };

  return (
    <AdminLayout>
      <h3>Work Order</h3>

      <div className="admin-card">
        <table className="admin-table">
          <thead>
            <tr>
              <th>Request ID</th>
              <th>Title</th>
              <th>Requester</th>
              <th>City</th>
              <th>Technician</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {requests.map((r) => (
              <tr key={r.id}>
                <td>{r.id}</td>
                <td>{r.title}</td>
                <td>{r.requester?.name || 'Unknown'}</td>
                <td>{r.requester?.city || ''}</td>
                <td>{r.technician?.name || 'Not Assigned'}</td>
                <td>
                  <select
                    value={statusUpdates[r.id] || r.status}
                    onChange={(e) => handleStatusChange(r.id, e.target.value)}
                  >
                    <option value="ASSIGNED">ASSIGNED</option>
                    <option value="IN_PROGRESS">IN_PROGRESS</option>
                    <option value="COMPLETED">COMPLETED</option>
                    <option value="CLOSED">CLOSED</option>
                  </select>
                </td>
                <td>
                  <button className="btn-primary btn-sm" onClick={() => saveStatus(r.id)}>
                    Save
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </AdminLayout>
  );
};

export default WorkOrder;
