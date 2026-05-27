// import React, { useEffect, useState, useCallback } from 'react';
// import { getFirestore, doc, getDoc, initializeFirestore } from 'firebase/firestore';
// import { getAuth, onAuthStateChanged } from 'firebase/auth';
// import { getApp } from 'firebase/app';
// import './MyList.css';
// import { useTranslation } from 'react-i18next';
// import { Link } from 'react-router-dom';


// const getSafeDb = () => {
//   try {
//     const app = getApp();
//     return initializeFirestore(app, { experimentalForceLongPolling: true });
//   } catch (e) {
//     return getFirestore();
//   }
// };

// const db = getSafeDb();

// function MyList() {
//   const auth = getAuth();
//   const [favorites, setFavorites] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const { t, i18n } = useTranslation();
//   useEffect(() => {
//     window.scrollTo(0, 0);
//   }, []);
  

//   // פונקציה לשליפת המפתח הייחודי ל-Cache
//   const getCacheKey = (uid) => {
//     const activeProfileId = localStorage.getItem('activeProfileId');
//     return activeProfileId ? `favorites_cache_${uid}_${activeProfileId}` : null;
//   };

//   const fetchMyList = useCallback(async (currentUser) => {
//     const activeProfileId = localStorage.getItem('activeProfileId');
//     const cacheKey = getCacheKey(currentUser.uid);
    
//     if (!activeProfileId) {
//       setLoading(false);
//       return;
//     }

//     try {
//       const profileRef = doc(db, 'users', currentUser.uid, 'profiles', activeProfileId);
//       const profileSnap = await getDoc(profileRef);

//       if (profileSnap.exists()) {
//         const profileData = profileSnap.data();
//         const favList = profileData.favorites || [];
        
//         setFavorites(favList);
        
//         // עדכון ה-Cache המקומי
//         if (cacheKey) {
//           localStorage.setItem(cacheKey, JSON.stringify(favList));
//         }
//       }
//     } catch (err) {
//       console.error("Error fetching favorites:", err);
//     } finally {
//       setLoading(false);
//     }
//   }, []);

//   useEffect(() => {
//     const unsubscribe = onAuthStateChanged(auth, (user) => {
//       if (user) {
//         // טעינה ראשונית מהירה מה-Cache לפני הפנייה ל-DB
//         const cacheKey = getCacheKey(user.uid);
//         if (cacheKey) {
//           const savedFavs = localStorage.getItem(cacheKey);
//           if (savedFavs) {
//             setFavorites(JSON.parse(savedFavs));
//             setLoading(false); // מבטל לואדר אם יש מידע ב-Cache
//           }
//         }
//         fetchMyList(user);
//       } else {
//         setLoading(false);
//       }
//     });

//     return () => unsubscribe();
//   }, [auth, fetchMyList]);

//   if (loading && favorites.length === 0) {
//     return (
//       <div className="loading-state">
//         <div className="loading-spinner"></div>
//       </div>
//     );
//   }

//   return (
//     <div className="my-list-page">
//       <h1>{t('favorites')}</h1>

      
//       {favorites.length === 0 ? (
//         <div className="empty-container">
//           <p className="empty-message">{t('my_list_empty')}</p>
//         </div>
//       ) : (
//         <div className="favorites-grid">
//           {favorites.map((item, index) => (
//             <div key={item.id || index} className="favorite-item">
//               <div className="image-wrapper">
//                 <img src={item.thumbnail} alt={item.title} />
//               </div>
//               <p>{item.title}</p>
//             </div>
//           ))}
//         </div>
//       )}
//     </div>
//   );
// }

// export default MyList;
import React, { useEffect, useState, useCallback } from 'react';
import { getFirestore, doc, getDoc, initializeFirestore } from 'firebase/firestore';
import { getAuth, onAuthStateChanged } from 'firebase/auth';
import { getApp } from 'firebase/app';
import ReactPlayer from 'react-player';
import '../CSS/MyList.css';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';

const getSafeDb = () => {
  try {
    const app = getApp();
    return initializeFirestore(app, { experimentalForceLongPolling: true });
  } catch (e) {
    return getFirestore();
  }
};

const db = getSafeDb();

function MyList() {
  const auth = getAuth();
  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(true);
  const { t, i18n } = useTranslation();

  const [isOpen, setIsOpen] = useState(false);
  const [selectedVideo, setSelectedVideo] = useState(null);
  const [isReadyToPlay, setIsReadyToPlay] = useState(false); // סטייט ייעודי לווידאו מוכן

  // גורם לעמוד לקפוץ לחלק העליון ביותר בכל כניסה מחדש
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const getCacheKey = (uid) => {
    const activeProfileId = localStorage.getItem('activeProfileId');
    return activeProfileId ? `favorites_cache_${uid}_${activeProfileId}` : null;
  };

  const fetchMyList = useCallback(async (currentUser) => {
    const activeProfileId = localStorage.getItem('activeProfileId');
    const cacheKey = getCacheKey(currentUser.uid);
    
    if (!activeProfileId) {
      setLoading(false);
      return;
    }

    try {
      const profileRef = doc(db, 'users', currentUser.uid, 'profiles', activeProfileId);
      const profileSnap = await getDoc(profileRef);

      if (profileSnap.exists()) {
        const profileData = profileSnap.data();
        const favList = profileData.favorites || [];
        
        setFavorites(favList);
        
        if (cacheKey) {
          localStorage.setItem(cacheKey, JSON.stringify(favList));
        }
      }
    } catch (err) {
      console.error("Error fetching favorites:", err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
        const cacheKey = getCacheKey(user.uid);
        if (cacheKey) {
          const savedFavs = localStorage.getItem(cacheKey);
          if (savedFavs) {
            setFavorites(JSON.parse(savedFavs));
            setLoading(false);
          }
        }
        fetchMyList(user);
      } else {
        setLoading(false);
      }
    });

    return () => unsubscribe();
  }, [auth, fetchMyList]);

  const openPlayer = (videoUrl) => {
    if (!videoUrl) {
      alert("לא נמצא קישור לסרטון זה");
      return;
    }
    setIsReadyToPlay(false); // מאפסים מוכנות לפתיחה החדשה
    setSelectedVideo(videoUrl);
    setIsOpen(true);
  };

  const closePlayer = useCallback(() => {
    setIsReadyToPlay(false);
    setIsOpen(false);
    setSelectedVideo(null);
  }, []);

  if (loading && favorites.length === 0) {
    return (
      <div className="loading-state">
        <div className="loading-spinner"></div>
      </div>
    );
  }

  return (
    <div className="my-list-page">
      <h1>{t('favorites')}</h1>

      {favorites.length === 0 ? (
        <div className="empty-container">
          <p className="empty-message">{t('my_list_empty')}</p>
        </div>
      ) : (
        <div className="favorites-grid">
          {favorites.map((item, index) => (
            <div key={item.id || index} className="favorite-item">
              
              <div className="image-wrapper" onClick={() => openPlayer(item.videoUrl)}>
                <img src={item.thumbnail} alt={item.title} />
                <div className="play-overlay-icon">▶</div>
              </div>
              
              <p className="favorite-title">{item.title}</p>

            </div>
          ))}
        </div>
      )}

      {isOpen && selectedVideo && (
        <div className="video-overlay" onClick={closePlayer}>
          <div className="video-modal" onClick={(e) => e.stopPropagation()}>

            <button className="close-modal" onClick={closePlayer}>
              ✕
            </button>

            <div style={{ position: 'relative', width: '100%', aspectRatio: '16/9' }}>
              <ReactPlayer
                url={selectedVideo}
                controls
                playing={isReadyToPlay} // יתחיל לנגן אך ורק כשהדפדפן מאשר מוכנות מלאה
                onReady={() => setIsReadyToPlay(true)} // אירוע מובנה המונע התנגשויות תזמון של הדפדפן
                width="100%"
                height="100%"
                config={{
                  file: {
                    forceHLS: true,
                    hlsOptions: {
                      enableWorker: false
                    }
                  }
                }}
              />
            </div>

          </div>
        </div>
      )}
    </div>
  );
}

export default MyList;