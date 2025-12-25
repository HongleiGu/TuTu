import React, { useState, useEffect } from 'react';

const LazyImage = ({ src, alt, className, style }) => {
  const [isLoaded, setIsLoaded] = useState(false);
  const [currentSrc, setCurrentSrc] = useState('');

  useEffect(() => {
    // Create a tiny placeholder (1px transparent gif)
    const placeholder = 'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7';
    setCurrentSrc(placeholder);

    // Load the actual image
    const img = new Image();
    img.src = src;
    img.onload = () => {
      setCurrentSrc(src);
      setIsLoaded(true);
    };
  }, [src]);

  return (
    <img
      src={currentSrc}
      alt={alt}
      className={className}
      style={{
        ...style,
        filter: isLoaded ? 'none' : 'blur(20px)',
        opacity: isLoaded ? 1 : 0.6,
        transition: 'filter 0.5s ease-out, opacity 0.5s ease-out',
      }}
    />
  );
};

export default LazyImage;
