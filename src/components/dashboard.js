import React from "react";

export default function Dashboard() {
  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h1>Dashboard</h1>

      {/* Stats Section */}
      <div style={{ display: "flex", gap: "20px", marginBottom: "20px" }}>
        <div style={{ background: "#007bff", color: "white", padding: "20px", borderRadius: "8px", flex: 1 }}>
          <h3>Total Students</h3>
          <p style={{ fontSize: "20px" }}>1,250</p>
        </div>
        <div style={{ background: "#28a745", color: "white", padding: "20px", borderRadius: "8px", flex: 1 }}>
          <h3>Semester Fees</h3>
          <p style={{ fontSize: "20px" }}>₹5,00,000</p>
        </div>
        <div style={{ background: "#ffc107", color: "black", padding: "20px", borderRadius: "8px", flex: 1 }}>
          <h3>Pending Fees</h3>
          <p style={{ fontSize: "20px" }}>₹50,000</p>
        </div>
      </div>

      {/* Table */}
      <h2>Recent Students</h2>
      <table border="1" cellPadding="10" style={{ width: "100%", borderCollapse: "collapse" }}>
        <thead style={{ background: "#f4f4f4" }}>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Course</th>
            <th>Date</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Rahul Satla</td>
            <td>rahul@example.com</td>
            <td>B.Tech</td>
            <td>2025-08-06</td>
          </tr>
          <tr>
            <td>Priya Sharma</td>
            <td>priya@example.com</td>
            <td>MBA</td>
            <td>2025-08-05</td>
          </tr>
          <tr>
            <td>Arjun Verma</td>
            <td>arjun@example.com</td>
            <td>B.Sc</td>
            <td>2025-08-04</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}
