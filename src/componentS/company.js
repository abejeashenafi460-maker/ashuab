// src/components/Company.jsx
import React, { useState, useRef, useEffect } from "react";
import { FaPlus, FaEdit, FaTrash, FaSearch } from "react-icons/fa";

const Company = ({ companies = [], setCompanies }) => {
  const [formData, setFormData] = useState({
    epid: "",
    address: "",
    companyName: "",
  });
  const [editIndex, setEditIndex] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [showForm, setShowForm] = useState(false);
  const inputRef = useRef(null);

  useEffect(() => {
    if (showForm && inputRef.current) {
      inputRef.current.focus();
    }
  }, [showForm]);

  const filteredCompanies = companies.filter((c) =>
    c.epid.toLowerCase().includes(searchTerm.toLowerCase()) ||
    c.companyName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    c.address.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.epid || !formData.address || !formData.companyName) {
      alert("Please fill all fields!");
      return;
    }

    let updated = [...companies];
    if (editIndex !== null) {
      updated[editIndex] = { ...formData };
      setEditIndex(null);
    } else {
      updated.push({ ...formData });
    }
    setCompanies(updated);
    setFormData({ epid: "", address: "", companyName: "" });
    setShowForm(false);
  };

  const handleEdit = (index) => {
    setFormData(companies[index]);
    setEditIndex(index);
    setShowForm(true);
  };

  const handleDelete = (index) => {
    if (window.confirm("Delete this company permanently?")) {
      setCompanies(companies.filter((_, i) => i !== index));
      if (editIndex === index) {
        setEditIndex(null);
        setFormData({ epid: "", address: "", companyName: "" });
      }
    }
  };

  const handleCancel = () => {
    setFormData({ epid: "", address: "", companyName: "" });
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
            Company Dashboard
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
                placeholder="Search EPID, Name, or Address..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                style={{
                  padding: "12px 12px 12px 20px",
                  width: "160px",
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
                setFormData({ epid: "", address: "", companyName: "" });
                setEditIndex(null);
                setShowForm(true);
              }}
            style={{
                background: "white",
                padding: "24px",
                borderRadius: "12px",
                boxShadow: "0 10px 40px rgba(0,0,0,0.25)",
                width: "30%",              // takes up 90% of screen width on mobile
                maxWidth: "100px",         // limit width on large screens
                transition: "all 0.3s ease"
                  
                  }}>
            
              <FaPlus /> add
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
                  EPID
                </th>
                <th style={{ padding: "16px", textAlign: "left", color: "white", fontWeight: "600" }}>
                  Company Name
                </th>
                <th style={{ padding: "16px", textAlign: "left", color: "white", fontWeight: "600" }}>
                  Address
                </th>
                <th style={{ padding: "16px", textAlign: "center", color: "white", fontWeight: "600" }}>
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {filteredCompanies.map((c, idx) => {
                const originalIndex = companies.indexOf(c);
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
                      {c.epid}
                    </td>
                    <td style={{ padding: "20px", fontWeight: "600" }}>
                      <span style={{
                        padding: "6px 12px",
                        borderRadius: "20px",
                        fontSize: "12px",
                        fontWeight: "500",
                        background: "#f3e8ff",
                        color: "#7c3aed"
                      }}>
                        {c.companyName}
                      </span>
                    </td>
                    <td style={{ padding: "20px" }}>
                      <span style={{
                        padding: "6px 12px",
                        borderRadius: "20px",
                        fontSize: "12px",
                        fontWeight: "500",
                        background: "#fee2e2",
                        color: "#991b1b"
                      }}>
                        {c.address}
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

          {filteredCompanies.length === 0 && (
            <div style={{
              textAlign: "center",
              padding: "64px 20px",
              color: "#6b7280"
            }}>
              <p style={{ fontSize: "20px" }}>
                {searchTerm ? `No match for "${searchTerm}"` : "No companies added yet"}
              </p>
            </div>
          )}
        </div>

        {/* Stats */}
        {companies.length > 0 && (
          <div style={{
            marginTop: "30px",
            padding: "20px",
            background: "rgba(255,255,255,0.9)",
            borderRadius: "12px",
            textAlign: "center",
            boxShadow: "0 4px 15px rgba(0,0,0,0.05)"
          }}>
            <p style={{ fontSize: "18px", color: "#4b5563" }}>
              Total Companies: <strong style={{ color: "#4f46e5" }}>{companies.length}</strong> |
              Showing: <strong style={{ color: "#7c3aed" }}>{filteredCompanies.length}</strong>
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
              {editIndex !== null ? "Edit Company" : "Add New Company"}
            </h2>

            <form onSubmit={handleSubmit}>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
                <input
                  ref={inputRef}
                  type="text"
                  name="epid"
                  placeholder="EPID (e.g., E001)"
                  value={formData.epid}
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
                  type="text"
                  name="companyName"
                  placeholder="Company Name"
                  value={formData.companyName}
                  onChange={handleChange}
                  required
                  style={{
                    width: "50%",
                    padding: "12px 16px",
                    border: "1px solid #ccc",
                    borderRadius: "8px",
                    fontSize: "16px",
                    outline: "none"
                  }}
                />
              </div>

              <div style={{ marginTop: "16px" }}>
                <input
                  type="text"
                  name="address"
                  placeholder="Full Address"
                  value={formData.address}
                  onChange={handleChange}
                  required
                  style={{
                    width: "50%",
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
                  {editIndex !== null ? "Update" : "Add Company"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Company;