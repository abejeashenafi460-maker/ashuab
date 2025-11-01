import React, { useState } from "react";
 
import { mockCompanies } from "./Componydata";


function Employee() {
  const [formData, setFormData] = useState({ name: "", position: "" });
  const [employees, setEmployees] = useState([]);
  const [editIndex, setEditIndex] = useState(null); // track which row is being edited

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (formData.name && formData.position) {
      if (editIndex !== null) {
        // ✏️ Update existing employee
        const updatedEmployees = [...employees];
        updatedEmployees[editIndex] = formData;
        setEmployees(updatedEmployees);
        setEditIndex(null);
      } else {
        // ➕ Add new employee
        setEmployees([...employees, formData]);
      }

      setFormData({ name: "", position: "" }); // clear form
    }
  };

  // 🗑️ Delete employee
  const handleDelete = (index) => {
    const updatedEmployees = employees.filter((_, i) => i !== index);
    setEmployees(updatedEmployees);
    if (editIndex === index) setEditIndex(null); // cancel edit if deleted
  };

  // ✏️ Edit employee
  const handleEdit = (index) => {
    setFormData(employees[index]);
    setEditIndex(index);
  };

  return (
    <div style={{ padding: "20px" }}>
     
      <h3>Employee List</h3>
      {employees.length === 0 ? (
        <p>No employees added yet.</p>
      ) : (
        <table border="1" cellPadding="10">
          <thead>
            <tr>
              <th>Name</th>
              <th>Position</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {employees.map((emp, index) => (
              <tr key={index}>
                <td>{emp.name}</td>
                <td>{emp.position}</td>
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
       <h2>{editIndex !== null ? "Edit Employee" : "Add Employee"}</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          placeholder="Employee Name"
          value={formData.name}
          onChange={handleChange}
          required
        />
        
        <input
          type="text"
          name="position"
          placeholder="Position"
          value={formData.position}
          onChange={handleChange}
          required
        />
         <select
          name="company"
          value={formData.company}
          onChange={handleChange}
          required
          style={{ marginRight: "5px" }}
        >
          <option value="">Select Company</option>
          {mockCompanies.map((comp) => (
            <option key={comp.epid} value={comp.companyName}>
              {comp.companyName}
            </option>
          ))}
        </select>
        <button type="submit">
          {editIndex !== null ? "Update" : "Add"}
        </button>
        {editIndex !== null && (
          <button
            type="button"
            onClick={() => {
              setFormData({ name: "", position: "" });
              setEditIndex(null);
            }}
            style={{ marginLeft: "10px", backgroundColor: "#ccc" }}
          >
            Cancel
          </button>
        )}
      </form>

    </div>
  );
}

export default Employee;



