import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-top">
        <div className="container">
          <div className="footer-content">
            <div className="footer-column">
              <div className="footer-logo">
                <div className="logo-container">
                  <span className="logo-a">A</span>
                  <span className="logo-text">NEXITY</span>
                </div>
                <div className="logo-subtitle">CONSULTING</div>
              </div>
              <p className="footer-description">
                India's No.1 Online University offering UGC pro- and self-paced programs across various disciplines
              </p>
            </div>

            <div className="footer-column">
              <h3>Toll free numbers</h3>
              <div className="contact-list">
                <div className="contact-item">
                  <span className="contact-label">For admission related queries</span>
                  <a href="tel:1234567" className="contact-value">📞 1234567</a>
                </div>
                <div className="contact-item">
                  <span className="contact-label">Student support team</span>
                  <a href="tel:+91-12345678" className="contact-value">📞 +91-12345678</a>
                </div>
              </div>
            </div>

            <div className="footer-column">
              <h3>Newsletter</h3>
              <form className="newsletter-form">
                <input 
                  type="email" 
                  placeholder="Enter your email" 
                  className="newsletter-input"
                />
                <button type="submit" className="btn-subscribe">
                  Subscribe
                </button>
              </form>
              <div className="social-links">
                <a href="#" className="social-icon">✖️</a>
                <a href="#" className="social-icon">📘</a>
                <a href="#" className="social-icon">📷</a>
                <a href="#" className="social-icon">🔗</a>
                <a href="#" className="social-icon">▶️</a>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container">
          <div className="footer-bottom-content">
            <p>&copy; 2026 Nexity Consulting. All rights reserved.</p>
            <div className="footer-links">
              <a href="#">Privacy Policy</a>
              <a href="#">Terms of Service</a>
              <a href="#">Cookie Policy</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
