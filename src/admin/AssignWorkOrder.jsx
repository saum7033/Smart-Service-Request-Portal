import React, { useState } from "react";
import AdminLayout from "./AdminLayout";

const technicians = [
  { id: 1, name: "Ravi Kumar", skill: "Electrical" },
  { id: 2, name: "Suresh Patel", skill: "IT Support" },
  { id: 3, name: "Amit Verma", skill: "HVAC" },
];

const AssignWorkOrder = () => {
  const [form, setForm] = useState({
    requestId: "",
    technician: "",
    priority: "Medium",
    expectedDate: "",
    remarks: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Assigned Work Order:", form);
    alert("Work order assigned successfully");
  };

  return (
    <AdminLayout>
      <h3>Assign Work Order</h3>

      <div className="form-card">
        <form onSubmit={handleSubmit}>
          <label>Request ID</label>
          <input
            type="text"
            name="requestId"
            placeholder="SR-1001"
            value={form.requestId}
            onChange={handleChange}
            required
          />

          <label>Assign Technician</label>
          <select
            name="technician"
            value={form.technician}
            onChange={handleChange}
            required
          >
            <option value="">-- Select Technician --</option>
            {technicians.map((t) => (
              <option key={t.id} value={t.name}>
                {t.name} ({t.skill})
              </option>
            ))}
          </select>

          <div className="grid-2">
            <div>
              <label>Priority</label>
              <select
                name="priority"
                value={form.priority}
                onChange={handleChange}
              >
                <option>High</option>
                <option>Medium</option>
                <option>Low</option>
              </select>
            </div>

            <div>
              <label>Expected Completion Date</label>
              <input
                type="date"
                name="expectedDate"
                value={form.expectedDate}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <label>Remarks</label>
          <textarea
            name="remarks"
            rows="3"
            value={form.remarks}
            onChange={handleChange}
          />

          <div className="btn-row">
            <button type="submit" className="btn-primary">
              Assign Work Order
            </button>
          </div>
        </form>
      </div>
    </AdminLayout>
  );
};

export default AssignWorkOrder;
