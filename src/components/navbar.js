import React from "react";

export default function Navbar() {
  const navStyle = {
    backgroundColor: "#333",
    padding: "10px 20px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    color: "white"
  };

  const linkContainerStyle = {
    display: "flex",
    gap: "15px"
  };

  const linkStyle = {
    color: "white",
    textDecoration: "none",
    fontWeight: "bold"
  };



  return (
    <nav style={navStyle}>
      <h2 style={{ margin: 0 }}>MyApp</h2>
      <div style={linkContainerStyle}>
        <a href="/" style={linkStyle}>
          Home
        </a>
        <a href="/login" style={linkStyle}>
          Login
        </a>
        <a href="/signup" style={linkStyle}>
          Signup
        </a>
      </div>
    </nav>
  );
}
