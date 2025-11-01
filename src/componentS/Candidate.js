import React, { useState } from 'react';

function Candidate() {
  const [formData, setFormData] = useState({ name: '', email: '', age: '', file: null });
  const [candidates, setCandidates] = useState([]);
  const [editIndex, setEditIndex] = useState(null);

  // Handle input changes
  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (name === 'file') {
      setFormData({ ...formData, file: files[0] });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();

    if (formData.name && formData.email && formData.age) {
      if (editIndex !== null) {
        // Update existing candidate
        const updatedCandidates = candidates.map((candidate, index) =>
          index === editIndex ? formData : candidate
        );
        setCandidates(updatedCandidates);
        setEditIndex(null);
      } else {
        // Add new candidate
        setCandidates([...candidates, formData]);
      }

      // Clear the form
      setFormData({ name: '', email: '', age: '', file: null });
    }
  };

  // Delete candidate
  const handleDelete = (index) => {
    setCandidates(candidates.filter((_, i) => i !== index));
  };

  // Edit candidate
  const handleEdit = (index) => {
    setFormData(candidates[index]);
    setEditIndex(index);
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.heading}>Candidate Registration</h2>

      <form onSubmit={handleSubmit} style={styles.form}>
        <label htmlFor="name">Candidate Name:</label>
        <input
          type="text"
          id="name"
          name="name"
          value={formData.name}
          onChange={handleChange}
          style={styles.input}
          placeholder="Enter candidate name"
          required
        />

        <label htmlFor="email">Email:</label>
        <input
          type="email"
          id="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          style={styles.input}
          placeholder="Enter candidate email"
          required
        />

        <label htmlFor="age">Age:</label>
        <input
          type="number"
          id="age"
          name="age"
          value={formData.age}
          onChange={handleChange}
          style={styles.input}
          placeholder="Enter candidate age"
          required
        />

        <label htmlFor="file">Upload File (Resume):</label>
        <input
          type="file"
          id="file"
          name="file"
          onChange={handleChange}
          style={styles.input}
          accept=".pdf,.doc,.docx"
        />

        <button type="submit" style={styles.button}>
          {editIndex !== null ? 'Update' : 'Submit'}
        </button>
      </form>

      {candidates.length > 0 && (
        <table style={styles.table}>
          <thead>
            <tr>
              <th style={styles.th}>Name</th>
              <th style={styles.th}>Email</th>
              <th style={styles.th}>Age</th>
              <th style={styles.th}>File</th>
              <th style={styles.th}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {candidates.map((candidate, index) => (
              <tr key={index}>
                <td style={styles.td}>{candidate.name}</td>
                <td style={styles.td}>{candidate.email}</td>
                <td style={styles.td}>{candidate.age}</td>
                <td style={styles.td}>
                  {candidate.file ? candidate.file.name : 'No file uploaded'}
                </td>
                <td style={styles.td}>
                  <button
                    onClick={() => handleEdit(index)}
                    style={{ ...styles.actionButton, backgroundColor: '#4CAF50' }}
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(index)}
                    style={{ ...styles.actionButton, backgroundColor: '#f44336' }}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

const styles = {
  container: {
    width: '500px',
    margin: '40px auto',
    backgroundColor: '#f8f9fa',
    padding: '20px',
    borderRadius: '10px',
    boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
  },
  heading: {
    textAlign: 'center',
    color: '#333',
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '10px',
  },
  input: {
    padding: '8px',
    borderRadius: '5px',
    border: '1px solid #ccc',
  },
  button: {
    backgroundColor: '#007bff',
    color: 'white',
    padding: '10px',
    border: 'none',
    borderRadius: '5px',
    cursor: 'pointer',
    marginTop: '10px',
  },
  table: {
    width: '100%',
    borderCollapse: 'collapse',
    marginTop: '20px',
  },
  th: {
    border: '1px solid #ddd',
    padding: '10px',
    backgroundColor: '#007bff',
    color: 'white',
  },
  td: {
    border: '1px solid #ddd',
    padding: '8px',
    textAlign: 'center',
  },
  actionButton: {
    border: 'none',
    color: 'white',
    padding: '6px 10px',
    margin: '0 5px',
    borderRadius: '5px',
    cursor: 'pointer',
  },
};

export default Candidate;
