import React, { useState, useEffect } from 'react';
import AdminLayout from './AdminLayout';

const Assets = () => {
  const [assets, setAssets] = useState([]);
  const [newAsset, setNewAsset] = useState({ name: '', stock: 0 });

  useEffect(() => {
    fetch('/api/admin/assets')
      .then(response => response.json())
      .then(data => setAssets(data))
      .catch(error => console.error('Error fetching assets:', error));
  }, []);

  const addAsset = () => {
    if (newAsset.name && newAsset.stock > 0) {
      fetch('/api/admin/assets', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(newAsset),
      })
        .then(response => response.json())
        .then(data => {
          setAssets([...assets, data]);
          setNewAsset({ name: '', stock: 0 });
        })
        .catch(error => console.error('Error adding asset:', error));
    }
  };

  return (
    <AdminLayout>
      <h3>Assets</h3>
      <div className="form-card">
        <div className="form-group">
          <label>Asset Name</label>
          <input
            type="text"
            value={newAsset.name}
            onChange={(e) => setNewAsset({ ...newAsset, name: e.target.value })}
          />
        </div>
        <div className="form-group">
          <label>Stock</label>
          <input
            type="number"
            value={newAsset.stock}
            onChange={(e) => setNewAsset({ ...newAsset, stock: parseInt(e.target.value) })}
          />
        </div>
        <div className="btn-row">
          <button onClick={addAsset} className="btn-primary">Add Asset</button>
        </div>
      </div>
      <div className="admin-card">
        <table className="admin-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Stock</th>
            </tr>
          </thead>
          <tbody>
            {assets.map(asset => (
              <tr key={asset.id}>
                <td>{asset.id}</td>
                <td>{asset.name}</td>
                <td>{asset.stock}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </AdminLayout>
  );
};

export default Assets;