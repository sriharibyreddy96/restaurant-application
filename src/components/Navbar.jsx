import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { FaBars, FaTimes } from 'react-icons/fa';
import './Navbar.css';
import logo from './../assets/logo.jpg'

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const handleNavigation = (path) => {
    navigate(path);
    setMenuOpen(false);
  };

  return (
    <nav className="navbar">
      <div className="logo" onClick={() => handleNavigation('/')}>
        <img src={logo} alt="Logo" />
      </div>
      <div className="menu-icon" onClick={() => setMenuOpen(!menuOpen)}>
        {menuOpen ? <FaTimes /> : <FaBars />}
      </div>
      <ul className={`nav-links ${menuOpen ? 'show' : ''}`}>
        {['/', '/menu', '/locations', '/contactus'].map((path, idx) => (
          <li
            key={path}
            className={location.pathname === path ? 'active' : ''}
            onClick={() => handleNavigation(path)}
          >
            {['Home', 'Menu', 'Locations', 'Contact Us'][idx]}
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default Navbar;
