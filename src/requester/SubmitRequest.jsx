import React, { useState, useEffect } from "react";
import RequesterLayout from "./RequesterLayout";

const SubmitRequest = () => {

  const [user, setUser] = useState({});

  useEffect(() => {
    fetch('/api/requester/profile')
      .then(response => response.json())
      .then(data => {
        setUser(data);
        setForm(prev => ({
          ...prev,
          name: data.username,
          email: data.email
        }));
      })
      .catch(error => console.error('Error fetching profile:', error));
  }, []);


  const [form, setForm] = useState({
    requestInfo: "",
    description: "",
    name: "",
    address1: "",
    address2: "",
    city: "",
    state: "",
    zip: "",
    email: "",
    mobile: "",
    date: "",
  });

  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleReset = () => {
    setForm({
      requestInfo: "",
      description: "",
      name: user.username,
      address1: "",
      address2: "",
      city: "",
      state: "",
      zip: "",
      email: "",
      mobile: "",
      date: "",
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const requestData = {
      title: form.requestInfo,
      description: form.description,
      name: form.name,
      address1: form.address1,
      address2: form.address2,
      city: form.city,
      state: form.state,
      zip: form.zip,
      email: form.email,
      mobile: form.mobile,
      requestDate: form.date ? new Date(form.date).toISOString() : null,
      requester: user,
      status: "PENDING"
    };
    fetch('/api/requester/requests', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(requestData)
    })
    .then(response => {
      if (response.ok) {
        setMessage("Request submitted successfully!");
        handleReset();
      } else {
        setMessage("Failed to submit request.");
      }
    })
    .catch(error => {
      console.error('Error submitting request:', error);
      setMessage("An error occurred. Please try again.");
    });
  };

  return (
    <RequesterLayout>
      <h3>Submit Request</h3>
      {message && <div className="message">{message}</div>}

      <form className="req-form" onSubmit={handleSubmit}>
        <label>Request Info</label>
        <input
          name="requestInfo"
          placeholder="Request Info"
          value={form.requestInfo}
          onChange={handleChange}
          required
        />

        <label>Description</label>
        <input
          name="description"
          placeholder="Write Description"
          value={form.description}
          onChange={handleChange}
          required
        />

        <label>Name</label>
        <input name="name" value={form.name} disabled />

        <div className="grid-2">
          <div>
            <label>Address Line 1</label>
            <input
              name="address1"
              placeholder="House No. 123"
              value={form.address1}
              onChange={handleChange}
            />
          </div>

          <div>
            <label>Address Line 2</label>
            <input
              name="address2"
              placeholder="Railway Colony"
              value={form.address2}
              onChange={handleChange}
            />
          </div>
        </div>

        <div className="grid-3">
          <div>
            <label>City</label>
            <input name="city" value={form.city} onChange={handleChange} />
          </div>

          <div>
            <label>State</label>
            <input name="state" value={form.state} onChange={handleChange} />
          </div>

          <div>
            <label>Zip</label>
            <input name="zip" value={form.zip} onChange={handleChange} />
          </div>
        </div>

        <div className="grid-3">
          <div>
            <label>Email</label>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
            />
          </div>

          <div>
            <label>Mobile</label>
            <input
              name="mobile"
              value={form.mobile}
              onChange={handleChange}
            />
          </div>

          <div>
            <label>Date</label>
            <input
              type="date"
              name="date"
              value={form.date}
              onChange={handleChange}
            />
          </div>
        </div>

        <div className="btn-row">
          <button className="btn-primary" type="submit">
            Submit
          </button>
          <button className="btn-secondary" type="button" onClick={handleReset}>
            Reset
          </button>
        </div>
      </form>
    </RequesterLayout>
  );
};

export default SubmitRequest;
