// import React, { useState, useEffect } from 'react';
// import { getFirestore, doc, getDoc } from 'firebase/firestore';
// import Slider from '../JS/Slider';
// import { VideoCard } from './CardComponents';

// const RecentlyViewedSlider = ({ db, currentUser, currentProfileId, rawVideos, onVideoClick }) => {
//   const [recentlyViewed, setRecentlyViewed] = useState([]);

//   useEffect(() => {
//     const fetchRecentlyViewed = async () => {
//       if (!currentUser?.uid || !currentProfileId || rawVideos.length === 0) return;
      
//       const profileRef = doc(db, `users/${currentUser.uid}/profiles/${currentProfileId}`);
//       const profileSnap = await getDoc(profileRef);
      
//       if (profileSnap.exists()) {
//         const viewedIds = profileSnap.data().recentlyViewed || [];
//         const viewedVideos = viewedIds
//           .map(id => rawVideos.find(v => v.id === id))
//           .filter(v => v !== undefined);
//         setRecentlyViewed(viewedVideos);
//       }
//     };

//     fetchRecentlyViewed();
//   }, [currentUser, currentProfileId, rawVideos]);

//   if (recentlyViewed.length === 0) return null; // לא מרנדר כלום אם אין נתונים

//   return (
//     <section className="slider-section">
//       <div className="slider-header-wrapper">
//         <h2 className="slider-title">נצפו לאחרונה</h2>
//       </div>
//       <Slider 
//         data={recentlyViewed} 
//         perView={5} 
//         gap={12} 
//         renderItem={(item) => (
//           <div onClick={(e) => onVideoClick(e, item)} style={{ cursor: 'pointer' }}>
//             <VideoCard item={item} />
//           </div>
//         )}
//       />
//     </section>
//   );
// };

// export default RecentlyViewedSlider;




import React, { useState, useEffect } from 'react';
import { getFirestore, doc, getDoc } from 'firebase/firestore';
import Slider from '../JS/Slider';
import { RecentVideoCard } from './CardComponents'; // ייבוא הקומפוננטה החדשה
import '../CSS/RecentlyViewedSlider.css'
const RecentlyViewedSlider = ({ db, currentUser, currentProfileId, rawVideos, onVideoClick }) => {
  const [recentlyViewed, setRecentlyViewed] = useState([]);

  useEffect(() => {
    const fetchRecentlyViewed = async () => {
      if (!currentUser?.uid || !currentProfileId || rawVideos.length === 0) return;
      
      const profileRef = doc(db, `users/${currentUser.uid}/profiles/${currentProfileId}`);
      const profileSnap = await getDoc(profileRef);
      
      if (profileSnap.exists()) {
        const viewedIds = profileSnap.data().recentlyViewed || [];
        const viewedVideos = viewedIds
          .map(id => rawVideos.find(v => v.id === id))
          .filter(v => v !== undefined);
        setRecentlyViewed(viewedVideos);
      }
    };

    fetchRecentlyViewed();
  }, [currentUser, currentProfileId, rawVideos]);

  if (recentlyViewed.length === 0) return null; // לא מרנדר כלום אם אין נתונים

  return (
    <section className="slider-section">
      <div className="slider-header-wrapper">
        <h2 className="slider-title">נצפו לאחרונה</h2>
      </div>
      // ... בתוך ה-return של הסליידר ...
<Slider 
  data={recentlyViewed} 
  perView={5} 
  gap={12} 
  renderItem={(item) => (
    <div onClick={(e) => onVideoClick(e, item)} style={{ cursor: 'pointer' }}>
      {/* כאן משתמשים בעיצוב החדש */}
      <RecentVideoCard item={item} />
    </div>
  )}
/>
    </section>
  );
};

export default RecentlyViewedSlider;