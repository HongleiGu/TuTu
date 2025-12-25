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
      projects[projectName].push({
        path,
        url: projectModules[path].default,
        filename: path.split('/').pop().toLowerCase()
      });
    }
  });

  // Select cover image for each project
  const getProjectCover = (images) => {
    // First try to find title.png or title.jpg
    const titleImage = images.find(img => 
      img.filename === 'title.png' || 
      img.filename === 'title.jpg' ||
      img.filename === 'title.jpeg'
    );
    if (titleImage) return titleImage.url;
    
    // Otherwise return first image
    return images[0].url;
  };

  return (
    <div className="container" style={{ paddingBottom: '4rem' }}>
      <h2 style={{ textAlign: 'center', margin: '3rem 0' }}>My Projects</h2>
      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', 
        gap: '2rem', 
        padding: '2rem 0' 
      }}>
        {Object.entries(projects).map(([projectName, images]) => (
          <div 
            key={projectName} 
            className="portfolio-item" 
            onClick={() => navigate(`/portfolio/${projectName}`)}
            style={{ 
              cursor: 'pointer',
              display: 'flex',
              flexDirection: 'column'
            }}
          >
            <div style={{ 
              width: '100%', 
              height: '300px', 
              overflow: 'hidden',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              backgroundColor: '#f5f5f5',
              borderRadius: '20px 20px 0 0'
            }}>
              <LazyImage 
                src={getProjectCover(images)} 
                alt={projectName}
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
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
