import React, { useState, useRef, useEffect } from 'react';
import '../CSS/Slider.css';

const Slider = ({
  data = [],
  perView = 5,
  gap = 12,
  title,
  currentLang,
  renderItem 
}) => {
  const [index, setIndex] = useState(0);
  const trackRef = useRef(null);
  const holdInterval = useRef(null);

  const maxIndex = Math.max(0, data.length - perView);

  useEffect(() => {
    if (trackRef.current) {
      const card = trackRef.current.querySelector('.card-link-wrapper');
      if (card) {
        const step = card.offsetWidth + gap;
        trackRef.current.style.transform = `translateX(${index * step}px)`;
      }
    }
  }, [index, gap, data]);

  const startHold = (direction) => {
    if (holdInterval.current) return;
    holdInterval.current = setInterval(() => {
      setIndex((prev) => {
        if (direction === 'next' && prev < maxIndex) return prev + 1;
        if (direction === 'prev' && prev > 0) return prev - 1;
        return prev;
      });
    }, 120);
  };

  const stopHold = () => {
    clearInterval(holdInterval.current);
    holdInterval.current = null;
  };

  const handleManualClick = (direction) => {
    if (direction === 'next' && index < maxIndex) setIndex(index + 1);
    if (direction === 'prev' && index > 0) setIndex(index - 1);
  };

  if (!data || data.length === 0) return null;

  return (
    <div className="cards-slider">
      {title && <h2 className="slider-title">{title}</h2>}

      <button
        type="button"
        className={`slider-btn prev-btn ${index === 0 ? 'disabled' : ''}`}
        onMouseDown={() => startHold('prev')}
        onMouseUp={stopHold}
        onMouseLeave={stopHold}
        onTouchStart={() => startHold('prev')}
        onTouchEnd={stopHold}
        onClick={() => handleManualClick('prev')}
      >
        ‹
      </button>

      <button
        type="button"
        className={`slider-btn next-btn ${index >= maxIndex ? 'disabled' : ''}`}
        onMouseDown={() => startHold('next')}
        onMouseUp={stopHold}
        onMouseLeave={stopHold}
        onTouchStart={() => startHold('next')}
        onTouchEnd={stopHold}
        onClick={() => handleManualClick('next')}
      >
        ›
      </button>

      <div className="cards-window">
        <div className="cards-track" ref={trackRef} style={{ gap: `${gap}px` }}>
          {data.map((item, i) => (
            <div 
              key={item.id || i} 
              className="card-link-wrapper" 
              style={{ flex: `0 0 calc((100% - (${gap}px * ${perView - 1})) / ${perView})` }}
            >
              {/* מנגנון הגנה: בודק האם פונקציית renderItem קיימת ותקינה, אם לא - מציג כרטיס דיפולטיבי */}
              {typeof renderItem === 'function' ? (
                renderItem(item)
              ) : (
                <a className="video-card-link" href={item.link}>
                  <div className="standard-video-card">
                    <div className="video-image-wrapper">
                      <img src={item.img} alt={item.titleHe || ''} loading="lazy" />
                    </div>
                    <div className="video-card-content">
                      <h4>
                        {currentLang === 'en' ? item.titleEn || item.titleHe : item.titleHe}
                      </h4>
                    </div>
                  </div>
                </a>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Slider;