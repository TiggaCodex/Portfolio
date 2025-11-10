// src/components/Header.jsx
import React, { useState } from "react";

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="header glass-card">
      <div className="container nav-container">
        <h1 className="logo">Saad Tajudeen Olayinka</h1>
        <nav className={`nav-links ${menuOpen ? "open" : ""}`}>
          <a href="#hero">Home</a>
          <a href="#services">Services</a>
          <a href="#contact">Contact</a>
        </nav>
        <div
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          ☰
        </div>
      </div>
    </header>
  );
};

export default Header;