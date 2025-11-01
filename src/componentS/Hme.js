// src/components/Department.js
import React, { useState } from "react";
import EditIcon from "./EditIcon"; // Import the separate icon
import { FaTrash } from "react-icons/fa"; // Delete icon (optional)

const Hme = () => {
  // ... your state and handlers

  return (
    <table>
      <tbody>
        {departments.map((dept, index) => (
          <tr key={index}>
            <td>{dept.DPID}</td>
            <td>{dept.salary}</td>
            <td>
              {/* Use the separate EditIcon */}
              <EditIcon
                onClick={() => handleEdit(index)}
                size={18}
                color="orange"
                title="Edit this department"
              />
              
              {/* Optional: Delete with icon */}
              <button
                onClick={() => handleDelete(index)}
                style={{
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                  marginLeft: "8px",
                }}
                title="Delete"
              >
                <FaTrash style={{ color: "red", fontSize: 16 }} />
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default Hme;