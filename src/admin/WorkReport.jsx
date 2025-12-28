import React, { useState, useEffect } from 'react';
import AdminLayout from './AdminLayout';

const WorkReport = () => {
  const [workReports, setWorkReports] = useState([]);

  useEffect(() => {
    fetch('/api/admin/work-reports')
      .then(response => response.json())
      .then(data => {
        if (Array.isArray(data)) {
          setWorkReports(data);
        } else {
          console.error('Received non-array data:', data);
          setWorkReports([]);
        }
      })
      .catch(error => {
        console.error('Error fetching work reports:', error);
        setWorkReports([]);
      });
  }, []);

  return (
    <AdminLayout>
      <h3>Work Report</h3>
      <div className="admin-card">
        <table className="admin-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Technician</th>
              <th>Requests Completed</th>
            </tr>
          </thead>
          <tbody>
            {Array.isArray(workReports) && workReports.map(report => (
              <tr key={report.id}>
                <td>{report.id}</td>
                <td>{report.technician}</td>
                <td>{report.requestsCompleted}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </AdminLayout>
  );
};

export default WorkReport;