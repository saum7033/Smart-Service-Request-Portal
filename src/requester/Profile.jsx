import React, { useState, useEffect } from "react";
import RequesterLayout from "./RequesterLayout";

const Profile = () => {
  const [user, setUser] = useState({});

  useEffect(() => {
    fetch('/api/requester/profile')
      .then(response => response.json())
      .then(data => setUser(data))
      .catch(error => console.error('Error fetching profile:', error));
  }, []);

  return (
    <RequesterLayout>
      <h3>Profile</h3>

      <div className="profile-card">
        <div className="form-group">
          <label>Email</label>
          <input value={user.email || ''} disabled />
        </div>

        <div className="form-group">
          <label>Name</label>
          <input value={user.username || ''} />
        </div>

        <button className="btn-primary">Update</button>
      </div>

    </RequesterLayout>
  );
};

export default Profile;
