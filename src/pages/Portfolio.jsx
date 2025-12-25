import React from 'react';
import { useNavigate } from 'react-router-dom';
import LazyImage from '../components/LazyImage';

const Portfolio = () => {
  const navigate = useNavigate();
  
  // Get all folders in portfolio directory
  const projectModules = import.meta.glob('../assets/portfolio/*/*.{jpg,jpeg,png,gif,webp}', { eager: true });
  
  // Group images by project folder
  const projects = {};
  Object.keys(projectModules).forEach(path => {
    const match = path.match(/\/portfolio\/([^\/]+)\//)
    if (match) {
      const projectName = match[1];
      if (!projects[projectName]) {
        projects[projectName] = [];
      }
      projects[projectName].push(projectModules[path].default);
    }
  });

  return (
    <div className="container" style={{ paddingBottom: '4rem' }}>
      <h2 style={{ textAlign: 'center', margin: '3rem 0' }}>My Projects</h2>
      <div className="portfolio-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem', padding: '2rem 0' }}>
        {Object.entries(projects).map(([projectName, images]) => (
          <div 
            key={projectName} 
            className="portfolio-item" 
            onClick={() => navigate(`/portfolio/${projectName}`)}
            style={{ cursor: 'pointer' }}
          >
            <div className="portfolio-img">
              <LazyImage src={images[0]} alt={projectName} />
            </div>
            <div style={{ padding: '1.5rem', textAlign: 'center' }}>
              <h3>{projectName.replace(/-/g, ' ').replace(/\b\w/g, c => c.toUpperCase())}</h3>
              <p style={{ color: '#888', marginTop: '0.5rem' }}>{images.length} images</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Portfolio;
