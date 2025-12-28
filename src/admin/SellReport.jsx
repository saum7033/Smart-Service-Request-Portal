import React, { useState, useEffect } from 'react';
import AdminLayout from './AdminLayout';

const SellReport = () => {
  const [reports, setReports] = useState([]);

  useEffect(() => {
    fetch('/api/admin/sell-reports')
      .then(response => response.json())
      .then(data => {
        if (Array.isArray(data)) {
          setReports(data);
        } else {
          console.error('Received non-array data:', data);
          setReports([]);
        }
      })
      .catch(error => {
        console.error('Error fetching sell reports:', error);
        setReports([]);
      });
  }, []);

  return (
    <AdminLayout>
      <h3>Sell Report</h3>
      <div className="admin-card">
        <table className="admin-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Item</th>
              <th>Sold</th>
              <th>Revenue</th>
            </tr>
          </thead>
          <tbody>
            {Array.isArray(reports) && reports.map(report => (
              <tr key={report.id}>
                <td>{report.id}</td>
                <td>{report.item}</td>
                <td>{report.sold}</td>
                <td>${report.revenue}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </AdminLayout>
  );
};

export default SellReport;