import React, { useState } from 'react';

interface ImageGalleryProps {
  images: Array<{
    src: string;
    alt: string;
    caption?: string;
  }>;
  title?: string;
}

export default function ImageGallery({ images, title = "Image Gallery" }: ImageGalleryProps): React.ReactElement {
  const [selectedImageIndex, setSelectedImageIndex] = useState<number | null>(null);

  const openLightbox = (index: number) => {
    setSelectedImageIndex(index);
  };

  const closeLightbox = () => {
    setSelectedImageIndex(null);
  };

  const navigateImage = (direction: 'prev' | 'next') => {
    if (selectedImageIndex === null) return;

    let newIndex = selectedImageIndex;
    if (direction === 'next') {
      newIndex = (selectedImageIndex + 1) % images.length;
    } else {
      newIndex = (selectedImageIndex - 1 + images.length) % images.length;
    }
    setSelectedImageIndex(newIndex);
  };

  return (
    <div className="image-gallery">
      {title && <h5>{title}</h5>}
      
      <div className="row">
        {images.map((image, index) => (
          <div key={index} className="col col--2 margin-bottom--lg" style={{ flex: '0 0 auto', width: '15%' }}>
            <img
              src={image.src}
              alt={image.alt}
              style={{ width: '100%', height: 'auto', cursor: 'pointer', borderRadius: 'var(--ifm-global-radius)' }}
              onClick={() => openLightbox(index)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  openLightbox(index);
                }
              }}
              tabIndex={0}
              title={image.alt}
            />
          </div>
        ))}
      </div>

      {/* Lightbox */}
      {selectedImageIndex !== null && (
        <div 
          className="modal modal--centered"
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            backgroundColor: 'rgba(0, 0, 0, 0.8)',
            zIndex: 1000,
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
          }}
          onClick={closeLightbox}
        >
          <div 
            style={{
              position: 'relative',
              maxWidth: '90%',
              maxHeight: '90%',
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              style={{
                position: 'absolute',
                top: '-40px',
                right: 0,
                background: 'white',
                border: 'none',
                fontSize: '1.5rem',
                cursor: 'pointer',
                borderRadius: '50%',
                width: '40px',
                height: '40px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
              onClick={closeLightbox}
              aria-label="Close lightbox"
            >
              &times;
            </button>
            
            <button
              style={{
                position: 'absolute',
                left: '-50px',
                top: '50%',
                transform: 'translateY(-50%)',
                background: 'rgba(255, 255, 255, 0.7)',
                border: 'none',
                fontSize: '1.5rem',
                cursor: 'pointer',
                borderRadius: '50%',
                width: '40px',
                height: '40px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
              onClick={() => navigateImage('prev')}
              aria-label="Previous image"
            >
              &#8249;
            </button>
            
            <button
              style={{
                position: 'absolute',
                right: '-50px',
                top: '50%',
                transform: 'translateY(-50%)',
                background: 'rgba(255, 255, 255, 0.7)',
                border: 'none',
                fontSize: '1.5rem',
                cursor: 'pointer',
                borderRadius: '50%',
                width: '40px',
                height: '40px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
              onClick={() => navigateImage('next')}
              aria-label="Next image"
            >
              &#8250;
            </button>
            
            <img
              src={images[selectedImageIndex].src}
              alt={images[selectedImageIndex].alt}
              style={{ maxWidth: '100%', maxHeight: '80vh', borderRadius: '4px' }}
            />
            
            {images[selectedImageIndex].caption && (
              <p style={{ color: 'white', marginTop: '10px', textAlign: 'center' }}>
                {images[selectedImageIndex].caption}
              </p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}