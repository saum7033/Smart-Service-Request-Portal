import { useState, useEffect } from "react";
import AdminLayout from "./AdminLayout";

const AdminRequests = () => {
  const [requests, setRequests] = useState([]);
  const [search, setSearch] = useState("");
  const [technicians, setTechnicians] = useState([]);
  const [showAssignModal, setShowAssignModal] = useState(false);
  const [selectedRequestId, setSelectedRequestId] = useState(null);
  const [selectedTechnicianId, setSelectedTechnicianId] = useState('');
  const [showViewModal, setShowViewModal] = useState(false);
  const [selectedRequest, setSelectedRequest] = useState(null);
  const [showTechniciansModal, setShowTechniciansModal] = useState(false);

  useEffect(() => {
    fetch('/api/admin/requests')
      .then(response => response.json())
      .then(data => setRequests(data))
      .catch(error => console.error('Error fetching requests:', error));
  }, []);

  useEffect(() => {
    fetch('/api/admin/technicians')
      .then(response => response.json())
      .then(data => setTechnicians(data))
      .catch(error => console.error('Error fetching technicians:', error));
  }, []);

  const filtered = requests.filter(
    (r) =>
      r.id.toString().toLowerCase().includes(search.toLowerCase()) ||
      (r.requester?.name && r.requester.name.toLowerCase().includes(search.toLowerCase())) ||
      (r.requester?.username && r.requester.username.toLowerCase().includes(search.toLowerCase()))
  );

  const handleAssign = (requestId) => {
    setSelectedRequestId(requestId);
    setShowAssignModal(true);
  };

  const assignRequest = () => {
    fetch(`/api/admin/assign?requestId=${selectedRequestId}&technicianId=${selectedTechnicianId}`, {
      method: 'POST'
    })
    .then(response => {
      if (response.ok) {
        setShowAssignModal(false);
        setSelectedTechnicianId('');
        // refresh requests
        fetch('/api/admin/requests')
          .then(response => response.json())
          .then(data => {
            setRequests(data);
            // update selectedRequest if it's the assigned one
            if (selectedRequest && selectedRequest.id === selectedRequestId) {
              const updated = data.find(r => r.id === selectedRequestId);
              if (updated) setSelectedRequest(updated);
            }
          });
      } else {
        alert('Failed to assign');
      }
    })
    .catch(error => console.error('Error assigning:', error));
  };

  const handleView = (request) => {
    setSelectedRequest(request);
    setShowViewModal(true);
  };

  const handleViewTechnicians = () => {
    setShowTechniciansModal(true);
  };

  return (
    <AdminLayout>
      <h3>Service Requests</h3>

      <div className="search-row">
        <input
          type="text"
          placeholder="Search by ID or Requester"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="admin-card">
        <table className="admin-table">
          <thead>
            <tr>
              <th>Request ID</th>
              <th>Requester</th>
              <th>Title</th>
              <th>Description</th>
              <th>Status</th>
              <th>Technician</th>
              <th>Assigned Date</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((r) => (
              <tr key={r.id}>
                <td>{r.id}</td>
                <td>{r.requester?.username || 'Unknown'}</td>
                <td>{r.title}</td>
                <td>{r.description}</td>
                <td>
                  <span className={`status ${r.status ? r.status.toLowerCase() : 'pending'}`}>
                    {r.status || 'Pending'}
                  </span>
                </td>
                <td>{r.technician?.name || r.technician?.username || 'Not Assigned'}</td>
                <td>{r.assignedDate ? new Date(r.assignedDate).toLocaleDateString() : 'Not Assigned'}</td>
                <td>
                  <button className="btn-sm btn-primary" onClick={() => handleView(r)}>View</button>
                  {(r.status?.toLowerCase() === 'pending' || !r.status) && (
                    <>
                      <button className="btn-sm btn-secondary" onClick={() => handleAssign(r.id)}>Assign</button>
                      <button className="btn-sm btn-info" onClick={handleViewTechnicians}>View Technicians</button>
                    </>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {showAssignModal && (
        <div className="modal" style={{ display: 'block', position: 'fixed', zIndex: 1, left: 0, top: 0, width: '100%', height: '100%', overflow: 'auto', backgroundColor: 'rgba(0,0,0,0.4)' }}>
          <div className="modal-content" style={{ backgroundColor: '#fefefe', margin: '15% auto', padding: '20px', border: '1px solid #888', width: '80%', maxWidth: '400px' }}>
            <h4>Assign Technician</h4>
            <select value={selectedTechnicianId} onChange={(e) => setSelectedTechnicianId(e.target.value)}>
              <option value="">Select Technician</option>
              {technicians.map(t => <option key={t.id} value={t.id}>{t.name || t.username}</option>)}
            </select>
            <br /><br />
            <button onClick={assignRequest} disabled={!selectedTechnicianId}>Assign</button>
            <button onClick={() => { setShowAssignModal(false); setSelectedTechnicianId(''); }}>Cancel</button>
          </div>
        </div>
      )}

      {showViewModal && selectedRequest && (
        <div className="modal" style={{ display: 'block', position: 'fixed', zIndex: 1, left: 0, top: 0, width: '100%', height: '100%', overflow: 'auto', backgroundColor: 'rgba(0,0,0,0.4)' }}>
          <div className="modal-content" style={{ backgroundColor: '#fefefe', margin: '15% auto', padding: '20px', border: '1px solid #888', width: '80%', maxWidth: '600px' }}>
            <h4>Request Details</h4>
            <p><strong>ID:</strong> {selectedRequest.id}</p>
            <p><strong>Requester:</strong> {selectedRequest.requester?.username || 'Unknown'}</p>
            <p><strong>Title:</strong> {selectedRequest.title}</p>
            <p><strong>Description:</strong> {selectedRequest.description}</p>
            <p><strong>Name:</strong> {selectedRequest.name}</p>
            <p><strong>Address:</strong> {selectedRequest.address1} {selectedRequest.address2}, {selectedRequest.city}, {selectedRequest.state} {selectedRequest.zip}</p>
            <p><strong>Email:</strong> {selectedRequest.email}</p>
            <p><strong>Mobile:</strong> {selectedRequest.mobile}</p>
            <p><strong>Request Date:</strong> {selectedRequest.requestDate ? new Date(selectedRequest.requestDate).toLocaleDateString() : 'N/A'}</p>
            <p><strong>Status:</strong> {selectedRequest.status || 'Pending'}</p>
            <p><strong>Technician:</strong> {selectedRequest.technician?.name || selectedRequest.technician?.username || 'Not Assigned'}</p>
            <p><strong>Assigned Date:</strong> {selectedRequest.assignedDate ? new Date(selectedRequest.assignedDate).toLocaleDateString() : 'N/A'}</p>
            {selectedRequest.status === 'COMPLETED' && selectedRequest.completedDate && (
              <p><strong>Completed Date:</strong> {new Date(selectedRequest.completedDate).toLocaleDateString()}</p>
            )}
            <button onClick={() => setShowViewModal(false)}>Close</button>
          </div>
        </div>
      )}

      {showTechniciansModal && (
        <div className="modal" style={{ display: 'block', position: 'fixed', zIndex: 1, left: 0, top: 0, width: '100%', height: '100%', overflow: 'auto', backgroundColor: 'rgba(0,0,0,0.4)' }}>
          <div className="modal-content" style={{ backgroundColor: '#fefefe', margin: '15% auto', padding: '20px', border: '1px solid #888', width: '80%', maxWidth: '600px' }}>
            <h4>Technicians</h4>
            <ul>
              {technicians.map(t => <li key={t.id}>{t.name} ({t.username})</li>)}
            </ul>
            <button onClick={() => setShowTechniciansModal(false)}>Close</button>
          </div>
        </div>
      )}
    </AdminLayout>
  );
};

export default AdminRequests;
