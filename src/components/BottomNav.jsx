import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { FaHome, FaUtensils, FaMapMarkerAlt, FaEnvelope } from 'react-icons/fa';
import './BottomNav.css';

function BottomNav() {
  const navigate = useNavigate();
  const location = useLocation();

  const tabs = [
    { path: '/', label: 'Home', icon: <FaHome /> },
    { path: '/menu', label: 'Menu', icon: <FaUtensils /> },
    { path: '/locations', label: 'Locations', icon: <FaMapMarkerAlt /> },
    { path: '/contactus', label: 'Contact', icon: <FaEnvelope /> },
  ];

  return (
    <div className="bottom-nav">
      {tabs.map((tab) => (
        <div
          key={tab.path}
          className={`tab ${location.pathname === tab.path ? 'active' : ''}`}
          onClick={() => navigate(tab.path)}
        >
          {tab.icon}
          <span>{tab.label}</span>
        </div>
      ))}
    </div>
  );
}

export default BottomNav;
