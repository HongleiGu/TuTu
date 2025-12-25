import React from 'react';
import { Link } from 'react-router-dom';
import coverImg from '../assets/cover.png';

const Home = () => {
  return (
    <div className="home">
      <div className="hero" style={{ backgroundImage: `url(${coverImg})` }}>
        <div className="hero-overlay"></div>
        <div className="hero-content">
          <h1>Hi, I'm Tutu</h1>
          <p>Welcome to my creative space.</p>
          <Link to="/portfolio" className="btn">View My Work</Link>
        </div>
      </div>
    </div>
  );
};

export default Home;
