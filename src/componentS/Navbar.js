// src/components/Navbar.jsx
import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { to: "/", label: "Home" },
    { to: "/Employee", label: "Employees" },
    { to: "/Company", label: "Company" },
    { to: "/Candidate", label: "Candidate" },
    { to: "/DepartmentTable", label: "DepartmentTable" }, // Fixed typo
  ];

  return (
    <nav style={{
      background: "linear-gradient(90deg, #4f46e5, #9b89baff)",
      padding: "16px 0",
      boxShadow: "0 4px 20px rgba(0,0,0,0.15)",
      position: "sticky",
      top: 0,
      zIndex: 1000,
      fontFamily: "Arial, sans-serif"
    }}>
      <div style={{
        maxWidth: "1400px",
        margin: "0 auto",
        padding: "0 20px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between"
      }}>

        {/* Logo */}
        <Link
          to="/"
          style={{
            color: "white",
            fontSize: "28px",
            fontWeight: "bold",
            textDecoration: "none",
            letterSpacing: "1px"
          }}
        >
          HR MGT
        </Link>

        {/* Mobile Toggle */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          style={{
            display: "none",
            background: "none",
            border: "none",
            color: "white",
            fontSize: "24px",
            cursor: "pointer"
          }}
          aria-label="Toggle menu"
        >
          {isOpen ? "×" : "☰"}
        </button>

        {/* Nav Links */}
        <div style={{
          display: "flex",
          gap: "32px",
          alignItems: "center"
        }}>
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              style={{
                color: location.pathname === link.to ? "#fff" : "#e0e7ff",
                fontSize: "17px",
                fontWeight: location.pathname === link.to ? "bold" : "500",
                textDecoration: "none",
                padding: "10px 16px",
                borderRadius: "12px",
                transition: "all 0.3s",
                position: "relative",
                background: location.pathname === link.to
                  ? "rgba(255,255,255,0.2)"
                  : "transparent",
                backdropFilter: location.pathname === link.to ? "blur(10px)" : "none"
              }}
              onMouseEnter={(e) => {
                if (location.pathname !== link.to) {
                  e.target.style.background = "rgba(255,255,255,0.1)";
                  e.target.style.transform = "translateY(-2px)";
                }
              }}
              onMouseLeave={(e) => {
                if (location.pathname !== link.to) {
                  e.target.style.background = "transparent";
                  e.target.style.transform = "translateY(0)";
                }
              }}
            >
              {link.label}
              {location.pathname === link.to && (
                <span style={{
                  position: "absolute",
                  bottom: "-8px",
                  left: "50%",
                  transform: "translateX(-50%)",
                  width: "30px",
                  height: "3px",
                  background: "white",
                  borderRadius: "2px"
                }} />
              )}
            </Link>
          ))}
        </div>
      </div>

      {/* Mobile Menu */}
      <div style={{
        display: isOpen ? "block" : "none",
        background: "rgba(79, 70, 229, 0.98)",
        padding: "20px",
        marginTop: "16px",
        borderRadius: "0 0 16px 16px",
        backdropFilter: "blur(10px)"
      }}>
        {navLinks.map((link) => (
          <Link
            key={link.to}
            to={link.to}
            onClick={() => setIsOpen(false)}
            style={{
              display: "block",
              color: "white",
              padding: "14px 20px",
              fontSize: "18px",
              textDecoration: "none",
              borderBottom: "1px solid rgba(255,255,255,0.1)",
              background: location.pathname === link.to ? "rgba(255,255,255,0.2)" : "transparent"
            }}
          >
            {link.label}
          </Link>
        ))}
      </div>

      {/* Mobile CSS Override */}
      <style jsx>{`
        @media (max-width: 768px) {
          nav > div > button {
            display: block !important;
          }
          nav > div > div:last-child {
            display: none !important;
          }
        }
      `}</style>
    </nav>
  );
};

export default Navbar;
