import React from 'react';

export const Card = ({ image, children }) => {
  return (
    <div className="card" style={{ width: '18rem', marginBottom: '2rem' }}>
      {image && (
        <img 
          src={image.src} 
          className="card-img-top" 
          alt={image.alt || "Card image"} 
        />
      )}
      <div className="card-body">
        {children}
      </div>
    </div>
  );
};