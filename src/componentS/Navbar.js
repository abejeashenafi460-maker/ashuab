import React from "react";
import { Link } from "react-router-dom";


const Navbar = () => {
  const navStyle = {
    backgroundColor: "#333",
    padding: "10px 0",
    display: "flex",
    justifyContent: "center",
    gap: "20px",
  };

  const linkStyle = {
    color: "white",
    textDecoration: "none",
    fontSize: "18px",
    fontWeight: "bold",
  };

  const linkHover = (e, hover) => {
    e.target.style.color = hover ? "#ff9800" : "white";
  };

  return (
    <nav style={navStyle}>
      <Link
        to="/{active}"
        style={linkStyle}
        onMouseEnter={(e) => linkHover(e, true)}
        onMouseLeave={(e) => linkHover(e, false)}
      >
        Home
      </Link>

      <Link
        to="/about"
        style={linkStyle}
        onMouseEnter={(e) => linkHover(e, true)}
        onMouseLeave={(e) => linkHover(e, false)}
      >
       employees
      </Link>

      <Link
        to="/Company"
        style={linkStyle}
        onMouseEnter={(e) => linkHover(e, true)}
        onMouseLeave={(e) => linkHover(e, false)}
      >
        company
      </Link>
      <Link
        to="/Candidate"
        style={linkStyle}
        onMouseEnter={(e) => linkHover(e, true)}
        onMouseLeave={(e) => linkHover(e, false)}
      >
       candidate
      </Link>
      <Link
        to="/Dipartment"
        style={linkStyle}
        onMouseEnter={(e) => linkHover(e, true)}
        onMouseLeave={(e) => linkHover(e, false)}
      >
      Dipartment
      </Link>
      <Link
        to="/Hme"
        style={linkStyle}
        onMouseEnter={(e) => linkHover(e, true)}
        onMouseLeave={(e) => linkHover(e, false)}
      >
      Home
      </Link>
    </nav>
  );
};

export default Navbar;



