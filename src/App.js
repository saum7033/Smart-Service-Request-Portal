import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { useState, useEffect } from "react";
import Profile from "./requester/Profile";
import SubmitRequest from "./requester/SubmitRequest";
import ServiceStatus from "./requester/ServiceStatus";
import ChangePassword from "./requester/ChangePassword";
import Dashboard from "./admin/Dashboard";
import WorkOrder from "./admin/WorkOrder";
import AdminRequests from "./admin/AdminRequests";
import AssignWorkOrder from "./admin/AssignWorkOrder";
import Assets from "./admin/Assets";
import Technician from "./admin/Technician";
import SellReport from "./admin/SellReport";
import WorkReport from "./admin/WorkReport";
import AdminChangePassword from "./admin/AdminChangePassword";
import Login from "./Login";

function App() {
  const [user, setUser] = useState(JSON.parse(localStorage.getItem('user')));

  useEffect(() => {
    const handleStorageChange = () => {
      setUser(JSON.parse(localStorage.getItem('user')));
    };

    const handleUserChange = () => {
      setUser(JSON.parse(localStorage.getItem('user')));
    };

    window.addEventListener('storage', handleStorageChange);
    window.addEventListener('userChange', handleUserChange);
    return () => {
      window.removeEventListener('storage', handleStorageChange);
      window.removeEventListener('userChange', handleUserChange);
    };
  }, []);

  return (
    <BrowserRouter>
      <Routes>

        {/* Default Route */}
        <Route path="/" element={user ? <Navigate to={user.role === 'ADMIN' ? '/admin/dashboard' : '/requester/profile'} /> : <Login />} />

        <Route path="/login" element={<Login />} />

        <Route path="/requester/profile" element={user ? <Profile /> : <Navigate to="/login" />} />
        <Route path="/requester/submit" element={user ? <SubmitRequest /> : <Navigate to="/login" />} />
        <Route path="/requester/status" element={user ? <ServiceStatus /> : <Navigate to="/login" />} />
        <Route path="/requester/change-password" element={user ? <ChangePassword /> : <Navigate to="/login" />} />

        <Route path="/admin/work-order" element={user && user.role === 'ADMIN' ? <WorkOrder /> : <Navigate to="/login" />} />
        <Route path="/admin/dashboard" element={user && user.role === 'ADMIN' ? <Dashboard /> : <Navigate to="/login" />} />
        <Route path="/admin/requests" element={user && user.role === 'ADMIN' ? <AdminRequests /> : <Navigate to="/login" />} />
        <Route path="/admin/assign-work" element={user && user.role === 'ADMIN' ? <AssignWorkOrder /> : <Navigate to="/login" />} />
        <Route path="/admin/assets" element={user && user.role === 'ADMIN' ? <Assets /> : <Navigate to="/login" />} />
        <Route path="/admin/technicians" element={user && user.role === 'ADMIN' ? <Technician /> : <Navigate to="/login" />} />
        <Route path="/admin/sell-report" element={user && user.role === 'ADMIN' ? <SellReport /> : <Navigate to="/login" />} />
        <Route path="/admin/work-report" element={user && user.role === 'ADMIN' ? <WorkReport /> : <Navigate to="/login" />} />
        <Route path="/admin/change-password" element={user && user.role === 'ADMIN' ? <AdminChangePassword /> : <Navigate to="/login" />} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;
