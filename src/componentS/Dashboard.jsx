import React, { useState } from "react";
import { FaSearch } from "react-icons/fa";

function Dashboard({ employees = [] }) { // <- default empty array
  const [search, setSearch] = useState("");

  const filtered = employees.filter(
    (e) =>
      e.name.toLowerCase().includes(search.toLowerCase()) ||
      e.position?.toLowerCase().includes(search.toLowerCase()) ||
      e.company?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={{ minHeight: "50vh", background: "#f0f4ff", padding: "32px" }}>
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        <h1 style={{ fontSize: "32px", fontWeight: "bold", color: "#4c1d95", marginBottom: "16px" }}>
          Employee Dashboard
        </h1>

        {/* Search */}
        <div style={{ position: "relative", marginBottom: "24px" }}>
          <FaSearch style={{ position: "absolute", left: "12px", top: "14px", color: "#888" }} />
          <input
            type="text"
            placeholder="Search employees..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{
              padding: "12px 12px 12px 40px",
              width: "300px",
              border: "1px solid #ccc",
              borderRadius: "8px",
              fontSize: "16px",
              outline: "none",
            }}
          />
        </div>

        {/* Table */}
        <table style={{ width: "100%", borderCollapse: "collapse", marginBottom: "24px" }}>
          <thead style={{ background: "#6366f1", color: "white" }}>
            <tr>
              <th style={{ padding: "12px", textAlign: "left" }}>Name</th>
              <th style={{ padding: "12px", textAlign: "left" }}>Position</th>
              <th style={{ padding: "12px", textAlign: "left" }}>Company</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((emp) => (
              <tr key={emp.id} style={{ borderBottom: "1px solid #eee" }}>
                <td style={{ padding: "12px" }}>{emp.name}</td>
                <td style={{ padding: "12px" }}>{emp.position}</td>
                <td style={{ padding: "12px" }}>{emp.company}</td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr>
                <td colSpan={3} style={{ textAlign: "center", padding: "20px", color: "#6b7280" }}>
                  {employees.length === 0 ? "No employees added yet" : "No matching employees"}
                </td>
              </tr>
            )}
          </tbody>
        </table>

        {/* Stats */}
        <div style={{ fontSize: "18px", color: "#4b5563" }}>
          <p>
            Total Employees: <strong style={{ color: "#4f46e5" }}>{employees.length}</strong> | 
            Companies: <strong style={{ color: "#7c3aed" }}>{new Set(employees.map(e => e.company)).size}</strong>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
