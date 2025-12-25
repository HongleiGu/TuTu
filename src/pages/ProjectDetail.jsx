import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ChevronLeft, ChevronRight, ArrowLeft } from 'lucide-react';

const ProjectDetail = () => {
  const { projectName } = useParams();
  const navigate = useNavigate();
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

  return (
    <div className="container" style={{ paddingBottom: '4rem' }}>
      <button 
        onClick={() => navigate('/portfolio')} 
        className="btn" 
        style={{ margin: '2rem 0', display: 'flex', alignItems: 'center', gap: '0.5rem' }}
      >
        <ArrowLeft size={20} />
        Back to Projects
      </button>
      
      <h2 style={{ textAlign: 'center', margin: '2rem 0' }}>
        {projectName.replace(/-/g, ' ').replace(/\b\w/g, c => c.toUpperCase())}
      </h2>
      
      <div className="portfolio-grid">
        {currentImages.map((item, index) => (
          <div key={index} className="portfolio-item">
            <div className="portfolio-img">
              <img src={item.image} alt={item.name} />
            </div>
          </div>
        ))}
      </div>
      
      {totalPages > 1 && (
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '2rem', marginTop: '2rem' }}>
          <button onClick={prevPage} className="btn" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <ChevronLeft size={20} />
            Previous
          </button>
          <span style={{ fontSize: '1.1rem', fontWeight: 'bold' }}>
            Page {currentPage + 1} of {totalPages}
          </span>
          <button onClick={nextPage} className="btn" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            Next
            <ChevronRight size={20} />
          </button>
        </div>
      )}
    </div>
  );
};

export default ProjectDetail;
