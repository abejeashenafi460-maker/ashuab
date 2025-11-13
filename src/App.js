// src/App.jsx
import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Navbar from "./componentS/Navbar";
import Dashboard from "./componentS/Dashboard";
import Employee from "./componentS/Employee";
import Company from "./componentS/company";
import Candidate from "./componentS/Candidate";
import DepartmentTable from "./componentS/DepartmentTable";
 // renamed file to DepartmentTable.jsx
import Footer from "./componentS/Footer";

function App() {
  const [companies, setCompanies] = useState([]);

  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route
          path="/company"
          element={<Company companies={companies} setCompanies={setCompanies} />}
        />
        <Route path="/employee" element={<Employee companies={companies} />} />
        <Route path="/candidate" element={<Candidate />} />
        <Route path="/DepartmentTable" element={<DepartmentTable />} />
      </Routes>
      <Footer />
    </Router>
  );
}

export default App;