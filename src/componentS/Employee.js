// src/components/Employee.jsx
import React, { useState, useEffect, useRef } from "react";
import { FaPlus, FaEdit, FaTrash, FaSearch } from "react-icons/fa";

export default function Employee({ companies = [] }) {
  const [employees, setEmployees] = useState([]); // safe init
  const [formData, setFormData] = useState({ name: "", position: "", company: "" });
  const [editIndex, setEditIndex] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [showForm, setShowForm] = useState(false);
  const inputRef = useRef(null);

  useEffect(() => {
    if (showForm && inputRef.current) inputRef.current.focus();
  }, [showForm]);

  const filtered = employees.filter(
    (emp) =>
      emp.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      emp.position?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      emp.company?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.position || !formData.company) {
      alert("Fill all fields!");
      return;
    }
    if (editIndex !== null) {
      const updated = [...employees];
      updated[editIndex] = { ...formData };
      setEmployees(updated);
      setEditIndex(null);
    } else {
      setEmployees([...employees, { ...formData }]);
    }
    setFormData({ name: "", position: "", company: "" });
    setShowForm(false);
  };

  const handleEdit = (index) => {
    setFormData(employees[index]);
    setEditIndex(index);
    setShowForm(true);
  };

  const handleDelete = (index) => {
    if (window.confirm("Delete this employee?")) {
      setEmployees(employees.filter((_, i) => i !== index));
      if (editIndex === index) {
        setEditIndex(null);
        setFormData({ name: "", position: "", company: "" });
      }
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-8 font-sans">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="flex flex-wrap items-center gap-4 mb-6">
          <div className="relative">
            <FaSearch className="absolute left-3 top-3 text-gray-400" />
            <input
              type="text"
              placeholder="Search..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 pr-3 py-2 border rounded w-80 outline-none"
            />
          </div>
          <button
            onClick={() => { setFormData({ name: "", position: "", company: "" }); setEditIndex(null); setShowForm(true); }}
            className="bg-purple-600 text-white px-4 py-2 rounded flex items-center gap-2 hover:bg-purple-700"
          >
            <FaPlus /> Add Employee
          </button>
        </div>

        {/* Table */}
        <table className="w-full border-collapse bg-white rounded-xl shadow overflow-hidden">
          <thead className="bg-purple-600 text-white">
            <tr>
              <th className="p-4 text-left">Name</th>
              <th className="p-4 text-left">Position</th>
              <th className="p-4 text-left">Company</th>
              <th className="p-4 text-center">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((emp, idx) => (
              <tr key={idx} className="border-b">
                <td className="p-4 font-semibold text-gray-800">{emp.name}</td>
                <td className="p-4">{emp.position}</td>
                <td className="p-4">{emp.company}</td>
                <td className="p-4 text-center">
                  <button onClick={() => handleEdit(idx)} className="text-blue-600 mx-2"><FaEdit /></button>
                  <button onClick={() => handleDelete(idx)} className="text-red-600 mx-2"><FaTrash /></button>
                </td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr>
                <td colSpan={4} className="text-center p-8 text-gray-500">
                  {employees.length === 0 ? "No employees yet" : "No matching employees"}
                </td>
              </tr>
            )}
          </tbody>
        </table>

        {/* Add/Edit Form Modal */}
        {showForm && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white p-8 rounded-xl shadow-lg max-w-md w-full">
              <h2 className="text-2xl font-bold mb-6 text-center">{editIndex !== null ? "Edit Employee" : "Add Employee"}</h2>
              <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <input ref={inputRef} type="text" name="name" placeholder="Name" value={formData.name} onChange={handleChange} className="p-2 border rounded w-full" required />
                <input type="text" name="position" placeholder="Position" value={formData.position} onChange={handleChange} className="p-2 border rounded w-full" required />
                <select name="company" value={formData.company} onChange={handleChange} className="p-2 border rounded w-full" required>
                  <option value="">Select Company</option>
                  {companies.map((c, i) => <option key={i} value={c.companyName}>{c.companyName}</option>)}
                </select>
                <div className="flex justify-end gap-4 mt-4">
                  <button type="button" onClick={() => setShowForm(false)} className="px-4 py-2 border rounded">Cancel</button>
                  <button type="submit" className="px-4 py-2 bg-purple-600 text-white rounded hover:bg-purple-700">{editIndex !== null ? "Update" : "Add"}</button>
                </div>
              </form>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
