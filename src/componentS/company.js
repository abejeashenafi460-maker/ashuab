import React, { useState } from "react";
import { FaEdit } from "react-icons/fa";

const Company = () => {
  // State for form inputs
  const [formData, setFormData] = useState({ epid: "", address: "", companyName: "" });

  // State for table data
  const [companies, setCompanies] = useState([]);

  // Track the index of the company being edited
  const [editIndex, setEditIndex] = useState(null);

  // Handle input changes
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Handle form submit (Add or Update)
  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.epid && formData.address && formData.companyName) {
      if (editIndex !== null) {
        // Update existing row
        const updatedCompanies = [...companies];
        updatedCompanies[editIndex] = formData;
        setCompanies(updatedCompanies);
        setEditIndex(null);
      } else {
        // Add new row
        setCompanies([...companies, formData]);
      }
      setFormData({ epid: "", address: "", companyName: "" }); // Clear form
    }
  };

  // Delete a company
  const handleDelete = (index) => {
    const updatedCompanies = companies.filter((_, i) => i !== index);
    setCompanies(updatedCompanies);
    if (editIndex === index) setEditIndex(null); // Cancel edit if deleted
  };

  // Edit a company
  const handleEdit = (index) => {
    setFormData(companies[index]);
    setEditIndex(index);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h3>Company Table</h3>
      {companies.length === 0 ? (
        <p>No companies added yet.</p>
      ) : (
        <table
          border="2"
          className="table"
          style={{ marginTop: "20px", width: "100%", borderCollapse: "collapse" }}
        >
          <thead>
            <tr>
              <th>EPID</th>
              <th>Address</th>
              <th>Company Name</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {companies.map((company, index) => (
              <tr key={index}>
                <td>{company.epid}</td>
                <td>{company.address}</td>
                <td>{company.companyName}</td>
                <td>
                  <button
                    onClick={() => handleEdit(index)}
                    style={{
                      backgroundColor: "orange",
                      color: "white",
                      border: "none",
                      padding: "5px 10px",
                      marginRight: "5px",
                      cursor: "pointer",
                    }}
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(index)}
                    style={{
                      backgroundColor: "red",
                      color: "white",
                      border: "none",
                      padding: "5px 10px",
                      cursor: "pointer",
                    }}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      <h2>{editIndex !== null ? "Edit Company" : "Add Company"}</h2>
      <form onSubmit={handleSubmit}>
        <p>
          <label>EPID: </label>
          <input
            type="text"
            name="epid"
            value={formData.epid}
            onChange={handleChange}
            required
          />
        </p>
        <p>
          <label>fname: </label>
          <input
            type="text"
            name="address"
            value={formData.address}
            onChange={handleChange}
            required
          />
        </p>
        <p>
          <label>sname: </label>
          <input
            type="text"
            name="companyName"
            value={formData.companyName}
            onChange={handleChange}
            required
          />
        </p>
        <button type="submit">{editIndex !== null ? "Update" : "Submit"}</button>
        {editIndex !== null && (
          <button
            type="button"
            onClick={() => {
              setFormData({ epid: "", address: "", companyName: "" });
              setEditIndex(null);
            }}
            style={{ marginLeft: "10px", backgroundColor: "#ccc", padding: "5px 10px" }}
          >
            Cancel
          </button>
        )}
      </form>
    </div>
  );
};

export default Company;
