import React, { useState, useEffect } from 'react';
import AdminLayout from './AdminLayout';

const Technician = () => {
  const [technicians, setTechnicians] = useState([]);
  const [newTech, setNewTech] = useState({ name: '', specialization: '' });

  useEffect(() => {
    fetch('/api/admin/technicians')
      .then(response => response.json())
      .then(data => setTechnicians(data))
      .catch(error => console.error('Error fetching technicians:', error));
  }, []);

  const addTechnician = () => {
    if (newTech.name && newTech.specialization) {
      fetch('/api/admin/technicians', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ username: newTech.name, password: 'default', role: 'TECHNICIAN', specialization: newTech.specialization }),
      })
        .then(response => response.json())
        .then(data => {
          setTechnicians([...technicians, data]);
          setNewTech({ name: '', specialization: '' });
        })
        .catch(error => console.error('Error adding technician:', error));
    }
  };

  return (
    <AdminLayout>
      <h3>Technicians</h3>
      <div className="form-card">
        <div className="form-group">
          <label>Technician Name</label>
          <input
            type="text"
            value={newTech.name}
            onChange={(e) => setNewTech({ ...newTech, name: e.target.value })}
          />
        </div>
        <div className="form-group">
          <label>Specialization</label>
          <input
            type="text"
            value={newTech.specialization}
            onChange={(e) => setNewTech({ ...newTech, specialization: e.target.value })}
          />
        </div>
        <div className="btn-row">
          <button onClick={addTechnician} className="btn-primary">Add Technician</button>
        </div>
      </div>
      <div className="admin-card" style={{marginTop: "20px"}}>
        <table className="admin-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Specialization</th>
            </tr>
          </thead>
          <tbody>
            {technicians.map(tech => (
              <tr key={tech.id}>
                <td>{tech.id}</td>
                <td>{tech.username}</td>
                <td>{tech.specialization}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </AdminLayout>
  );
};

export default Technician;