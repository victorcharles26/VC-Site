import React from 'react';
import { 
  FaBriefcase, 
  FaCogs, 
  FaPalette, 
  FaChartLine, 
  FaHandshake, 
  FaRocket 
} from 'react-icons/fa';
import './Services.css';

const Services = () => {
  const services = [
    {
      icon: <FaBriefcase />,
      title: 'Business Strategy',
      description: 'Strategic planning and analysis to identify growth opportunities and optimize operations'
    },
    {
      icon: <FaCogs />,
      title: 'Technology Solutions',
      description: 'Custom tech solutions designed to streamline processes and enhance productivity'
    },
    {
      icon: <FaPalette />,
      title: 'Creative Solutions',
      description: 'Innovative design and creative strategies to elevate your brand and customer experience'
    },
    {
      icon: <FaChartLine />,
      title: 'Process Optimization',
      description: 'Analyze and improve workflows to eliminate inefficiencies and reduce costs'
    },
    {
      icon: <FaHandshake />,
      title: 'Change Management',
      description: 'Guide organizations through transformation with proven methodologies'
    },
    {
      icon: <FaRocket />,
      title: 'Growth Consulting',
      description: 'Data-driven insights to accelerate growth and maximize market potential'
    }
  ];

  return (
    <section id="services" className="services">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Our Services</h2>
          <p className="section-subtitle">Comprehensive consulting expertise across multiple domains</p>
        </div>
        <div className="services-grid">
          {services.map((service, index) => (
            <div key={index} className="service-card">
              <div className="service-icon">{service.icon}</div>
              <h3 className="service-title">{service.title}</h3>
              <p className="service-description">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;

