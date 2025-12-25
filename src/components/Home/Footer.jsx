import React from 'react';
import './Footer.css';
import {
  FaFacebookF,
  FaInstagram,
  FaTwitter,
  FaWhatsapp,
} from 'react-icons/fa';
import {
  SiZomato,
  SiSwiggy,
//   SiRapido,
//   SiZepto,
} from 'react-icons/si';
import { Link } from 'react-router-dom';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-top">
        {/* Left Side */}
        <div className="footer-left">
          <div className="footer-icons">
            <div className="icon-row">
              <a href="https://facebook.com" target="_blank" rel="noreferrer"><FaFacebookF /></a>
              <a href="https://whatsapp.com" target="_blank" rel="noreferrer"><FaWhatsapp /></a>
              <a href="https://instagram.com" target="_blank" rel="noreferrer"><FaInstagram /></a>
              <a href="https://twitter.com" target="_blank" rel="noreferrer"><FaTwitter /></a>
            </div>
            <div className="icon-row">
              <a href="https://zomato.com" target="_blank" rel="noreferrer"><SiZomato /></a>
              <a href="https://swiggy.com" target="_blank" rel="noreferrer"><SiSwiggy /></a>
              {/* <a href="https://rapido.bike" target="_blank" rel="noreferrer"><SiRapido /></a> */}
              {/* <a href="https://www.zepto.app" target="_blank" rel="noreferrer"><SiZepto /></a> */}
            </div>
          </div>

          <div className="footer-links">
            <Link to="/">Home</Link>
            <Link to="/menu">Menu</Link>
            <Link to="/locations">Locations</Link>
            <Link to="/contact">Contact Us</Link>
          </div>
        </div>

        {/* Right Side */}
        <div className="footer-right">
          <h3>About Us</h3>
          <p>
            Welcome to our restaurant where taste meets tradition.
            We serve fresh, delicious meals made with love.
            Order online or visit us for a great dining experience!
          </p>
        </div>
      </div>

      <div className="footer-bottom">
        <p>&copy; {currentYear} Your Restaurant. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
