import React from 'react';
import { Link } from 'react-scroll';
import './Hero.css';

const Hero = () => {
  return (
    <section id="home" className="hero">
      <div className="hero-background"></div>
      <div className="container">
        <div className="hero-content">
          <div className="hero-logo">
            <img 
              src="/Images/WhatsApp Image 2025-12-16 at 12.33.55_ccdb0121.jpg" 
              alt="Victor Charles" 
              className="main-logo"
            />
          </div>
          <h1 className="hero-title">Solving Business Pain Points</h1>
          <p className="hero-subtitle">
            Expert consulting solutions that transform challenges into opportunities through innovative technology and creative problem-solving
          </p>
          <div className="hero-buttons">
            <Link to="contact" smooth={true} duration={500} className="btn btn-primary">
              Get Started
            </Link>
            <Link to="solutions" smooth={true} duration={500} className="btn btn-secondary">
              Our Solutions
            </Link>
          </div>
        </div>
      </div>
      <div className="scroll-indicator">
        <div className="mouse"></div>
      </div>
    </section>
  );
};

export default Hero;

