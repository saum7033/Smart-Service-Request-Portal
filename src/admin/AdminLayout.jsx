import AdminSidebar from "./AdminSidebar";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import "./admin.css";

const AdminLayout = ({ children }) => {
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleLogout = () => {
    localStorage.removeItem('user');
    window.dispatchEvent(new Event('userChange'));
    navigate('/login');
  };

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  return (
    <div className="admin-container">
      <header className="admin-header">
        <button className="hamburger" onClick={toggleSidebar}>☰</button>
        OSMS Admin
        <button onClick={handleLogout} className="logout-btn">Logout</button>
      </header>

      <div className="admin-body">
        <AdminSidebar isOpen={sidebarOpen} />
        <main className="admin-content">{children}</main>
      </div>
    </div>
  );
};

export default AdminLayout;