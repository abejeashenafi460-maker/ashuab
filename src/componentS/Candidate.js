// src/components/Candidate.jsx
import React, { useState, useEffect, useRef } from "react";
import { FaPlus, FaEdit, FaTrash, FaSearch, FaFilePdf, FaFileWord } from "react-icons/fa";

function Candidate() {
  const [formData, setFormData] = useState({ name: "", email: "", age: "", file: null });
  const [candidates, setCandidates] = useState([]);
  const [editIndex, setEditIndex] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [showForm, setShowForm] = useState(false);
  const inputRef = useRef(null);

  useEffect(() => {
    if (showForm && inputRef.current) {
      inputRef.current.focus();
    }
  }, [showForm]);

  const filtered = candidates.filter((c) =>
    c.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    c.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    c.age.includes(searchTerm)
  );

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    setFormData({
      ...formData,
      [name]: name === "file" ? files[0] : value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.age) {
      alert("Please fill Name, Email, and Age!");
      return;
    }

    if (editIndex !== null) {
      const updated = [...candidates];
      updated[editIndex] = { ...formData };
      setCandidates(updated);
      setEditIndex(null);
    } else {
      setCandidates([...candidates, { ...formData }]);
    }

    setFormData({ name: "", email: "", age: "", file: null });
    setShowForm(false);
  };

  const handleEdit = (index) => {
    setFormData(candidates[index]);
    setEditIndex(index);
    setShowForm(true);
  };

  const handleDelete = (index) => {
    if (window.confirm("Delete this candidate permanently?")) {
      setCandidates(candidates.filter((_, i) => i !== index));
      if (editIndex === index) {
        setEditIndex(null);
        setFormData({ name: "", email: "", age: "", file: null });
      }
    }
  };

  const handleCancel = () => {
    setFormData({ name: "", email: "", age: "", file: null });
    setEditIndex(null);
    setShowForm(false);
  };

  const getFileIcon = (file) => {
    if (!file) return null;
    const ext = file.name.split(".").pop().toLowerCase();
    return ext === "pdf" ? <FaFilePdf color="#dc2626" /> : <FaFileWord color="#1d4ed8" />;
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
            Candidate Dashboard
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
                placeholder="Search name, email, or age..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                style={{
                  padding: "12px 12px 12px 40px",
                  width: "340px",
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
                setFormData({ name: "", email: "", age: "", file: null });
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
              <FaPlus /> Add Candidate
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
                  Name
                </th>
                <th style={{ padding: "16px", textAlign: "left", color: "white", fontWeight: "600" }}>
                  Email
                </th>
                <th style={{ padding: "16px", textAlign: "left", color: "white", fontWeight: "600" }}>
                  Age
                </th>
                <th style={{ padding: "16px", textAlign: "left", color: "white", fontWeight: "600" }}>
                  Resume
                </th>
                <th style={{ padding: "16px", textAlign: "center", color: "white", fontWeight: "600" }}>
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((c, idx) => {
                const originalIndex = candidates.indexOf(c);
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
                      {c.name}
                    </td>
                    <td style={{ padding: "20px" }}>
                      <span style={{
                        padding: "6px 12px",
                        borderRadius: "20px",
                        fontSize: "12px",
                        fontWeight: "500",
                        background: "#dbeafe",
                        color: "#1d4ed8"
                      }}>
                        {c.email}
                      </span>
                    </td>
                    <td style={{ padding: "20px" }}>
                      <span style={{
                        padding: "6px 12px",
                        borderRadius: "20px",
                        fontSize: "12px",
                        fontWeight: "500",
                        background: "#f3e8ff",
                        color: "#7c3aed"
                      }}>
                        {c.age}
                      </span>
                    </td>
                    <td style={{ padding: "20px" }}>
                      {c.file ? (
                        <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                          {getFileIcon(c.file)}
                          <span style={{ fontSize: "13px", color: "#4b5563" }}>
                            {c.file.name.substring(0, 15)}...
                          </span>
                        </div>
                      ) : (
                        <span style={{ color: "#9ca3af" }}>—</span>
                      )}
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

          {filtered.length === 0 && (
            <div style={{
              textAlign: "center",
              padding: "64px 20px",
              color: "#6b7280"
            }}>
              <p style={{ fontSize: "20px" }}>
                {searchTerm ? `No match for "${searchTerm}"` : "No candidates added yet"}
              </p>
            </div>
          )}
        </div>

        {/* Stats */}
        {candidates.length > 0 && (
          <div style={{
            marginTop: "30px",
            padding: "20px",
            background: "rgba(255,255,255,0.9)",
            borderRadius: "12px",
            textAlign: "center",
            boxShadow: "0 4px 15px rgba(0,0,0,0.05)"
          }}>
            <p style={{ fontSize: "18px", color: "#4b5563" }}>
              Total Candidates: <strong style={{ color: "#4f46e5" }}>{candidates.length}</strong> |
              With Resume: <strong style={{ color: "#16a34a" }}>
                {candidates.filter(c => c.file).length}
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
            maxWidth: "600px"
          }}>
            <h2 style={{
              fontSize: "24px",
              fontWeight: "bold",
              color: "#1f2937",
              marginBottom: "24px",
              textAlign: "center"
            }}>
              {editIndex !== null ? "Edit Candidate" : "Add New Candidate"}
            </h2>

            <form onSubmit={handleSubmit}>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
                <input
                  ref={inputRef}
                  type="text"
                  name="name"
                  placeholder="Full Name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  style={{
                    padding: "12px 16px",
                    border: "1px solid #ccc",
                    borderRadius: "8px",
                    fontSize: "16px",
                    outline: "none"
                  }}
                />
                <input
                  type="email"
                  name="email"
                  placeholder="Email Address"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  style={{
                    padding: "12px 16px",
                    border: "1px solid #ccc",
                    borderRadius: "8px",
                    fontSize: "16px",
                    outline: "none"
                  }}
                />
              </div>

              <div style={{ marginTop: "16px", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
                <input
                  type="number"
                  name="age"
                  placeholder="Age"
                  value={formData.age}
                  onChange={handleChange}
                  required
                  min="18"
                  max="100"
                  style={{
                    padding: "12px 16px",
                    border: "1px solid #ccc",
                    borderRadius: "8px",
                    fontSize: "16px",
                    outline: "none"
                  }}
                />
                <div style={{
                  padding: "12px 16px",
                  border: "1px solid #ccc",
                  borderRadius: "8px",
                  background: "#f9fafb",
                  fontSize: "16px",
                  color: formData.file ? "#1f2937" : "#9ca3af",
                  display: "flex",
                  alignItems: "center",
                  gap: "8px"
                }}>
                  {formData.file ? (
                    <>
                      {getFileIcon(formData.file)}
                      {formData.file.name.substring(0, 20)}...
                    </>
                  ) : (
                    "No file chosen"
                  )}
                  <input
                    type="file"
                    name="file"
                    onChange={handleChange}
                    accept=".pdf,.doc,.docx"
                    style={{ display: "none" }}
                    id="file-upload"
                  />
                  <label
                    htmlFor="file-upload"
                    style={{
                      marginLeft: "auto",
                      background: "#4f46e5",
                      color: "white",
                      padding: "6px 12px",
                      borderRadius: "6px",
                      fontSize: "12px",
                      cursor: "pointer"
                    }}
                  >
                    Choose File
                  </label>
                </div>
              </div>

              <div style={{
                display: "flex",
                justifyContent: "flex-end",
                gap: "12px",
                marginTop: "32px"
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
                  {editIndex !== null ? "Update" : "Add Candidate"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default Candidate;