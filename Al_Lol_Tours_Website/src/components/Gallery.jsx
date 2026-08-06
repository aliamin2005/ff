import React, { useState } from 'react';
import { C, F, R, S, TYPE, SPACE } from '../styles/tokens';
import { Icon } from './Icons';
import { GALLERY_IMAGES } from '../data/toursData';

export default function Gallery() {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  const openLightbox = (index) => {
    setCurrentIndex(index);
    setLightboxOpen(true);
  };

  const closeLightbox = () => {
    setLightboxOpen(false);
  };

  return (
    <section className="reveal" style={{ padding: `${SPACE[16]} ${SPACE[4]}`, backgroundColor: C.gray50 }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: SPACE[12] }}>
          <h2 style={{ fontFamily: F.heading, fontSize: TYPE.h2.fontSize, color: C.navy, marginBottom: SPACE[4] }}>Capturing Egypt</h2>
          <p style={{ fontFamily: F.body, fontSize: TYPE.lg.fontSize, color: C.gray600, maxWidth: 600, margin: '0 auto' }}>Glimpses of the majestic landscapes and historic wonders.</p>
        </div>
        
        <style>
          {`
            .masonry-grid {
              column-count: 1;
              column-gap: ${SPACE[4]};
            }
            @media (min-width: 640px) {
              .masonry-grid { column-count: 2; }
            }
            @media (min-width: 1024px) {
              .masonry-grid { column-count: 3; }
            }
            .masonry-item {
              break-inside: avoid;
              margin-bottom: ${SPACE[4]};
              position: relative;
              border-radius: ${R.md};
              overflow: hidden;
              cursor: pointer;
            }
            .masonry-img {
              width: 100%;
              display: block;
              transition: transform 0.5s ease;
            }
            .masonry-item:hover .masonry-img {
              transform: scale(1.05);
            }
            .masonry-overlay {
              position: absolute;
              inset: 0;
              background: rgba(10, 25, 47, 0.6);
              opacity: 0;
              transition: opacity 0.3s ease;
              display: flex;
              align-items: center;
              justify-content: center;
              padding: ${SPACE[4]};
            }
            .masonry-item:hover .masonry-overlay {
              opacity: 1;
            }
            .masonry-caption {
              color: ${C.white};
              font-family: ${F.heading};
              font-size: ${TYPE.lg};
              text-align: center;
              transform: translateY(20px);
              transition: transform 0.3s ease;
            }
            .masonry-item:hover .masonry-caption {
              transform: translateY(0);
            }
            .lightbox {
              position: fixed;
              inset: 0;
              background: rgba(10, 25, 47, 0.95);
              z-index: 1000;
              display: flex;
              flex-direction: column;
              align-items: center;
              justify-content: center;
              padding: ${SPACE[8]};
            }
            .lightbox-close {
              position: absolute;
              top: ${SPACE[6]};
              right: ${SPACE[6]};
              background: transparent;
              border: none;
              color: ${C.white};
              cursor: pointer;
              padding: ${SPACE[2]};
            }
          `}
        </style>
        
        <div className="masonry-grid">
          {GALLERY_IMAGES.map((img, i) => (
            <div key={i} className="masonry-item" onClick={() => openLightbox(i)} role="button" tabIndex={0} aria-label={`View larger image of ${img.caption}`}>
              <img src={img.url} alt={img.caption} loading="lazy" className="masonry-img" onLoad={e => e.target.classList.add('loaded')} />
              <div className="masonry-overlay">
                <div className="masonry-caption">{img.caption}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {lightboxOpen && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label="Image gallery lightbox">
          <button className="lightbox-close" onClick={closeLightbox} aria-label="Close lightbox">
            <Icon.x size={32} />
          </button>
          <img 
            src={GALLERY_IMAGES[currentIndex].url} 
            alt={GALLERY_IMAGES[currentIndex].caption} 
            style={{ maxWidth: '100%', maxHeight: '80vh', objectFit: 'contain', borderRadius: R.md }} 
          />
          <p style={{ color: C.white, fontFamily: F.heading, fontSize: TYPE.xl.fontSize, marginTop: SPACE[6] }}>
            {GALLERY_IMAGES[currentIndex].caption}
          </p>
        </div>
      )}
    </section>
  );
}
