import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ChevronLeft, ChevronRight, ArrowLeft, Grid, Image } from 'lucide-react';
import LazyImage from '../components/LazyImage';

const ProjectDetail = () => {
  const { projectName } = useParams();
  const navigate = useNavigate();
  const [viewMode, setViewMode] = useState('waterfall'); // 'waterfall' or 'pagination'
  const [currentPage, setCurrentPage] = useState(0);
  
  // Get all images for this project
  const imageModules = import.meta.glob('../assets/portfolio/*/*.{jpg,jpeg,png,gif,webp}', { eager: true });
  
  const projectImages = Object.entries(imageModules)
    .filter(([path]) => path.includes(`/portfolio/${projectName}/`))
    .map(([path, module]) => ({
      path,
      image: module.default,
      name: path.split('/').pop()
    }));

  const itemsPerPage = 6;
  const totalPages = Math.ceil(projectImages.length / itemsPerPage);
  const startIndex = currentPage * itemsPerPage;
  const currentImages = projectImages.slice(startIndex, startIndex + itemsPerPage);

  const nextPage = () => {
    setCurrentPage((prev) => (prev + 1) % totalPages);
  };

  const prevPage = () => {
    setCurrentPage((prev) => (prev - 1 + totalPages) % totalPages);
  };

  const handleScreenClick = (e) => {
    if (viewMode !== 'pagination') return;
    const clickX = e.clientX;
    const screenWidth = window.innerWidth;
    if (clickX < screenWidth * 0.3) {
      prevPage();
    } else if (clickX > screenWidth * 0.7) {
      nextPage();
    }
  };

  return (
    <div className="container" style={{ paddingBottom: '4rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', margin: '2rem 0' }}>
        <button 
          onClick={() => navigate('/portfolio')} 
          className="btn" 
          style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}
        >
          <ArrowLeft size={20} />
          Back to Projects
        </button>
        
        <div style={{ display: 'flex', gap: '1rem' }}>
          <button 
            onClick={() => setViewMode('waterfall')} 
            className="btn"
            style={{ 
              opacity: viewMode === 'waterfall' ? 1 : 0.5,
              display: 'flex', 
              alignItems: 'center', 
              gap: '0.5rem' 
            }}
          >
            <Grid size={20} />
            Waterfall
          </button>
          <button 
            onClick={() => setViewMode('pagination')} 
            className="btn"
            style={{ 
              opacity: viewMode === 'pagination' ? 1 : 0.5,
              display: 'flex', 
              alignItems: 'center', 
              gap: '0.5rem' 
            }}
          >
            <Image size={20} />
            Pagination
          </button>
        </div>
      </div>
      
      <h2 style={{ textAlign: 'center', margin: '2rem 0' }}>
        {projectName.replace(/-/g, ' ').replace(/\b\w/g, c => c.toUpperCase())}
      </h2>
      
      {viewMode === 'waterfall' ? (
        <div className="portfolio-grid">
          {projectImages.map((item, index) => (
            <div key={index} className="portfolio-item">
              <div className="portfolio-img">
                <LazyImage src={item.image} alt={item.name} />
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div onClick={handleScreenClick} style={{ cursor: 'pointer', minHeight: '60vh' }}>
          <div className="portfolio-grid">
            {currentImages.map((item, index) => (
              <div key={index} className="portfolio-item">
                <div className="portfolio-img">
                  <LazyImage src={item.image} alt={item.name} />
                </div>
              </div>
            ))}
          </div>
          
          {totalPages > 1 && (
            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '2rem', marginTop: '2rem' }}>
              <button onClick={(e) => { e.stopPropagation(); prevPage(); }} className="btn" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <ChevronLeft size={20} />
                Previous
              </button>
              <span style={{ fontSize: '1.1rem', fontWeight: 'bold' }}>
                Page {currentPage + 1} of {totalPages}
              </span>
              <button onClick={(e) => { e.stopPropagation(); nextPage(); }} className="btn" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                Next
                <ChevronRight size={20} />
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default ProjectDetail;
