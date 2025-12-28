import RequesterSidebar from "./RequesterSidebar";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import "./Requester.css";

const RequesterLayout = ({ children }) => {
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
    <div className="req-container">
      <header className="req-header">
        <button className="hamburger" onClick={toggleSidebar}>☰</button>
        OSMS Requester
        <button onClick={handleLogout} className="logout-btn">Logout</button>
      </header>

      <div className="req-body">
        <RequesterSidebar isOpen={sidebarOpen} />
        <main className="req-content">{children}</main>
      </div>
    </div>
  );
};

export default RequesterLayout;
