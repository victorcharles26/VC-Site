import React, { useState, useEffect } from 'react';
import { Link } from 'react-scroll';
import './Navbar.css';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <nav className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
      <div className="container">
        <div className="nav-content">
          <Link to="home" smooth={true} duration={500} className="logo">
            <img src="/Images/icon.jpg" alt="Victor Charles Logo" className="logo-icon" />
            <span className="logo-text">Victor Charles</span>
          </Link>
          <button 
            className={`mobile-menu-toggle ${isMobileMenuOpen ? 'active' : ''}`}
            onClick={toggleMobileMenu}
            aria-label="Toggle menu"
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
          <ul className={`nav-menu ${isMobileMenuOpen ? 'active' : ''}`}>
            <li>
              <Link to="home" smooth={true} duration={500} className="nav-link" onClick={closeMobileMenu}>
                Home
              </Link>
            </li>
            <li>
              <Link to="services" smooth={true} duration={500} className="nav-link" onClick={closeMobileMenu}>
                Services
              </Link>
            </li>
            <li>
              <Link to="solutions" smooth={true} duration={500} className="nav-link" onClick={closeMobileMenu}>
                Solutions
              </Link>
            </li>
            <li>
              <Link to="about" smooth={true} duration={500} className="nav-link" onClick={closeMobileMenu}>
                About
              </Link>
            </li>
            <li>
              <Link to="contact" smooth={true} duration={500} className="nav-link" onClick={closeMobileMenu}>
                Contact
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

