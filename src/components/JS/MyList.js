




import React, { useEffect, useState, useCallback } from 'react';
import { getFirestore, doc, getDoc, initializeFirestore } from 'firebase/firestore';
import { getAuth, onAuthStateChanged } from 'firebase/auth';
import { getApp } from 'firebase/app';
import '../CSS/MyList.css';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import VideoPlayer from './VideoPlayer';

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

        // favorites נשמר כרשימת IDs (מחרוזות). כדי לתמוך גם בפרופילים ישנים
        // שנשמרו כאובייקטים מלאים, מחלצים את ה-id בכל מקרה.
        const favIds = (profileData.favorites || [])
          .map(item => (typeof item === 'string' ? item : item?.id))
          .filter(Boolean);

        // שליפת פרטי הסרטון המלאים מ-collection 'videos' לפי כל ID
        const videoDocs = await Promise.all(
          favIds.map(id => getDoc(doc(db, 'videos', id)))
        );
        const favList = videoDocs
          .filter(d => d.exists())
          .map(d => ({ id: d.id, ...d.data() }));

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

  const openPlayer = (item) => {
    console.log("Attempting to play URL:", item?.videoUrl);
    if (!item?.videoUrl) {
      alert("לא נמצא קישור לסרטון זה");
      return;
    }
    setIsReadyToPlay(false); // מאפסים מוכנות לפתיחה החדשה
    setSelectedVideo(item);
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
              
              <div className="image-wrapper" onClick={() => openPlayer(item)}>
                <img src={item.thumbnailUrl || item.thumbnail} alt={item.titleHe || item.title} />
                <div className="play-overlay-icon">▶</div>
              </div>
              
              <p className="favorite-title">{item.titleHe || item.title}</p>

            </div>
          ))}
        </div>
      )}

      {isOpen && selectedVideo && (
  <div className="video-overlay" onClick={closePlayer}>
    <div className="video-modal" onClick={(e) => e.stopPropagation()}>
      <VideoPlayer
        url={selectedVideo?.videoUrl}
        title=""
        videoId={selectedVideo?.id || ""}
        user={auth.currentUser}
        profileId={localStorage.getItem('activeProfileId')}
        onClose={closePlayer}
      />
    </div>
  </div>
)}
    </div>
  );
}

export default MyList;