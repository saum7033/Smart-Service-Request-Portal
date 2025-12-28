import React, { useState } from "react";
import RequesterLayout from "./RequesterLayout";

const ChangePassword = () => {
  const [form, setForm] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (form.newPassword !== form.confirmPassword) {
      setError("New password and confirm password do not match");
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
          oldPassword: form.currentPassword,
          newPassword: form.newPassword,
        }),
      });
      if (response.ok) {
        setMessage('Password changed successfully');
        setForm({ currentPassword: '', newPassword: '', confirmPassword: '' });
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
    <RequesterLayout>
      <h3>Change Password</h3>

      <form className="password-card" onSubmit={handleSubmit}>
        {error && <p className="error">{error}</p>}
        {message && <p className="message">{message}</p>}
        <label>Current Password</label>
        <input
          type="password"
          name="currentPassword"
          value={form.currentPassword}
          onChange={handleChange}
          required
        />

        <label>New Password</label>
        <input
          type="password"
          name="newPassword"
          value={form.newPassword}
          onChange={handleChange}
          required
        />

        <label>Confirm Password</label>
        <input
          type="password"
          name="confirmPassword"
          value={form.confirmPassword}
          onChange={handleChange}
          required
        />

        <button className="btn-primary" type="submit" style={{marginTop:"10px"}}>
          Update Password
        </button>
      </form>
    </RequesterLayout>
  );
};

export default ChangePassword;
