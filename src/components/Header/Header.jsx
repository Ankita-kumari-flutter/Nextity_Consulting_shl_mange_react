import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './Header.css';

const Header = ({ onRegisterClick }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navigate = useNavigate();

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  return (
    <header className="header">
      {/* Top Bar */}
      <div className="header-top">
        <div className="container">
          <div className="header-top-content">
            <div className="contact-info">
              <a href="tel:+911234567890" className="contact-item">
                <i className="icon-phone"></i> +91 1234567890
              </a>
              <a href="mailto:info@nexity.com" className="contact-item">
                <i className="icon-email"></i> info@nexity.com
              </a>
            </div>
            <div className="social-links">
              <a href="#" className="social-icon">📷</a>
              <a href="#" className="social-icon">📘</a>
              <a href="#" className="social-icon">✖️</a>
            </div>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <div className="header-main">
        <div className="container">
          <div className="header-main-content">
            <Link to="/" className="logo">
              <div className="logo-container">
                <span className="logo-a">A</span>
                <span className="logo-text">NEXITY</span>
              </div>
              <div className="logo-subtitle">CONSULTING</div>
            </Link>

            {/* Desktop Navigation */}
            <nav className={`nav-menu ${mobileMenuOpen ? 'mobile-open' : ''}`}>
              <Link to="/about" className="nav-link">About Us</Link>
              <Link to="/programs" className="nav-link">Programs</Link>
              <Link to="/career" className="nav-link">Career</Link>
              <Link to="/contact" className="nav-link">Contact Us</Link>
            </nav>

            {/* Action Buttons */}
            <div className="header-actions">
              <button className="btn btn-primary">
                <span className="icon-user"></span> Login
              </button>
              <button className="btn btn-secondary" onClick={onRegisterClick}>
                Register
              </button>
              <button className="btn btn-application">
                Application
              </button>
            </div>

            {/* Mobile Menu Toggle */}
            <button className="mobile-menu-toggle" onClick={toggleMobileMenu}>
              <span className="hamburger"></span>
              <span className="hamburger"></span>
              <span className="hamburger"></span>
            </button>
          </div>
        </div>
      </div>

      {/* Call-to-Action Buttons Row */}
      <div className="header-cta">
        <div className="container">
          <div className="cta-buttons">
            <button className="btn btn-danger">MBA 2025</button>
            <button className="btn btn-success">TAKE TEST</button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
