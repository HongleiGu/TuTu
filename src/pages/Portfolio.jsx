import React, { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import img1 from '../assets/微信图片_20251225141344.jpg';
import img2 from '../assets/微信图片_20251225141348.jpg';
import img3 from '../assets/微信图片_20251225141350.jpg';
import img4 from '../assets/微信图片_20251225141353.jpg';
import img5 from '../assets/微信图片_20251225141357.jpg';
import img6 from '../assets/微信图片_20251225141402.jpg';
import img7 from '../assets/微信图片_20251225141406.jpg';
import img8 from '../assets/微信图片_20251225141409.jpg';
import img9 from '../assets/微信图片_20251225141414.jpg';
import img10 from '../assets/微信图片_20251225141419.jpg';

const Portfolio = () => {
  const [currentPage, setCurrentPage] = useState(0);
  
  const artworks = [
    { id: 1, image: img1 },
    { id: 2, image: img2 },
    { id: 3, image: img3 },
    { id: 4, image: img4 },
    { id: 5, image: img5 },
    { id: 6, image: img6 },
    { id: 7, image: img7 },
    { id: 8, image: img8 },
    { id: 9, image: img9 },
    { id: 10, image: img10 },
  ];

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
              <img src={artwork.image} alt={`Artwork ${artwork.id}`} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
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
