import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./componentS/Navbar";

import Employee from './componentS/Employee';
import Company from "./componentS/company"
 import Hme from "./componentS/Hme"
import Candidate  from "./componentS/Candidate"
 import Dipartment from "./componentS/DipartmentTable"


function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
         <Route path="/about" element={<Employee />} /> 
         <Route path="/Company" element={<Company />} />
        <Route path="/Candidate" element={<Candidate />} />
         <Route path="/Dipartment" element={<Dipartment />} /> 
         <Route path="/Hme" element={<Hme />} />
        
      </Routes>
      {/* <footer/> */}
      
    </Router>
     
    
     
  );
}

export default App;

