import { NavLink } from "react-router-dom";

const RequesterSidebar = ({ isOpen }) => {
  return (
    <aside className={`req-sidebar ${isOpen ? 'open' : ''}`}>
      <NavLink to="/requester/profile">Profile</NavLink>
      <NavLink to="/requester/submit">Submit Request</NavLink>
      <NavLink to="/requester/status">Service Status</NavLink>
      <NavLink to="/requester/change-password">Change Password</NavLink>
    </aside>
  );
};

export default RequesterSidebar;
