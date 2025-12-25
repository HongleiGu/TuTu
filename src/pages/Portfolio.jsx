import React, { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const Portfolio = () => {
  const [currentPage, setCurrentPage] = useState(0);
  
  // Dynamically import all images from portfolio folder
  const imageModules = import.meta.glob('../assets/portfolio/*.{jpg,jpeg,png,gif,webp}', { eager: true });
  const artworks = Object.entries(imageModules).map(([path, module], index) => ({
    id: index + 1,
    image: module.default,
    name: path.split('/').pop()
  }));

  const itemsPerPage = 6;
  const totalPages = Math.ceil(artworks.length / itemsPerPage);
  const startIndex = currentPage * itemsPerPage;
  const currentArtworks = artworks.slice(startIndex, startIndex + itemsPerPage);

  const nextPage = () => {
    setCurrentPage((prev) => (prev + 1) % totalPages);
  };

  const prevPage = () => {
    setCurrentPage((prev) => (prev - 1 + totalPages) % totalPages);
  };

  return (
    <div className="container" style={{ paddingBottom: '4rem' }}>
      <h2 style={{ textAlign: 'center', margin: '3rem 0' }}>My Portfolio</h2>
      <div className="portfolio-grid">
        {currentArtworks.map((artwork) => (
          <div key={artwork.id} className="portfolio-item">
            <div className="portfolio-img">
              <img src={artwork.image} alt={`Artwork ${artwork.id}`} />
            </div>
          </div>
        ))}
      </div>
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
    </div>
  );
};

export default Portfolio;
