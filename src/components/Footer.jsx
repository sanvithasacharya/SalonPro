import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        {/* <div className="footer-content">
          Brand Section */ }
          {/* <div className="footer-section"> */}
            {/* <div className="footer-logo">
              <h3>SalonPro</h3>
              <p>Your beauty, our passion</p>
            </div> */}
            {/* <div className="social-links">
              <a href="#" className="social-link">📘</a>
              <a href="#" className="social-link">📷</a>
              <a href="#" className="social-link">🐦</a>
            </div> */}
          {/* </div> */}

          {/* Quick Links */}
          {/* <div className="footer-section">
            <h4>Quick Links</h4>
            <ul className="footer-links">
              <li><Link to="/">Home</Link></li>
              <li><Link to="/about">About</Link></li>
              <li><Link to="/services">Services</Link></li>
              <li><Link to="/contact">Contact</Link></li>
            </ul>
          </div> */}

          { /*Contact Info
          <div className="footer-section">
            <h4>Contact</h4>
            <div className="contact-info">
              <p>📞 +1 (555) 123-4567</p>
              <p>✉️ info@salonpro.com</p>
              <p>📍 Bengaluru</p>
            </div> 
            </div>
         </div> */}

        {/* Footer Bottom */}
        <div className="footer-bottom">
          <p>&copy; 2025 SalonPro. All rights reserved.</p>
          <div className="footer-legal">
            <Link to="/privacy">Privacy</Link>
            <Link to="/terms">Terms</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;