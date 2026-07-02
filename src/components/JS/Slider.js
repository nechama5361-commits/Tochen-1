
import React, { useState, useRef, useEffect } from 'react';
import '../CSS/Slider.css';
const Slider = ({ data = [], gap = 12, title, currentLang, renderItem, perView = 8, className = "" }) => {
  const [index, setIndex] = useState(0);
  const trackRef = useRef(null);
  const isRtl = currentLang !== 'en';
  
  // החישוב של ה-maxIndex צריך להשתמש ב-perView שקיבלנו
  const maxIndex = Math.max(0, data.length - perView);

  useEffect(() => {
    if (trackRef.current) {
      const card = trackRef.current.querySelector('.card-link-wrapper');
      if (card) {
        const step = card.offsetWidth + gap;
        trackRef.current.style.transform = `translateX(${index * step * (isRtl ? 1 : -1)}px)`;
      }
    }
  }, [index, gap, data, isRtl]);
// const Slider = ({ data = [], gap = 12, title, currentLang, renderItem }) => {
//   const perView = 8; // כפייה ל-8
//   const [index, setIndex] = useState(0);
//   const trackRef = useRef(null);
//   const isRtl = currentLang !== 'en';
//   const maxIndex = Math.max(0, data.length - perView);

//   useEffect(() => { setIndex(0); }, [currentLang]);
  

//   useEffect(() => {
//     if (trackRef.current) {
//       const card = trackRef.current.querySelector('.card-link-wrapper');
//       if (card) {
//         const step = card.offsetWidth + gap;
//         trackRef.current.style.transform = `translateX(${index * step * (isRtl ? 1 : -1)}px)`;
//       }
//     }
//   }, [index, gap, data, isRtl]);

  return (
    // <div className={`cards-slider ${isRtl ? 'rtl-mode' : 'ltr-mode'}`}>
    // שים לב להוספת ה-class הדינמי: className={`cards-slider ... per-view-${perView}`}
       <div className={`cards-slider ${isRtl ? 'rtl-mode' : 'ltr-mode'} ${className} per-view-${perView}`}>
    {/* // <div className={`cards-slider ${isRtl ? 'rtl-mode' : 'ltr-mode'} ${className}`}> */}
      {title && <h2 className="slider-title">{title}</h2>}
      
      {/* <button 
  className={`slider-btn prev-btn ${index === 0 ? 'disabled' : ''}`} 
  onClick={() => setIndex(p => Math.max(0, p - perView))} // שינוי ל-perView
>
  {isRtl ? '‹' : '›'}
</button> */}
{/* <button 
  className="slider-btn prev-btn"
  style={{ display: index > 0 ? 'flex' : 'none' }}
  onClick={() => setIndex(p => Math.max(0, p - perView))}
>
  {isRtl ? '‹' : '›'}
</button> */}
<button 
  className="slider-btn prev-btn"
  style={{ display: index > 0 ? 'flex' : 'none' }}
  onClick={() => setIndex(p => Math.max(0, p - perView))}
>
  ‹
</button>

      <div className="cards-window">
        <div className="cards-track" ref={trackRef} style={{ gap: `${gap}px` }}>
          {data.map((item, i) => (
            <div key={item.id || i} className="card-link-wrapper">
              {renderItem ? renderItem(item) : (
                <a className="video-card-link" href={item.link}>
                  <div className="standard-video-card">
                    <div className="video-image-wrapper"><img src={item.img} alt="" loading="lazy" /></div>
                    <div className="video-card-content"><h4>{currentLang === 'en' ? item.titleEn : item.titleHe}</h4></div>
                  </div>
                </a>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* <button 
  className={`slider-btn next-btn ${index >= maxIndex ? 'disabled' : ''}`} 
  onClick={() => setIndex(p => Math.min(maxIndex, p + perView))} // שינוי ל-perView
>
  {isRtl ? '›' : '‹'}
</button> */}
{/* <button 
  className="slider-btn next-btn"
  style={{ display: index < maxIndex ? 'flex' : 'none' }}
  onClick={() => setIndex(p => Math.min(maxIndex, p + perView))}
>
  {isRtl ? '›' : '‹'}
</button> */}
<button 
  className="slider-btn next-btn"
  style={{ display: index < maxIndex ? 'flex' : 'none' }}
  onClick={() => setIndex(p => Math.min(maxIndex, p + perView))}
>
  ›
</button>
    </div>
  );
};
export default Slider;