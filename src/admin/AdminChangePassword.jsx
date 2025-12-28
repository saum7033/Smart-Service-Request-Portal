import React, { useState } from 'react';
import AdminLayout from './AdminLayout';

const AdminChangePassword = () => {
  const [oldPassword, setOldPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const handleChange = async () => {
    if (newPassword !== confirmPassword) {
      setError('New passwords do not match');
      return;
    }
    const user = JSON.parse(localStorage.getItem('user'));
    if (!user) {
      setError('User not logged in');
      return;
    }
    try {
      const response = await fetch('http://localhost:8080/api/auth/change-password', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          username: user.username,
          oldPassword,
          newPassword,
        }),
      });
      if (response.ok) {
        setMessage('Password changed successfully');
        setOldPassword('');
        setNewPassword('');
        setConfirmPassword('');
        setError('');
      } else {
        const errMsg = await response.text();
        setError(errMsg);
      }
    } catch (err) {
      setError('An error occurred');
    }
  };

  return (
    <AdminLayout>
      <h3>Change Password</h3>
      <div className="form-card">
        {error && <p className="error">{error}</p>}
        {message && <p className="message">{message}</p>}
        <div className="form-group">
          <label>Old Password</label>
          <input
            type="password"
            value={oldPassword}
            onChange={(e) => setOldPassword(e.target.value)}
          />
        </div>
        <div className="form-group">
          <label>New Password</label>
          <input
            type="password"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
          />
        </div>
        <div className="form-group">
          <label>Confirm New Password</label>
          <input
            type="password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
          />
        </div>
        <div className="btn-row">
          <button onClick={handleChange} className="btn-primary">Change</button>
        </div>
      </div>
    </AdminLayout>
  );
};

export default AdminChangePassword;