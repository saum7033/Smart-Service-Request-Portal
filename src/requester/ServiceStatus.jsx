import React, { useState, useEffect } from "react";
import RequesterLayout from "./RequesterLayout";

const ServiceStatus = () => {
  const [requests, setRequests] = useState([]);
  const [selectedRequest, setSelectedRequest] = useState(null);

  useEffect(() => {
    fetch('/api/requester/requests')
      .then(response => response.json())
      .then(data => setRequests(data))
      .catch(error => console.error('Error fetching requests:', error));
  }, []);

  const handleView = (request) => {
    setSelectedRequest(request);
  };

  return (
    <RequesterLayout>
      <h3>Service Status</h3>

      <div className="admin-card">
        <table className="admin-table">
          <thead>
            <tr>
              <th>Request ID</th>
              <th>Title</th>
              <th>Description</th>
              <th>Status</th>
              <th>Technician</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {requests.map((r) => (
              <tr key={r.id}>
                <td>{r.id}</td>
                <td>{r.title}</td>
                <td>{r.description}</td>
                <td>
                  <span className={`status ${r.status ? r.status.toLowerCase() : 'pending'}`}>
                    {r.status || 'Pending'}
                  </span>
                </td>
                <td>{r.technician?.name || 'Not Assigned'}</td>
                <td>
                  <button className="btn-sm btn-primary" onClick={() => handleView(r)}>View Details</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {selectedRequest && (
        <div className="status-card">
          <h4>Assigned Work Details</h4>

          <table className="status-table">
            <tbody>
              <tr><td>Request ID</td><td>{selectedRequest.id}</td></tr>
              <tr><td>Request Info</td><td>{selectedRequest.title}</td></tr>
              <tr><td>Request Description</td><td>{selectedRequest.description}</td></tr>
              <tr><td>Name</td><td>{selectedRequest.name}</td></tr>
              <tr><td>Address Line 1</td><td>{selectedRequest.address1}</td></tr>
              <tr><td>Address Line 2</td><td>{selectedRequest.address2}</td></tr>
              <tr><td>City</td><td>{selectedRequest.city}</td></tr>
              <tr><td>State</td><td>{selectedRequest.state}</td></tr>
              <tr><td>Pin Code</td><td>{selectedRequest.zip}</td></tr>
              <tr><td>Email</td><td>{selectedRequest.email}</td></tr>
              <tr><td>Mobile</td><td>{selectedRequest.mobile}</td></tr>
              <tr><td>Request Date</td><td>{selectedRequest.requestDate ? new Date(selectedRequest.requestDate).toLocaleDateString() : 'N/A'}</td></tr>
              <tr><td>Assigned Date</td><td>{selectedRequest.assignedDate ? new Date(selectedRequest.assignedDate).toLocaleDateString() : 'Not Assigned'}</td></tr>
              <tr><td>Technician Name</td><td>{selectedRequest.technician?.name || selectedRequest.technician?.username || 'Not Assigned'}</td></tr>
              <tr><td>Customer Sign</td><td>{selectedRequest.name}</td></tr>
              <tr><td>Technician Sign</td><td>{selectedRequest.technician?.name || selectedRequest.technician?.username || 'Not Assigned'}</td></tr>
            </tbody>
          </table>

          <div className="btn-row">
            <button className="btn-primary" onClick={() => window.print()}>
              Print
            </button>
            <button
              className="btn-secondary"
              onClick={() => setSelectedRequest(null)}
            >
              Close
            </button>
          </div>
        </div>
      )}
    </RequesterLayout>
  );
};

export default ServiceStatus;
