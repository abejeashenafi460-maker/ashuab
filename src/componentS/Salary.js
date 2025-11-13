import React, { useState } from 'react';
const Salary=()=>{
    const [formData , setFormData]=useState({name:"",department:""});
     const [SalaryS, setSalaryS] = useState([]);
     const [editIndex, setEditIndex] = useState(null);

     const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
     const handleSubmit=
}