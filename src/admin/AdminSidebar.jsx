import React from "react";
import { NavLink } from "react-router-dom";

const AdminSidebar = ({ isOpen }) => {
  return (
    <aside className={`admin-sidebar ${isOpen ? 'open' : ''}`}>
      <NavLink to="/admin/dashboard">Dashboard</NavLink>
      <NavLink to="/admin/work-order">Work Order</NavLink>
      <NavLink to="/admin/requests">Requests</NavLink>
      <NavLink to="/admin/assets">Assets</NavLink>
      <NavLink to="/admin/technicians">Technician</NavLink>
      <NavLink to="/admin/sell-report">Sell Report</NavLink>
      <NavLink to="/admin/work-report">Work Report</NavLink>
      <NavLink to="/admin/change-password">Change Password</NavLink>
    </aside>
  );
};

export default AdminSidebar;
