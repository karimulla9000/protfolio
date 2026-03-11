import React from 'react';
import './Navbar.css';

const Navbar = () => {
  return (
    <nav className="navbar glass">
      <div className="nav-container">
        <a href="#" className="logo">
          <span className="gradient-text">DUTTALURI KARIMULLA</span>
        </a>
        <ul className="nav-links">
          <li><a href="#about">About</a></li>
          <li><a href="#skills">Skills</a></li>
          <li><a href="#projects">Projects</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
        <div className="nav-cta">
          <a href="#resume" className="resume-btn small">Resume</a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
