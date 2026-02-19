import React, { useState, useEffect } from 'react';
import { AICard } from './Card';
import { useFetch } from '../hooks/useFetch';
import { Loading } from '../components/Loading';

export const PhotoGallery = () => {
  const [counter, setCounter] = useState(1);
  
  // Fetch photo data using the custom hook
  const { data: photo, isLoading, hasError } = useFetch(
    `https://picsum.photos/id/${counter}/info`
  );

  const handleNext = () => {
    setCounter(counter + 1);
  };

  const handlePrev = () => {
    if (counter > 1) {
      setCounter(counter - 1);
    }
  };

  if (isLoading) return <Loading />;
  if (hasError) return <p>Error loading photo</p>;
  if (!photo) return <p>No photo available</p>;

  return (
    <div style={{ padding: '20px', maxWidth: '600px', margin: '0 auto' }}>
      <AICard 
        id={photo.id} 
        author={photo.author} 
        photo={photo.download_url}
      />
      
      <div style={{ marginTop: '20px', display: 'flex', gap: '10px', justifyContent: 'center' }}>
        <button 
          onClick={handlePrev}
          disabled={counter <= 1}
          style={{
            padding: '10px 20px',
            cursor: counter <= 1 ? 'not-allowed' : 'pointer',
            opacity: counter <= 1 ? 0.5 : 1
          }}
        >
          ← Previous
        </button>
        
        <span style={{ alignSelf: 'center', fontWeight: 'bold' }}>
          Photo #{counter}
        </span>
        
        <button 
          onClick={handleNext}
          style={{
            padding: '10px 20px',
            cursor: 'pointer'
          }}
        >
          Next →
        </button>
      </div>
    </div>
  );
};
