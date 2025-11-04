import React from 'react';
import { Link } from 'react-router-dom';
import './Header.css';
import logo from '../assets/logo.png';


const Header = () => {
  return (
    <header className="header">
      <div className="container">
        <nav className="nav">
          <div className="logo">
            <Link to="/">SalonPro</Link>
          </div>
          <ul className="nav-links">
            <li><Link to="/">Home</Link></li>
            <li><Link to="/about">About Us</Link></li>
            <li><Link to="/book-appointments">Book Appointments</Link></li>
              <li><Link to="/products">Products</Link></li>
                <li>
            
            </li>
            <li><Link to="/login">Login</Link></li>
           
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Header;