import React from 'react';
import './Card.css';

export const AICard = ({ id, author, photo }) => {
  return (
    <article className="ai-card">
      <div className="ai-card-image-container">
        <img 
          src={photo} 
          alt={`Photo by ${author}`}
          className="ai-card-image"
          loading="lazy"
        />
      </div>
      
      <div className="ai-card-content">
        <div className="ai-card-header">
          <h2 className="ai-card-title">Photo #{id}</h2>
        </div>
        
        <footer className="ai-card-footer">
          <span className="ai-card-author">
            <strong>By:</strong> {author}
          </span>
        </footer>
      </div>
    </article>
  );
};
