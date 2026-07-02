
// import React, { useEffect, useState, useRef } from 'react';
// import { useNavigate } from 'react-router-dom';
// import '../CSS/AllContentModal.css';

// const AllContentModal = React.memo(({
//   isOpen,
//   onClose,
//   title,
//   data = [],
//   onItemClick
// }) => {
//   const [active, setActive] = useState(false);
//   const [visibleCount, setVisibleCount] = useState(20);

//   const gridRef = useRef(null);
//   const navigate = useNavigate();

//   useEffect(() => {
//     if (isOpen) {
//       setVisibleCount(20);

//       const timer = setTimeout(() => {
//         setActive(true);
//       }, 30);

//       return () => clearTimeout(timer);
//     } else {
//       setActive(false);
//     }
//   }, [isOpen]);

//   const handleScroll = () => {
//     if (!gridRef.current) return;

//     const {
//       scrollTop,
//       scrollHeight,
//       clientHeight
//     } = gridRef.current;

//     if (scrollHeight - scrollTop <= clientHeight + 100) {
//       if (visibleCount < data.length) {
//         window.requestAnimationFrame(() => {
//           setVisibleCount(prev =>
//             Math.min(prev + 20, data.length)
//           );
//         });
//       }
//     }
//   };

//   const handleCardClick = (item) => {
//   onClose();

//   // 1. אם יש handler חיצוני (וידאו / התנהגות מותאמת)
//   if (onItemClick) {
//     onItemClick(item);
//     return;
//   }

//   // 2. אם יש לינק מפורש
//   if (item.link) {
//     navigate(item.link);
//     return;
//   }

//   // 3. fallback לפודקאסט
//   const podcastId =
//     item.titleHe ||
//     item.subCategoryHe ||
//     item.id;

//   if (podcastId) {
//     navigate(`/podcast/${encodeURIComponent(podcastId)}`);
//   }
// };

//   if (!isOpen) return null;

// const visibleData = data;
//   return (
//     <div
//       className={`modal-overlay ${active ? 'active' : ''}`}
//       onClick={onClose}
//     >
//       <div
//         className={`modal-container ${active ? 'active' : ''}`}
//         onClick={(e) => e.stopPropagation()}
//       >
//         <div className="modal-header">
//           <h2 className="modal-title-text">
//             {title}
//           </h2>

//           <button
//             className="modal-close-x"
//             onClick={onClose}
//           >
//             &times;
//           </button>
//         </div>

//         <div
//           className="modal-body-grid"
//           ref={gridRef}
//           onScroll={handleScroll}
//           style={{
//             overflowY: 'auto',
//             height: '100%'
//           }}
//         >
//           {visibleData.map((item, index) => (
//             <div
//               key={item.id || index}
//               className="modal-card-item"
//               onClick={() => handleCardClick(item)}
//               style={{ cursor: 'pointer' }}
//             >
//               <div className="modal-card-image-wrapper">
//                 <img
//                   src={item.thumbnailUrl
// }
//                   alt={
//                     item.titleHe ||
//                     item.title ||
//                     item.fullTitle ||
//                     ''
//                   }
//                   className="modal-card-img"
//                   loading="lazy"
//                 />
//               </div>

          
//             </div>
//           ))}
//         </div>
//       </div>
//     </div>
//   );
// });

// export default AllContentModal;


import React, { useEffect, useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import '../CSS/AllContentModal.css';

const AllContentModal = React.memo(({
  isOpen,
  onClose,
  title,
  data = [],
  onItemClick
}) => {
  const [active, setActive] = useState(false);
  const [visibleCount, setVisibleCount] = useState(20);

  const gridRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (isOpen) {
      setVisibleCount(20);

      const timer = setTimeout(() => {
        setActive(true);
      }, 30);

      return () => clearTimeout(timer);
    } else {
      setActive(false);
    }
  }, [isOpen]);

  const handleScroll = () => {
    if (!gridRef.current) return;

    const {
      scrollTop,
      scrollHeight,
      clientHeight
    } = gridRef.current;

    if (scrollHeight - scrollTop <= clientHeight + 100) {
      if (visibleCount < data.length) {
        window.requestAnimationFrame(() => {
          setVisibleCount(prev =>
            Math.min(prev + 20, data.length)
          );
        });
      }
    }
  };

  const handleCardClick = (item) => {
    onClose();

    // 1. אם יש handler חיצוני (וידאו / התנהגות מותאמת)
    if (onItemClick) {
      onItemClick(item);
      return;
    }

    // 2. אם יש לינק מפורש
    if (item.link) {
      navigate(item.link);
      return;
    }

    // 3. fallback לפודקאסט
    const podcastId =
      item.titleHe ||
      item.subCategoryHe ||
      item.id;

    if (podcastId) {
      navigate(`/podcast/${encodeURIComponent(podcastId)}`);
    }
  };

  // בדיוק כמו שהסליידרים בעמוד הבית עושים לפני שהם מעבירים item ל-Card,
  // כאן מחשבים את אותה תמונה עם אותו סדר עדיפויות
  const getItemImage = (item) =>
    item.thumbnailUrl || item.img || item.imageUrl || '';

  if (!isOpen) return null;

  const visibleData = data;
  return (
    <div
      className={`modal-overlay ${active ? 'active' : ''}`}
      onClick={onClose}
    >
      <div
        className={`modal-container ${active ? 'active' : ''}`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="modal-header">
          <h2 className="modal-title-text">
            {title}
          </h2>

          <button
            className="modal-close-x"
            onClick={onClose}
          >
            &times;
          </button>
        </div>

        <div
          className="modal-body-grid"
          ref={gridRef}
          onScroll={handleScroll}
          style={{
            overflowY: 'auto',
            height: '100%'
          }}
        >
          {visibleData.map((item, index) => (
            <div
              key={item.id || index}
              className="modal-card-item"
              onClick={() => handleCardClick(item)}
              style={{ cursor: 'pointer' }}
            >
              <div className="modal-card-image-wrapper">
                <img
                  src={getItemImage(item)}
                  alt={
                    item.titleHe ||
                    item.title ||
                    item.fullTitle ||
                    item.nameHe ||
                    ''
                  }
                  className="modal-card-img"
                  loading="lazy"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
});

export default AllContentModal;