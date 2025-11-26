import React, { useState } from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="header glass-card">
      <div className="container nav-container">
        <h1 className="logo">Saad Tajudeen Olayinka</h1>
        <nav className={`nav-links ${menuOpen ? "open" : ""}`}>
          <Link to="/">Home</Link>
          <Link to="/#services">Services</Link>
          <Link to="/#portfolio">Portfolio</Link>
          <Link to="/blog">Blog</Link>
          <Link to="/#contact">Contact</Link>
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

export default Navbar;