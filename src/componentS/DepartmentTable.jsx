// src/components/Department.jsx
import React, { useState, useEffect, useRef } from "react";
import { FaEdit, FaTrash, FaSearch, FaPlus } from "react-icons/fa";

const DepartmentTable = () => {
  const [formData, setFormData] = useState({ DPID: "", salary: "" });
  const [departments, setDepartments] = useState([]);
  const [editIndex, setEditIndex] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [showForm, setShowForm] = useState(false);
  const inputRef = useRef(null);

  useEffect(() => {
    if (showForm && inputRef.current) {
      inputRef.current.focus();
    }
  }, [showForm]);

  const filteredDepts = departments.filter((dept) =>
    dept.DPID.toLowerCase().includes(searchTerm.toLowerCase()) ||
    dept.salary.includes(searchTerm)
  );

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.DPID.trim() || !formData.salary) {
      alert("Please fill both DPID and Salary!");
      return;
    }

    if (editIndex !== null) {
      const updated = [...departments];
      updated[editIndex] = { ...formData };
      setDepartments(updated);
      setEditIndex(null);
    } else {
      setDepartments([...departments, { ...formData }]);
    }
    setFormData({ DPID: "", salary: "" });
    setShowForm(false);
  };

  const handleEdit = (index) => {
    setFormData(departments[index]);
    setEditIndex(index);
    setShowForm(true);
  };

  const handleDelete = (index) => {
    if (window.confirm("Delete this department permanently?")) {
      setDepartments(departments.filter((_, i) => i !== index));
      if (editIndex === index) {
        setEditIndex(null);
        setFormData({ DPID: "", salary: "" });
      }
    }
  };

  const handleCancel = () => {
    setFormData({ DPID: "", salary: "" });
    setEditIndex(null);
    setShowForm(false);
  };

  return (
    <div style={{
      minHeight: "100vh",
      background: "#f0f4ff",
      padding: "32px",
      fontFamily: "Arial, sans-serif"
    }}>
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>

        {/* Header */}
        <header style={{
          display: "flex",
          flexDirection: "column",
          gap: "16px",
          marginBottom: "40px"
        }}>
          <h1 style={{
            fontSize: "36px",
            fontWeight: "bold",
            color: "#4c1d95"
          }}>
            Department 
          </h1>

          <div style={{
            display: "flex",
            gap: "16px",
            flexWrap: "wrap"
          }}>
            {/* Search */}
            <div style={{ position: "relative" }}>
              <FaSearch style={{
                position: "absolute",
                left: "12px",
                top: "14px",
                color: "#888"
              }} />
              <input
                type="text"
                placeholder="Search DPID or Salary..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                style={{
                  padding: "12px 12px 12px 40px",
                  width: "320px",
                  border: "1px solid #ccc",
                  borderRadius: "8px",
                  fontSize: "16px",
                  outline: "none"
                }}
              />
              {searchTerm && (
                <button
                  onClick={() => setSearchTerm("")}
                  style={{
                    position: "absolute",
                    right: "10px",
                    top: "12px",
                    background: "none",
                    border: "none",
                    color: "#dc2626",
                    fontWeight: "bold",
                    cursor: "pointer"
                  }}
                >
                  X
                </button>
              )}
            </div>

            {/* Add Button */}
            <button
              onClick={() => {
                setFormData({ DPID: "", salary: "" });
                setEditIndex(null);
                setShowForm(true);
              }}
              style={{
                background: "#4f46e5",
                color: "white",
                padding: "12px 24px",
                border: "none",
                borderRadius: "8px",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                gap: "8px",
                fontWeight: "bold"
              }}
            >
              <FaPlus /> Add Department
            </button>
          </div>
        </header>

        {/* Table */}
        <div style={{
          background: "white",
          borderRadius: "16px",
          boxShadow: "0 10px 30px rgba(0,0,0,0.1)",
          overflow: "hidden"
        }}>
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead style={{ background: "#6366f1" }}>
              <tr>
                <th style={{ padding: "16px", textAlign: "left", color: "white", fontWeight: "600" }}>
                  DPID
                </th>
                <th style={{ padding: "16px", textAlign: "left", color: "white", fontWeight: "600" }}>
                  Salary
                </th>
                <th style={{ padding: "16px", textAlign: "center", color: "white", fontWeight: "600" }}>
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {filteredDepts.map((dept, idx) => {
                const originalIndex = departments.indexOf(dept);
                return (
                  <tr
                    key={originalIndex}
                    style={{
                      borderBottom: "1px solid #eee",
                      backgroundColor: idx % 2 === 0 ? "#fafaff" : "white"
                    }}
                  >
                    <td style={{
                      padding: "20px",
                      fontWeight: "600",
                      color: "#1f2937"
                    }}>
                      {dept.DPID}
                    </td>
                    <td style={{ padding: "20px" }}>
                      <span style={{
                        padding: "6px 12px",
                        borderRadius: "20px",
                        fontSize: "12px",
                        fontWeight: "500",
                        background: "#d1fae5",
                        color: "#065f46"
                      }}>
                        ${Number(dept.salary).toLocaleString()}
                      </span>
                    </td>
                    <td style={{ padding: "20px", textAlign: "center" }}>
                      <button
                        onClick={() => handleEdit(originalIndex)}
                        style={{
                          margin: "0 12px",
                          color: "#4f46e5",
                          background: "none",
                          border: "none",
                          cursor: "pointer"
                        }}
                      >
                        <FaEdit size={18} />
                      </button>
                      <button
                        onClick={() => handleDelete(originalIndex)}
                        style={{
                          margin: "0 12px",
                          color: "#dc2626",
                          background: "none",
                          border: "none",
                          cursor: "pointer"
                        }}
                      >
                        <FaTrash size={18} />
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>

          {filteredDepts.length === 0 && (
            <div style={{
              textAlign: "center",
              padding: "64px 20px",
              color: "#6b7280"
            }}>
              <p style={{ fontSize: "20px" }}>
                {searchTerm ? `No match for "${searchTerm}"` : "No departments added yet"}
              </p>
            </div>
          )}
        </div>

        {/* Stats */}
        {departments.length > 0 && (
          <div style={{
            marginTop: "30px",
            padding: "20px",
            background: "rgba(255,255,255,0.9)",
            borderRadius: "12px",
            textAlign: "center",
            boxShadow: "0 4px 15px rgba(0,0,0,0.05)"
          }}>
            <p style={{ fontSize: "18px", color: "#4b5563" }}>
              Total: <strong style={{ color: "#4f46e5" }}>{departments.length}</strong> departments |
              Avg Salary: <strong style={{ color: "#16a34a" }}>
                ${Math.round(
                  departments.reduce((a, b) => a + Number(b.salary), 0) / departments.length
                ).toLocaleString()}
              </strong>
            </p>
          </div>
        )}
      </div>

      {/* Add/Edit Modal */}
      {showForm && (
        <div style={{
          position: "fixed",
          top: 0, left: 0, right: 0, bottom: 0,
          background: "rgba(0,0,0,0.6)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          zIndex: 50,
          padding: "16px"
        }}>
          <div style={{
            background: "white",
            padding: "32px",
            borderRadius: "16px",
            boxShadow: "0 20px 50px rgba(0,0,0,0.3)",
            width: "100%",
            maxWidth: "500px"
          }}>
            <h2 style={{
              fontSize: "24px",
              fontWeight: "bold",
              color: "#1f2937",
              marginBottom: "24px",
              textAlign: "center"
            }}>
              {editIndex !== null ? "Edit Department" : "Add New Department"}
            </h2>

            <form onSubmit={handleSubmit}>
              <div style={{ marginBottom: "20px" }}>
                <input
                  ref={inputRef}
                  type="text"
                  name="DPID"
                  placeholder="DPID (e.g., D001)"
                  value={formData.DPID}
                  onChange={handleChange}
                  required
                  style={{
                    width: "100%",
                    padding: "12px 16px",
                    border: "1px solid #ccc",
                    borderRadius: "8px",
                    fontSize: "16px",
                    outline: "none"
                  }}
                />
              </div>

              <div style={{ marginBottom: "20px" }}>
                <input
                  type="number"
                  name="salary"
                  placeholder="Annual Salary"
                  value={formData.salary}
                  onChange={handleChange}
                  required
                  min="0"
                  style={{
                    width: "100%",
                    padding: "12px 16px",
                    border: "1px solid #ccc",
                    borderRadius: "8px",
                    fontSize: "16px",
                    outline: "none"
                  }}
                />
              </div>

              <div style={{
                display: "flex",
                justifyContent: "flex-end",
                gap: "12px"
              }}>
                <button
                  type="button"
                  onClick={handleCancel}
                  style={{
                    padding: "12px 24px",
                    border: "1px solid #ccc",
                    background: "white",
                    borderRadius: "8px",
                    cursor: "pointer"
                  }}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  style={{
                    padding: "12px 24px",
                    background: "#4f46e5",
                    color: "white",
                    border: "none",
                    borderRadius: "8px",
                    cursor: "pointer",
                    fontWeight: "bold"
                  }}
                >
                  {editIndex !== null ? "Update" : "Add Department"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default DepartmentTable;