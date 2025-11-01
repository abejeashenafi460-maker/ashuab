import React, { useState } from "react";
// import "./DepartmentTable.css";  

const Department = () => {
  const [formData, setFormData] = useState({ DPID: "", salary: "" });
  const [departments, setDepartments] = useState([]);
  const [editIndex, setEditIndex] = useState(null);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.DPID && formData.salary) {
      if (editIndex !== null) {
        // Update existing
        const updatedDepartments = [...departments];
        updatedDepartments[editIndex] = formData;
        setDepartments(updatedDepartments);
        setEditIndex(null);
      } else {
        // Add new
        setDepartments([...departments, formData]);
      }
      setFormData({ DPID: "", salary: "" });
    }
  };

  const handleDelete = (index) => {
    const updatedDepartments = departments.filter((_, i) => i !== index);
    setDepartments(updatedDepartments);
    if (editIndex === index) setEditIndex(null);
  };

  const handleEdit = (index) => {
    setFormData(departments[index]);
    setEditIndex(index);
  };

  const handleCancel = () => {
    setFormData({ DPID: "", salary: "" });
    setEditIndex(null);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h3>Department Table</h3>
      {departments.length === 0 ? (
        <p>No departments added yet.</p>
      ) : (
        <table
          border="2"
          className="table"
          style={{ marginTop: "20px", width: "100%", borderCollapse: "collapse" }}
        >
          <thead>
            <tr>
              <th>DPID</th>
              <th>Salary</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {departments.map((dept, index) => (
              <tr key={index}>
                <td>{dept.DPID}</td>
                <td>{dept.salary}</td>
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

      <h2>{editIndex !== null ? "Edit Department" : "Add Department"}</h2>
      <form onSubmit={handleSubmit}>
        <p>
          <label>DPID: </label>
          <input
            type="text"
            name="DPID"
            value={formData.DPID}
            onChange={handleChange}
            required
          />
        </p>
        <p>
          <label>Salary: </label>
          <input
            type="number"
            name="salary"
            value={formData.salary}
            onChange={handleChange}
            required
          />
        </p>
        <button type="submit">
          {editIndex !== null ? "Update" : "Submit"}
        </button>
        {editIndex !== null && (
          <button
            type="button"
            onClick={handleCancel}
            style={{ marginLeft: "10px", backgroundColor: "#ccc", padding: "5px 10px" }}
          >
            Cancel
          </button>
        )}
      </form>
    </div>
  );
};

export default Department;