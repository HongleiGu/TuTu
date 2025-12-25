import React from 'react';
import { Instagram } from 'lucide-react';
import photo from '../assets/photo.jpg';

const About = () => {
  return (
    <div className="container about-section">
      <div className="about-image">
        <img src={photo} alt="Tutu Shiyun Hou" />
      </div>
      <div className="about-text">
        <h2>About Me</h2>
        <p style={{ margin: '1rem 0' }}>
          Hello! I'm Tutu Shiyun Hou. I love creating cute and healing art.
          This is my personal space where I share my works and thoughts.
        </p>
        <div className="social-links">
          <a href="https://www.instagram.com/tutushiyun?igsh=MWFnZmJjaTUwMTJmeg==" target="_blank" rel="noopener noreferrer" className="btn" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Instagram size={20} />
            Follow me on Instagram
          </a>
        </div>
      </div>
    </div>
  );
};

export default About;
