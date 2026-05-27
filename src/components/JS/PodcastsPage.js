import React, { useEffect, useState, useMemo, useCallback } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  collection,
  getDocs,
  query,
  where,
  orderBy,
  doc,
  getDoc,
  updateDoc,
  arrayUnion,
  arrayRemove,
  increment,
  setDoc
} from 'firebase/firestore';
import { getAuth, onAuthStateChanged } from 'firebase/auth';

import { db } from '../../firebase';
import '../CSS/PodcastsPage.css';
import { useTranslation } from 'react-i18next';
import VideoPlayer from './VideoPlayer';

const PodcastPage = () => {
  const { id } = useParams();
  const { t, i18n } = useTranslation();
  const currentLang = i18n.language;
  const auth = getAuth();

  const [episodes, setEpisodes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isOpen, setIsOpen] = useState(false);
  const [selectedVideo, setSelectedVideo] = useState(null);
  const [currentUser, setCurrentUser] = useState(null);

  const [likedEpisodes, setLikedEpisodes] = useState({});
  const [favoriteEpisodes, setFavoriteEpisodes] = useState({});
  const [isLiking, setIsLiking] = useState({}); 
  const [activeDescEpisode, setActiveDescEpisode] = useState(null); 

  // מדינות עבור מערכת הדירוג של הפודקאסט הנוכחי - ברירת מחדל ריקה
  const [podcastRating, setPodcastRating] = useState({ sum: 0, count: 0, ratedUsers: [] });
  const [hoverRating, setHoverRating] = useState(0);

  const decodedId = useMemo(() => {
    try {
      return decodeURIComponent(id || '');
    } catch (e) {
      return id || '';
    }
  }, [id]);

  const cacheKey = `podcast_cache_${decodedId}_${currentLang}`;
  const ratingCacheKey = `podcast_rating_cache_${decodedId}`;

  // 1. מעקב אחר מצב המשתמש וטעינת מועדפים
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      setCurrentUser(user);
      if (user) {
        const activeProfileId = localStorage.getItem('activeProfileId');
        if (activeProfileId) {
          try {
            const profileRef = doc(db, 'users', user.uid, 'profiles', activeProfileId);
            const profileSnap = await getDoc(profileRef);
            if (profileSnap.exists()) {
              const favList = profileSnap.data().favorites || [];
              const favMap = {};
              favList.forEach(item => {
                if (item.id) favMap[item.id] = true;
              });
              setFavoriteEpisodes(favMap);
            }
          } catch (error) {
            console.error("Error fetching initial user data:", error);
          }
        }
      }
    });
    return () => unsubscribe();
  }, [auth]);

  // 2. עדכון הלייקים המקומיים בכל פעם שרשימת הפרקים משתנה או המשתמש משתנה
  useEffect(() => {
    if (currentUser && episodes.length > 0) {
      const activeProfileId = localStorage.getItem('activeProfileId');
      if (activeProfileId) {
        const profileIdentifier = `${currentUser.uid}_${activeProfileId}`;
        const initialLikesMap = {};
        episodes.forEach(ep => {
          if (ep.likes && ep.likes.includes(profileIdentifier)) {
            initialLikesMap[ep.id] = true;
          }
        });
        setLikedEpisodes(initialLikesMap);
      }
    }
  }, [currentUser, episodes]);

  // 3. שליפת פרקי הפודקאסט מ-Firestore + שליפת הדירוג האמיתי
  useEffect(() => {
    let isMounted = true;

    const fetchPodcastData = async () => {
      // א. טעינה ראשונית מהירה מהקאש (מונע ריצודים)
      const savedCache = localStorage.getItem(cacheKey);
      const savedRatingCache = localStorage.getItem(ratingCacheKey);

      if (savedCache) {
        setEpisodes(JSON.parse(savedCache));
        setLoading(false);
      } else {
        setLoading(true);
      }

      if (savedRatingCache) {
        setPodcastRating(JSON.parse(savedRatingCache));
      }

      try {
        // ב. משיכת פרקים מעודכנים מהרשת
        const q = query(
          collection(db, 'videos'),
          where('subCategoryHe', '==', decodedId),
          orderBy('createdAt', 'desc')
        );
        const querySnapshot = await getDocs(q);
        const fetchedEpisodes = querySnapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        }));

        // ג. משיכת הדירוג המעודכן מהרשת
        const podcastDocRef = doc(db, 'podcasts', decodedId);
        const podcastDocSnap = await getDoc(podcastDocRef);
        
        let ratingObj = { sum: 0, count: 0, ratedUsers: [] };
        if (podcastDocSnap.exists()) {
          const rData = podcastDocSnap.data();
          ratingObj = {
            sum: rData.ratingSum || 0,
            count: rData.ratingCount || 0,
            ratedUsers: rData.ratedUsers || []
          };
        }

        if (isMounted) {
          setEpisodes(fetchedEpisodes);
          setPodcastRating(ratingObj);
          
          // עדכון ה-Cache לצורך הביקור הבא
          localStorage.setItem(cacheKey, JSON.stringify(fetchedEpisodes));
          localStorage.setItem(ratingCacheKey, JSON.stringify(ratingObj));
        }
      } catch (error) {
        console.error('Firestore Fetch Error:', error);
      } finally {
        if (isMounted) setLoading(false);
      }
    };

    fetchPodcastData();

    return () => {
      isMounted = false;
    };
  }, [decodedId, cacheKey, ratingCacheKey]);

  // 4. עיבוד הנתונים והתאמת השדות לשפה הנוכחית
  const podcastData = useMemo(() => {
    if (episodes.length === 0) return null;
    const isEn = currentLang === 'en';

    const getEpisodeNumber = (ep) => {
      const title = isEn ? (ep.titleEn || '') : (ep.titleHe || '') ;
      const match = title.match(/(\d+)\s*$/) || title.match(/(?:פרק|Episode)\s*(\d+)/i);
      return match ? parseInt(match[1], 10) : 0;
    };

    const sortedEpisodes = [...episodes].sort((a, b) => {
      const aNum = getEpisodeNumber(a);
      const bNum = getEpisodeNumber(b);
      if (aNum !== bNum) return bNum - aNum; 
      return (b.createdAt?.seconds || 0) - (a.createdAt?.seconds || 0);
    });

    return {
      title: (isEn ? sortedEpisodes[0].subCategoryEn : sortedEpisodes[0].subCategoryHe) || '',
      description: isEn ? (sortedEpisodes[0].descriptionEn || '') : (sortedEpisodes[0].descriptionHe || ''),
      img: sortedEpisodes[0].thumbnailUrl || '',
      episodes: sortedEpisodes.map((ep) => ({
        id: ep.id,
        title: (isEn ? ep.titleEn : ep.titleHe) || '',
        descriptionHe: ep.descriptionHe || '',
        videoUrl: ep.videoUrl || '',
        thumbnail: ep.thumbnailUrl || '' // תוקן: שולף כעת בצורה נכונה את השדה thumbnailUrl מתוך ה-DB
      }))
    };
  }, [episodes, currentLang]);

  // חישוב ממוצע הדירוג
  const averageRating = useMemo(() => {
    if (podcastRating.count === 0) return 0;
    return Math.round((podcastRating.sum / podcastRating.count) * 10) / 10;
  }, [podcastRating]);

  // פונקציית דירוג
  const handleRatePodcast = async (starsValue) => {
    if (!currentUser) {
      alert("יש להתחבר כדי לדרג את הפודקאסט");
      return;
    }

    const activeProfileId = localStorage.getItem('activeProfileId');
    const profileIdentifier = `${currentUser.uid}_${activeProfileId || 'default'}`;

    if (podcastRating.ratedUsers.includes(profileIdentifier)) {
      alert("כבר דירגת פודקאסט זה בעבר");
      return;
    }

    // עדכון אופטימי מהיר ב-UI ובקאש
    const updatedRating = {
      sum: podcastRating.sum + starsValue,
      count: podcastRating.count + 1,
      ratedUsers: [...podcastRating.ratedUsers, profileIdentifier]
    };
    setPodcastRating(updatedRating);
    localStorage.setItem(ratingCacheKey, JSON.stringify(updatedRating));

    try {
      const podcastDocRef = doc(db, 'podcasts', decodedId);
      await setDoc(podcastDocRef, {
        ratingSum: increment(starsValue),
        ratingCount: increment(1),
        ratedUsers: arrayUnion(profileIdentifier)
      }, { merge: true });
    } catch (error) {
      console.error("Error saving rating:", error);
      setPodcastRating(podcastRating);
    }
  };

  // פונקציית לייקים
  const toggleLike = async (episodeId) => {
    if (!currentUser) {
      alert("יש להתחבר כדי לסמן לייק");
      return;
    }
    const activeProfileId = localStorage.getItem('activeProfileId');
    if (!activeProfileId) return;

    if (isLiking[episodeId]) return;
    setIsLiking(prev => ({ ...prev, [episodeId]: true }));

    const profileIdentifier = `${currentUser.uid}_${activeProfileId}`;
    const videoRef = doc(db, 'videos', episodeId);
    const isCurrentlyLiked = likedEpisodes[episodeId];

    setLikedEpisodes(prev => ({ ...prev, [episodeId]: !isCurrentlyLiked }));

    try {
      if (isCurrentlyLiked) {
        await updateDoc(videoRef, { likes: arrayRemove(profileIdentifier) });
      } else {
        await updateDoc(videoRef, { likes: arrayUnion(profileIdentifier) });
      }

      setEpisodes(prevEpisodes => {
        const updated = prevEpisodes.map(ep => {
          if (ep.id === episodeId) {
            const currentLikes = ep.likes || [];
            return {
              ...ep,
              likes: isCurrentlyLiked 
                ? currentLikes.filter(id => id !== profileIdentifier)
                : [...currentLikes, profileIdentifier]
            };
          }
          return ep;
        });
        localStorage.setItem(cacheKey, JSON.stringify(updated));
        return updated;
      });
    } catch (error) {
      console.error("Error updating like:", error);
      setLikedEpisodes(prev => ({ ...prev, [episodeId]: isCurrentlyLiked }));
    } finally {
      setIsLiking(prev => ({ ...prev, [episodeId]: false }));
    }
  };

  // פונקציית מועדפים
  const toggleFavorite = async (episode) => {
    if (!currentUser) {
      alert("יש להתחבר כדי להוסיף למועדפים");
      return;
    }
    const activeProfileId = localStorage.getItem('activeProfileId');
    if (!activeProfileId) return;

    const profileRef = doc(db, 'users', currentUser.uid, 'profiles', activeProfileId);
    const isCurrentlyFavorite = favoriteEpisodes[episode.id];

    const favoriteItem = {
      id: episode.id || '',
      title: episode.title || '',
      thumbnail: episode.thumbnail || '',
      videoUrl: episode.videoUrl || ''
    };

    setFavoriteEpisodes(prev => ({ ...prev, [episode.id]: !isCurrentlyFavorite }));

    try {
      if (isCurrentlyFavorite) {
        await updateDoc(profileRef, { favorites: arrayRemove(favoriteItem) });
      } else {
        await updateDoc(profileRef, { favorites: arrayUnion(favoriteItem) });
      }

      const myListCacheKey = `favorites_cache_${currentUser.uid}_${activeProfileId}`;
      const savedCache = localStorage.getItem(myListCacheKey);
      let currentFavs = savedCache ? JSON.parse(savedCache) : [];

      if (isCurrentlyFavorite) {
        currentFavs = currentFavs.filter(item => item.id !== episode.id);
      } else {
        currentFavs.push(favoriteItem);
      }
      localStorage.setItem(myListCacheKey, JSON.stringify(currentFavs));
    } catch (error) {
      console.error("Error updating favorites:", error);
      setFavoriteEpisodes(prev => ({ ...prev, [episode.id]: isCurrentlyFavorite }));
    }
  };

  // פונקציות פתיחה וסגירה של חלוניות התיאור והנגן
  const openDescModal = (e, ep) => {
    e.stopPropagation(); 
    setActiveDescEpisode(ep);
  };

  const closeDescModal = () => {
    setActiveDescEpisode(null);
  };

  const closePlayer = useCallback(() => setIsOpen(false), []);
  
  const openPlayer = (videoUrl) => {
    if (!videoUrl) return;
    setSelectedVideo(videoUrl);
    setIsOpen(true);
  };

  if (loading && episodes.length === 0) {
    return (
      <div className="loading-state-podcast-page">
        <div className="loading-spinner-podcast-page"></div>
      </div>
    );
  }

  if (!podcastData) {
    return (
      <div className="error-state">
        <h2>{t('podcast_not_found')}</h2>
        <Link to="/">{t('back_to_home')}</Link>
      </div>
    );
  }

  return (
    <div className="podcast-page-wrapper">
      <div className="top-container">
        <Link to="/" className="back-link-text">{t('back_to_home')}</Link>
        <div className="main-image-container">
          <img src={podcastData.img} alt={podcastData.title} className="podcast-main-img" />
        </div>
      </div>

      <div className="description-section">
        <h1 className="podcast-title">{podcastData.title}</h1>

        {/* בלוק הדירוג */}
        <div className="podcast-rating-wrapper">
          <span className="rating-text-summary">
            {averageRating > 0 ? averageRating : 0} ({podcastRating.count} {t('דירוגים')})
          </span>
          
          <div className="stars-container">
            {[5, 4, 3, 2, 1].map((star) => {
              const isFilled = hoverRating ? star <= hoverRating : star <= Math.round(averageRating);
              return (
                <span
                  key={star}
                  className={`star-item ${isFilled ? 'filled' : ''}`}
                  onMouseEnter={() => setHoverRating(star)}
                  onMouseLeave={() => setHoverRating(0)}
                  onClick={() => handleRatePodcast(star)}
                  title={`דרג ${star} כוכבים`}
                >
                  ★
                </span>
              );
            })}
          </div>
        </div>

        {podcastData.description && <p className="podcast-desc">{podcastData.description}</p>}
      </div>

      <div className="episodes-list">
        {podcastData.episodes.map((ep) => (
          <div key={ep.id} className="episode-row" onClick={(e) => openDescModal(e, ep)}>
            <button className="play-button" onClick={(e) => { e.stopPropagation(); openPlayer(ep.videoUrl); }}>▶</button>

            <div className="episode-info">
              <h4 className="episode-title">{ep.title}</h4>
              <span className="info-badge">{t('לחץ לפרטים')}</span>
            </div>

            <div className="episode-actions-vertical" onClick={(e) => e.stopPropagation()}>
              <button className={`action-btn like-btn ${likedEpisodes[ep.id] ? 'active' : ''}`} onClick={() => toggleLike(ep.id)} disabled={isLiking[ep.id]}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill={likedEpisodes[ep.id] ? "#3b82f6" : "none"} stroke={likedEpisodes[ep.id] ? "#3b82f6" : "currentColor"} strokeWidth="2">
                  <path d="M14 9V5a3 3 0 0 0-3-3l-4 9v11h11.28a2 2 0 0 0 2-1.7l1.38-9a2 2 0 0 0-2-2.3zM7 22H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h3"></path>
                </svg>
              </button>

              <button className={`action-btn favorite-btn ${favoriteEpisodes[ep.id] ? 'active' : ''}`} onClick={() => toggleFavorite(ep)}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill={favoriteEpisodes[ep.id] ? "#ef4444" : "none"} stroke={favoriteEpisodes[ep.id] ? "#ef4444" : "currentColor"} strokeWidth="2">
                  <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
                </svg>
              </button>
            </div>

            <div className="thumb-container">
              <img 
                src={ep.thumbnail || podcastData.img} 
                alt="" 
                className="episode-thumb-rect" 
                onError={(e) => { e.target.onerror = null; e.target.src = podcastData.img; }}
              />
            </div>
          </div>
        ))}
      </div>

      {isOpen && (
        <div className="video-overlay" onClick={closePlayer}>
          <div className="video-modal" onClick={(e) => e.stopPropagation()}>
            <button className="close-modal" onClick={closePlayer}>✕</button>
            <div style={{ position: 'relative', width: '100%', aspectRatio: '16/9' }}><VideoPlayer url={selectedVideo} /></div>
          </div>
        </div>
      )}

      {activeDescEpisode && (
        <div className="desc-overlay" onClick={closeDescModal}>
          <div className="desc-modal" onClick={(e) => e.stopPropagation()}>
            <button className="close-desc-modal" onClick={closeDescModal}>✕</button>
            <h3 className="desc-modal-title">{activeDescEpisode.title}</h3>
            <div className="desc-modal-divider"></div>
            <p className="desc-modal-text">{activeDescEpisode.descriptionHe || t('אין תיאור זמין עבור פרק זה.')}</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default PodcastPage;