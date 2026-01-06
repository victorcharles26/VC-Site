import React from 'react';
import './About.css';

const About = () => {
  const stats = [
    { number: '100+', label: 'Projects Delivered' },
    { number: '50+', label: 'Happy Clients' },
    { number: '15+', label: 'Years Experience' }
  ];

  return (
    <section id="about" className="about">
      <div className="container">
        <div className="about-content">
          <div className="about-text">
            <h2 className="section-title">About Victor Charles</h2>
            <p className="about-description">
              We are a specialized consulting firm focused on creating solutions that help businesses solve their most critical pain points. Our expertise spans technology, strategy, and creative problem-solving.
            </p>
            <p className="about-description">
              Whether your challenge requires a technical solution, a strategic pivot, or a creative approach, we bring deep industry knowledge and innovative thinking to deliver results that matter.
            </p>
            <div className="about-stats">
              {stats.map((stat, index) => (
                <div key={index} className="stat-item">
                  <div className="stat-number">{stat.number}</div>
                  <div className="stat-label">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;

