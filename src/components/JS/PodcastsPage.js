

// // import React, { useEffect, useState, useMemo, useCallback } from 'react';
// // import { useParams, Link } from 'react-router-dom';
// // import {
// //   collection, getDocs, query, where, orderBy, doc, getDoc, updateDoc,
// //   arrayUnion, arrayRemove, increment, setDoc
// // } from 'firebase/firestore';
// // import { getAuth, onAuthStateChanged } from 'firebase/auth';

// // import { db } from '../../firebase';
// // import '../CSS/PodcastsPage.css';
// // import { useTranslation } from 'react-i18next';
// // import VideoPlayer from './VideoPlayer';
// // import { useAuth } from "../JS/AuthProvider";



// // const PodcastPage = () => {
// //   const { id } = useParams();
// //   const { t, i18n } = useTranslation();
// //   const currentLang = i18n.language;
// //   const auth = getAuth();
// //   const { user } = useAuth();
// //   const currentProfileId = localStorage.getItem('activeProfileId');

// //   const [episodes, setEpisodes] = useState([]);
// //   const [loading, setLoading] = useState(true);
// //   const [isOpen, setIsOpen] = useState(false);
// //   const [selectedVideo, setSelectedVideo] = useState(null);
// //   const [currentUser, setCurrentUser] = useState(null);
// //   const [likedEpisodes, setLikedEpisodes] = useState({});
// //   const [favoriteEpisodes, setFavoriteEpisodes] = useState({});
// //   const [isLiking, setIsLiking] = useState({});
// //   const [podcastRating, setPodcastRating] = useState({ sum: 0, count: 0, ratedUsers: [] });
// //   const [hoverRating, setHoverRating] = useState(0);
// //   const [selectedVideoId, setSelectedVideoId] = useState(null);
// //   const [activeDescEpisode, setActiveDescEpisode] = useState(null);
// //   const [podcastMetadata, setPodcastMetadata] = useState(null); // הוסף זאת

// //   const decodedId = useMemo(() => { try { return decodeURIComponent(id || ''); } catch (e) { return id || ''; } }, [id]);
// //   const cacheKey = `podcast_cache_${decodedId}_${currentLang}`;
// //   const ratingCacheKey = `podcast_rating_cache_${decodedId}`;

// //   useEffect(() => {
// //     const savedCache = localStorage.getItem(cacheKey);
// //     const savedRatingCache = localStorage.getItem(ratingCacheKey);
// //     if (savedCache) { setEpisodes(JSON.parse(savedCache)); setLoading(false); }
// //     if (savedRatingCache) setPodcastRating(JSON.parse(savedRatingCache));
// //     const fetchPodcastData = async () => {
// //   try {
// //     // 1. שליפת הקטגוריה
// //     const categoryDoc = await getDoc(doc(db, 'subcategories', decodedId));
// //     if (!categoryDoc.exists()) {
// //       console.error("Category not found!");
// //       setLoading(false);
// //       return;
// //     }
// //     const categoryData = categoryDoc.data();
// //     const categoryName = categoryData.nameHe;
// //     setPodcastMetadata(categoryData);

// //     // 2. ניסיון שליפת דירוג (בלי שזה יפיל את כל הפונקציה אם המסמך לא קיים)
// //     let ratingObj = { sum: 0, count: 0, ratedUsers: [] };
// //     try {
// //       const podcastDocSnap = await getDoc(doc(db, 'podcasts', decodedId));
// //       if (podcastDocSnap.exists()) {
// //         const rData = podcastDocSnap.data();
// //         ratingObj = { sum: rData.ratingSum || 0, count: rData.ratingCount || 0, ratedUsers: rData.ratedUsers || [] };
// //       }
// //     } catch (e) {
// //       console.warn("Could not fetch rating, continuing anyway...", e);
// //     }

// //     // 3. שליפת סרטונים (זה החלק שעובד לך)
// //     const q = query(
// //       collection(db, 'videos'), 
// //       where('subCategoryHe', '==', categoryName), 
// //       orderBy('createdAt', 'desc')
// //     );
// //     const querySnapshot = await getDocs(q);
// //     const fetchedEpisodes = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));

// //     // 4. עדכון ה-State וה-Cache
// //     setEpisodes(fetchedEpisodes);
// //     setPodcastRating(ratingObj); // כאן אנחנו מעדכנים את הדירוג אם נמצא
    
// //     // שמירה ל-Cache אם צריך
// //     localStorage.setItem(cacheKey, JSON.stringify(fetchedEpisodes));
// //     localStorage.setItem(ratingCacheKey, JSON.stringify(ratingObj));

// //     setLoading(false);
// //   } catch (error) { 
// //     console.error("Critical error:", error); 
// //     setLoading(false); 
// //   }
// // };


// //     fetchPodcastData();
// //   }, [decodedId, cacheKey, ratingCacheKey]);

// //   useEffect(() => {
// //     const unsubscribe = onAuthStateChanged(auth, async (user) => {
// //       setCurrentUser(user);
// //       if (user && currentProfileId) {
// //         const profileSnap = await getDoc(doc(db, 'users', user.uid, 'profiles', currentProfileId));
// //         if (profileSnap.exists()) {
// //           const favList = profileSnap.data().favorites || [];
// //           const favMap = {}; favList.forEach(item => { if (item.id) favMap[item.id] = true; });
// //           setFavoriteEpisodes(favMap);
// //         }
// //       }
// //     });
// //     return () => unsubscribe();
// //   }, [auth, currentProfileId]);
// //   const podcastData = useMemo(() => {
// //   if (episodes.length === 0) return null;
// //   const isEn = currentLang === 'en';
// //   const sorted = [...episodes].sort((a, b) => (b.createdAt?.seconds || 0) - (a.createdAt?.seconds || 0));
  
// //   const bannerImage = podcastMetadata?.detailsImageUrl || podcastMetadata?.thumbnailUrl
// //   ;

// //   return {
// //     title: (isEn ? sorted[0].subCategoryEn : sorted[0].subCategoryHe) || '',
// //     description: isEn ? (sorted[0].descriptionEn || '') : (sorted[0].descriptionHe || ''),
// //     mainImage: bannerImage, // כאן מוגדרת התמונה שתופיע למעלה
// //     episodes: sorted.map((ep) => ({ ...ep, title: (isEn ? ep.titleEn : ep.titleHe) || '', thumbnail: ep.thumbnailUrl || '' }))
// //   };
// // }, [episodes, currentLang, podcastMetadata]); // הוספנו את podcastMetadata לרשימת התלויות


// //   const averageRating = useMemo(() => podcastRating.count === 0 ? 0 : Math.round((podcastRating.sum / podcastRating.count) * 10) / 10, [podcastRating]);

// //   const handleRatePodcast = async (starsValue) => {
// //     if (!currentUser) return;
// //     const profileIdentifier = `${currentUser.uid}_${currentProfileId || 'default'}`;
// //     if (podcastRating.ratedUsers.includes(profileIdentifier)) return;
// //     setPodcastRating(prev => ({ ...prev, sum: prev.sum + starsValue, count: prev.count + 1, ratedUsers: [...prev.ratedUsers, profileIdentifier] }));
// //     await setDoc(doc(db, 'podcasts', decodedId), { ratingSum: increment(starsValue), ratingCount: increment(1), ratedUsers: arrayUnion(profileIdentifier) }, { merge: true });
// //   };

// //   const toggleLike = async (episodeId) => {
// //     if (!currentUser || isLiking[episodeId]) return;
// //     setIsLiking(prev => ({ ...prev, [episodeId]: true }));
// //     const profileIdentifier = `${currentUser.uid}_${currentProfileId}`;
// //     const isCurrentlyLiked = likedEpisodes[episodeId];
// //     setLikedEpisodes(prev => ({ ...prev, [episodeId]: !isCurrentlyLiked }));
// //     await updateDoc(doc(db, 'videos', episodeId), { likes: isCurrentlyLiked ? arrayRemove(profileIdentifier) : arrayUnion(profileIdentifier) });
// //     setIsLiking(prev => ({ ...prev, [episodeId]: false }));
// //   };

// //   const toggleFavorite = async (episode) => {
// //     if (!currentUser) return;
// //     setFavoriteEpisodes(prev => ({ ...prev, [episode.id]: !prev[episode.id] }));
// //     await updateDoc(doc(db, 'users', currentUser.uid, 'profiles', currentProfileId), { favorites: favoriteEpisodes[episode.id] ? arrayRemove(episode) : arrayUnion(episode) });
// //   };

// //   if (loading && episodes.length === 0) return <div className="loading-state-podcast-page"><div className="loading-spinner-podcast-page"></div></div>;
// //   if (!podcastData) return <div className="error-state"><h2>{t('podcast_not_found')}</h2><Link to="/">{t('back_to_home')}</Link></div>;

// //   return (
// //     <div className="podcast-page-wrapper">
// //       <div className="top-container">
// //        <img 
// //     src={podcastData.mainImage} 
// //     alt={podcastData.title} 
// //     className="podcast-main-img" 
    
// //   />
// //       </div>
// //       <div className="description-section">
// //         <h1 className="podcast-title">{podcastData.title}</h1>
     
// //         <div className="podcast-rating-wrapper">
// //   <span className="rating-text-summary">
// //     {averageRating} ({podcastRating.count} דירוגים)
// //   </span>

// //   <div
// //     className="stars-container"
// //     onMouseLeave={() => setHoverRating(0)}
// //   >
// //     {[1, 2, 3, 4, 5].map((star) => (
// //       <span
// //         key={star}
// //         className={`star-item ${

          
// //           star <= (hoverRating || Math.round(averageRating))
// //             ? 'filled'
// //             : ''
// //         }`}
// //         onMouseEnter={() => setHoverRating(star)}
// //         onClick={() => handleRatePodcast(star)}
// //       >
// //         ★
// //       </span>
// //     ))}
// //   </div>
// // </div>
// //         <p className="podcast-desc">{podcastData.description}</p>
// //       </div>
// //       <div className="episodes-list">
// //         {podcastData.episodes.map((ep) => (
// //           <div key={ep.id} className="episode-row" onClick={() => setActiveDescEpisode(ep)}>
// //             <button className="play-button" onClick={(e) => { e.stopPropagation(); setSelectedVideo(ep.videoUrl); setSelectedVideoId(ep.id); setIsOpen(true); }}>▶</button>
// //             <div className="episode-info">
// //               <h4 className="episode-title">{ep.title}</h4>
// //               <span className="info-badge">{t('לחץ לפרטים')}</span>
// //             </div>
// //             <div className="episode-actions-vertical" onClick={(e) => e.stopPropagation()}>
// //               <button className={`action-btn like-btn ${likedEpisodes[ep.id] ? 'active' : ''}`} onClick={() => toggleLike(ep.id)}><svg width="18" height="18" viewBox="0 0 24 24" fill={likedEpisodes[ep.id] ? "#3b82f6" : "none"} stroke={likedEpisodes[ep.id] ? "#3b82f6" : "currentColor"} strokeWidth="2"><path d="M14 9V5a3 3 0 0 0-3-3l-4 9v11h11.28a2 2 0 0 0 2-1.7l1.38-9a2 2 0 0 0-2-2.3zM7 22H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h3"></path></svg></button>
// // <button
// //   className={`action-btn favorite-btn ${favoriteEpisodes[ep.id] ? 'active' : ''}`}
// //   onClick={() => toggleFavorite(ep)}
// // >
// //   <span className="custom-tooltip">
// //   {favoriteEpisodes[ep.id]
// //     ? 'הסר מהמועדפים'
// //     : 'הוסף למועדפים'}
// // </span>

// //   <svg
// //     width="18"
// //     height="18"
// //     viewBox="0 0 24 24"
// //     fill={favoriteEpisodes[ep.id] ? "#ef4444" : "none"}
// //     stroke={favoriteEpisodes[ep.id] ? "#ef4444" : "currentColor"}
// //     strokeWidth="2"
// //   >
// //     <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
// //   </svg>
// // </button>              
// // <div className="views-display">
// //   <svg
// //     width="18"
// //     height="18"
// //     viewBox="0 0 24 24"
// //     fill="none"
// //     stroke="currentColor"
// //     strokeWidth="2"
// //     strokeLinecap="round"
// //     strokeLinejoin="round"
// //   >
// //     <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8S1 12 1 12z" />
// //     <circle cx="12" cy="12" r="3" />
// //   </svg>

// //   <span>{ep.views || 0}</span>
// // </div>
// //             </div>
// // <div className="thumb-container">
// //   <img 
// //     src={ep.thumbnail || podcastData.mainImage} 
// //     alt="" 
// //     className="episode-thumb-rect" 
// //     onError={(e) => { e.target.src = podcastData.mainImage; }} 
// //   />
// // </div>
// //           </div>
// //         ))}
// //       </div>
// //       {isOpen && (
// //         <div className="video-overlay" onClick={() => setIsOpen(false)}>
// //           <div className="video-modal" onClick={(e) => e.stopPropagation()}>
// //             <button className="close-modal" onClick={() => setIsOpen(false)}>✕</button>
// //             <VideoPlayer url={selectedVideo} videoId={selectedVideoId} user={user} profileId={currentProfileId} />
// //           </div>
// //         </div>
// //       )}
// //       {activeDescEpisode && <div className="desc-overlay" onClick={() => setActiveDescEpisode(null)}><div className="desc-modal" onClick={(e) => e.stopPropagation()}><button className="close-desc-modal" onClick={() => setActiveDescEpisode(null)}>✕</button><h3 className="desc-modal-title">{activeDescEpisode.title}</h3><p className="desc-modal-text">{activeDescEpisode.descriptionHe || t('אין תיאור זמין עבור פרק זה.')}</p></div></div>}
// //     </div>
// //   );
// // };

// // export default PodcastPage;






// import React, { useEffect, useState, useMemo, useCallback } from 'react';
// import { useParams, Link } from 'react-router-dom';
// import {
//   collection, getDocs, query, where, orderBy, doc, getDoc, updateDoc,
//   arrayUnion, arrayRemove, increment, setDoc
// } from 'firebase/firestore';
// import { getAuth, onAuthStateChanged } from 'firebase/auth';

// import { db } from '../../firebase';
// import '../CSS/PodcastsPage.css';
// import { useTranslation } from 'react-i18next';
// import VideoPlayer from './VideoPlayer';
// import { useAuth } from "../JS/AuthProvider";



// const PodcastPage = () => {
//   const { id } = useParams();
//   const { t, i18n } = useTranslation();
//   const currentLang = i18n.language;
//   const auth = getAuth();
//   const { user } = useAuth();
//   const currentProfileId = localStorage.getItem('activeProfileId');

//   const [episodes, setEpisodes] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [isOpen, setIsOpen] = useState(false);
//   const [selectedVideo, setSelectedVideo] = useState(null);
//   const [currentUser, setCurrentUser] = useState(null);
//   const [likedEpisodes, setLikedEpisodes] = useState({});
//   const [favoriteEpisodes, setFavoriteEpisodes] = useState({});
//   const [isLiking, setIsLiking] = useState({});
//   const [podcastRating, setPodcastRating] = useState({ sum: 0, count: 0, ratedUsers: [] });
//   const [hoverRating, setHoverRating] = useState(0);
//   const [selectedVideoId, setSelectedVideoId] = useState(null);
//   const [activeDescEpisode, setActiveDescEpisode] = useState(null);
//   const [podcastMetadata, setPodcastMetadata] = useState(null); // הוסף זאת

//   const decodedId = useMemo(() => { try { return decodeURIComponent(id || ''); } catch (e) { return id || ''; } }, [id]);
//   const cacheKey = `podcast_cache_${decodedId}_${currentLang}`;
//   const ratingCacheKey = `podcast_rating_cache_${decodedId}`;

//   useEffect(() => {
//     const savedCache = localStorage.getItem(cacheKey);
//     const savedRatingCache = localStorage.getItem(ratingCacheKey);
//     if (savedCache) { setEpisodes(JSON.parse(savedCache)); setLoading(false); }
//     if (savedRatingCache) setPodcastRating(JSON.parse(savedRatingCache));

//     const fetchPodcastData = async () => {
//       try {
//         // 1. שליפת הקטגוריה
//         const categoryDoc = await getDoc(doc(db, 'subcategories', decodedId));
//         if (!categoryDoc.exists()) {
//           console.error("Category not found!");
//           setLoading(false);
//           return;
//         }
//         const categoryData = categoryDoc.data();
//         const categoryName = categoryData.nameHe;
//         setPodcastMetadata(categoryData);

//         // 2. ניסיון שליפת דירוג (בלי שזה יפיל את כל הפונקציה אם המסמך לא קיים)
//         // חשוב: אם השליפה נכשלת (למשל בעיית הרשאות), אנחנו לא דורסים
//         // את הדירוג שכבר קיים ב-state / ב-cache המקומי.
//         let ratingObj = null;
//         let ratingFetchFailed = false;
//         try {
//           const podcastDocSnap = await getDoc(doc(db, 'podcasts', decodedId));
//           if (podcastDocSnap.exists()) {
//             const rData = podcastDocSnap.data();
//             ratingObj = {
//               sum: rData.ratingSum || 0,
//               count: rData.ratingCount || 0,
//               ratedUsers: rData.ratedUsers || []
//             };
//           } else {
//             // המסמך פשוט לא קיים עדיין (אף אחד לא דירג) - זה מצב תקין
//             ratingObj = { sum: 0, count: 0, ratedUsers: [] };
//           }
//         } catch (e) {
//           ratingFetchFailed = true;
//           // מדפיס קוד שגיאה מפורש - אם זה "permission-denied" כנראה יש בעיה
//           // בכללי ה-Firestore Security Rules עבור קריאה (read) מ-collection 'podcasts'
//           console.error("Could not fetch rating:", e.code, e.message);
//         }

//         // 3. שליפת סרטונים (זה החלק שעובד לך)
//         const q = query(
//           collection(db, 'videos'),
//           where('subCategoryHe', '==', categoryName),
//           orderBy('createdAt', 'desc')
//         );
//         const querySnapshot = await getDocs(q);
//         const fetchedEpisodes = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));

//         // 4. עדכון ה-State וה-Cache
//         setEpisodes(fetchedEpisodes);
//         localStorage.setItem(cacheKey, JSON.stringify(fetchedEpisodes));

//         // מעדכנים את הדירוג רק אם השליפה הצליחה.
//         // אם נכשלה - משאירים את מה שכבר נטען מה-cache המקומי (savedRatingCache)
//         // או את ה-state הקיים, כדי שלא "ינוקה" דירוג קיים בטעות.
//         if (!ratingFetchFailed && ratingObj) {
//           setPodcastRating(ratingObj);
//           localStorage.setItem(ratingCacheKey, JSON.stringify(ratingObj));
//         }

//         setLoading(false);
//       } catch (error) {
//         console.error("Critical error:", error);
//         setLoading(false);
//       }
//     };

//     fetchPodcastData();
//   }, [decodedId, cacheKey, ratingCacheKey]);

//   useEffect(() => {
//     const unsubscribe = onAuthStateChanged(auth, async (user) => {
//       setCurrentUser(user);
//       if (user && currentProfileId) {
//         const profileSnap = await getDoc(doc(db, 'users', user.uid, 'profiles', currentProfileId));
//         if (profileSnap.exists()) {
//           const favList = profileSnap.data().favorites || [];
//           const favMap = {}; favList.forEach(item => { if (item.id) favMap[item.id] = true; });
//           setFavoriteEpisodes(favMap);
//         }
//       }
//     });
//     return () => unsubscribe();
//   }, [auth, currentProfileId]);

//   const podcastData = useMemo(() => {
//     if (episodes.length === 0) return null;
//     const isEn = currentLang === 'en';
//     const sorted = [...episodes].sort((a, b) => (b.createdAt?.seconds || 0) - (a.createdAt?.seconds || 0));

//     const bannerImage = podcastMetadata?.detailsImageUrl || podcastMetadata?.thumbnailUrl;

//     return {
//       title: (isEn ? sorted[0].subCategoryEn : sorted[0].subCategoryHe) || '',
//       description: isEn ? (sorted[0].descriptionEn || '') : (sorted[0].descriptionHe || ''),
//       mainImage: bannerImage, // כאן מוגדרת התמונה שתופיע למעלה
//       episodes: sorted.map((ep) => ({ ...ep, title: (isEn ? ep.titleEn : ep.titleHe) || '', thumbnail: ep.thumbnailUrl || '' }))
//     };
//   }, [episodes, currentLang, podcastMetadata]); // הוספנו את podcastMetadata לרשימת התלויות


//   const averageRating = useMemo(() => podcastRating.count === 0 ? 0 : Math.round((podcastRating.sum / podcastRating.count) * 10) / 10, [podcastRating]);

//   const handleRatePodcast = async (starsValue) => {
//     if (!currentUser) return;
//     const profileIdentifier = `${currentUser.uid}_${currentProfileId || 'default'}`;
//     if (podcastRating.ratedUsers.includes(profileIdentifier)) return;

//     // עדכון אופטימי של ה-state וה-cache המקומי
//     const updatedRating = {
//       sum: podcastRating.sum + starsValue,
//       count: podcastRating.count + 1,
//       ratedUsers: [...podcastRating.ratedUsers, profileIdentifier]
//     };
//     setPodcastRating(updatedRating);
//     localStorage.setItem(ratingCacheKey, JSON.stringify(updatedRating));

//     try {
//       await setDoc(
//         doc(db, 'podcasts', decodedId),
//         {
//           ratingSum: increment(starsValue),
//           ratingCount: increment(1),
//           ratedUsers: arrayUnion(profileIdentifier)
//         },
//         { merge: true }
//       );
//     } catch (e) {
//       // אם השמירה נכשלה (למשל permission-denied בכתיבה), נדפיס שגיאה ברורה
//       // ונחזיר את ה-state הקודם כדי לא להציג דירוג שלא נשמר בפועל
//       console.error("Failed to save rating:", e.code, e.message);
//       setPodcastRating(podcastRating);
//       localStorage.setItem(ratingCacheKey, JSON.stringify(podcastRating));
//     }
//   };
//   const formatViews = (num) => {
//   const n = num || 0;
//   if (n >= 1_000_000) {
//     return (n / 1_000_000).toFixed(1).replace(/\.0$/, '') + 'M';
//   }
//   if (n >= 1_000) {
//     return (n / 1_000).toFixed(1).replace(/\.0$/, '') + 'K';
//   }
//   return n.toString();
// };

//   const toggleLike = async (episodeId) => {
//     if (!currentUser || isLiking[episodeId]) return;
//     setIsLiking(prev => ({ ...prev, [episodeId]: true }));
//     const profileIdentifier = `${currentUser.uid}_${currentProfileId}`;
//     const isCurrentlyLiked = likedEpisodes[episodeId];
//     setLikedEpisodes(prev => ({ ...prev, [episodeId]: !isCurrentlyLiked }));
//     await updateDoc(doc(db, 'videos', episodeId), { likes: isCurrentlyLiked ? arrayRemove(profileIdentifier) : arrayUnion(profileIdentifier) });
//     setIsLiking(prev => ({ ...prev, [episodeId]: false }));
//   };

//   const toggleFavorite = async (episode) => {
//     if (!currentUser) return;
//     setFavoriteEpisodes(prev => ({ ...prev, [episode.id]: !prev[episode.id] }));
//     await updateDoc(doc(db, 'users', currentUser.uid, 'profiles', currentProfileId), { favorites: favoriteEpisodes[episode.id] ? arrayRemove(episode) : arrayUnion(episode) });
//   };

//   if (loading && episodes.length === 0) return <div className="loading-state-podcast-page"><div className="loading-spinner-podcast-page"></div></div>;
//   if (!podcastData) return <div className="error-state"><h2>{t('podcast_not_found')}</h2><Link to="/">{t('back_to_home')}</Link></div>;

//   return (
//     <div className="podcast-page-wrapper">
//       <div className="top-container">
//        <img 
//     src={podcastData.mainImage} 
//     alt={podcastData.title} 
//     className="podcast-main-img" 
    
//   />
//       </div>
//       <div className="description-section">
//         <h1 className="podcast-title">{podcastData.title}</h1>
     
//         <div className="podcast-rating-wrapper">
//   <span className="rating-text-summary">
//     {averageRating} ({podcastRating.count} דירוגים)
//   </span>

//   <div
//     className="stars-container"
//     onMouseLeave={() => setHoverRating(0)}
//   >
//     {[1, 2, 3, 4, 5].map((star) => (
//       <span
//         key={star}
//         className={`star-item ${

          
//           star <= (hoverRating || Math.round(averageRating))
//             ? 'filled'
//             : ''
//         }`}
//         onMouseEnter={() => setHoverRating(star)}
//         onClick={() => handleRatePodcast(star)}
//       >
//         ★
//       </span>
//     ))}
//   </div>
// </div>
//         <p className="podcast-desc">{podcastData.description}</p>
//       </div>
//       <div className="episodes-list">
//         {podcastData.episodes.map((ep) => (
//           <div key={ep.id} className="episode-row" onClick={() => setActiveDescEpisode(ep)}>
//             <button className="play-button" onClick={(e) => { e.stopPropagation(); setSelectedVideo(ep.videoUrl); setSelectedVideoId(ep.id); setIsOpen(true); }}>▶</button>
//             <div className="episode-info">
//               <h4 className="episode-title">{ep.title}</h4>
//               <span className="info-badge">{t('Click_for_details')}</span>
//             </div>
//             <div className="episode-actions-vertical" onClick={(e) => e.stopPropagation()}>
//               <button className={`action-btn like-btn ${likedEpisodes[ep.id] ? 'active' : ''}`} onClick={() => toggleLike(ep.id)}><svg width="18" height="18" viewBox="0 0 24 24" fill={likedEpisodes[ep.id] ? "#3b82f6" : "none"} stroke={likedEpisodes[ep.id] ? "#3b82f6" : "currentColor"} strokeWidth="2"><path d="M14 9V5a3 3 0 0 0-3-3l-4 9v11h11.28a2 2 0 0 0 2-1.7l1.38-9a2 2 0 0 0-2-2.3zM7 22H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h3"></path></svg></button>
// <button
//   className={`action-btn favorite-btn ${favoriteEpisodes[ep.id] ? 'active' : ''}`}
//   onClick={() => toggleFavorite(ep)}
// >
//   <span className="custom-tooltip">
//   {favoriteEpisodes[ep.id]
//     ? 'הסר מהמועדפים'
//     : 'הוסף למועדפים'}
// </span>

//   <svg
//     width="18"
//     height="18"
//     viewBox="0 0 24 24"
//     fill={favoriteEpisodes[ep.id] ? "#ef4444" : "none"}
//     stroke={favoriteEpisodes[ep.id] ? "#ef4444" : "currentColor"}
//     strokeWidth="2"
//   >
//     <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
//   </svg>
// </button>              
// <div className="views-display">
//   <svg
//     width="18"
//     height="18"
//     viewBox="0 0 24 24"
//     fill="none"
//     stroke="currentColor"
//     strokeWidth="2"
//     strokeLinecap="round"
//     strokeLinejoin="round"
//   >
//     <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8S1 12 1 12z" />
//     <circle cx="12" cy="12" r="3" />
//   </svg>

//   <span>{formatViews(ep.views)}</span>
// </div>
//             </div>
// <div className="thumb-container">
//   <img 
//     src={ep.thumbnail || podcastData.mainImage} 
//     alt="" 
//     className="episode-thumb-rect" 
//     onError={(e) => { e.target.src = podcastData.mainImage; }} 
//   />
// </div>
//           </div>
//         ))}
//       </div>
//       {isOpen && (
//         <div className="video-overlay" onClick={() => setIsOpen(false)}>
//           <div className="video-modal" onClick={(e) => e.stopPropagation()}>
//             <button className="close-modal" onClick={() => setIsOpen(false)}>✕</button>
//             <VideoPlayer url={selectedVideo} videoId={selectedVideoId} user={user} profileId={currentProfileId} />
//           </div>
//         </div>
//       )}
//       {activeDescEpisode && <div className="desc-overlay" onClick={() => setActiveDescEpisode(null)}><div className="desc-modal" onClick={(e) => e.stopPropagation()}><button className="close-desc-modal" onClick={() => setActiveDescEpisode(null)}>✕</button><h3 className="desc-modal-title">{activeDescEpisode.title}</h3><p className="desc-modal-text">{activeDescEpisode.descriptionHe || t('אין תיאור זמין עבור פרק זה.')}</p></div></div>}
//     </div>
//   );
// };

// export default PodcastPage;













import React, { useEffect, useState, useMemo, useCallback } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  collection, getDocs, query, where, orderBy, doc, getDoc, updateDoc,
  arrayUnion, arrayRemove, increment, setDoc
} from 'firebase/firestore';
import { getAuth, onAuthStateChanged } from 'firebase/auth';

import { db } from '../../firebase';
import '../CSS/PodcastsPage.css';
import { useTranslation } from 'react-i18next';
import VideoPlayer from './VideoPlayer';
import { useAuth } from "../JS/AuthProvider";



const PodcastPage = () => {
  const { id } = useParams();
  const { t, i18n } = useTranslation();
  const currentLang = i18n.language;
  const auth = getAuth();
  const { user } = useAuth();
  const currentProfileId = localStorage.getItem('activeProfileId');

  const [episodes, setEpisodes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isOpen, setIsOpen] = useState(false);
  const [selectedVideo, setSelectedVideo] = useState(null);
  const [currentUser, setCurrentUser] = useState(null);
  const [likedEpisodes, setLikedEpisodes] = useState({});
  const [favoriteEpisodes, setFavoriteEpisodes] = useState({});
  const [isLiking, setIsLiking] = useState({});
  const [podcastRating, setPodcastRating] = useState({ sum: 0, count: 0, ratedUsers: [] });
  const [hoverRating, setHoverRating] = useState(0);
  const [selectedVideoId, setSelectedVideoId] = useState(null);
  const [activeDescEpisode, setActiveDescEpisode] = useState(null);

  const decodedId = useMemo(() => { try { return decodeURIComponent(id || ''); } catch (e) { return id || ''; } }, [id]);
  const cacheKey = `podcast_cache_${decodedId}_${currentLang}`;
  const ratingCacheKey = `podcast_rating_cache_${decodedId}`;
  const metadataCacheKey = `podcast_metadata_cache_${decodedId}`; // חדש: מפתח קאש לנתוני התמונה הראשית

  // חדש: podcastMetadata עכשיו נטען מה-localStorage מיד עם עליית הקומפוננטה,
  // כך שהתמונה הראשית לא צריכה לחכות לתשובה מ-Firestore בביקור חוזר
  const [podcastMetadata, setPodcastMetadata] = useState(() => {
    const saved = localStorage.getItem(metadataCacheKey);
    return saved ? JSON.parse(saved) : null;
  });

  // תמיד לפתוח את העמוד מלמעלה
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [decodedId]);

  useEffect(() => {
    const savedCache = localStorage.getItem(cacheKey);
    const savedRatingCache = localStorage.getItem(ratingCacheKey);
    if (savedCache) { setEpisodes(JSON.parse(savedCache)); setLoading(false); }
    if (savedRatingCache) setPodcastRating(JSON.parse(savedRatingCache));

    const fetchPodcastData = async () => {
      try {
        // 1. שליפת הקטגוריה - חייבת לרוץ ראשונה כי שני הדברים הבאים תלויים בה (categoryName)
        const categoryDoc = await getDoc(doc(db, 'subcategories', decodedId));
        if (!categoryDoc.exists()) {
          console.error("Category not found!");
          setLoading(false);
          return;
        }
        const categoryData = categoryDoc.data();
        const categoryName = categoryData.nameHe;
        setPodcastMetadata(categoryData);
        localStorage.setItem(metadataCacheKey, JSON.stringify(categoryData)); // חדש: שמירה לקאש

        // 2. שליפת דירוג + שליפת סרטונים - במקביל, לא ברצף
        const [ratingResult, videosResult] = await Promise.allSettled([
          getDoc(doc(db, 'podcasts', decodedId)),
          getDocs(query(
            collection(db, 'videos'),
            where('subCategoryHe', '==', categoryName),
            orderBy('createdAt', 'desc')
          ))
        ]);

        // עיבוד תוצאת הדירוג
        let ratingObj = null;
        let ratingFetchFailed = false;
        if (ratingResult.status === 'fulfilled') {
          const podcastDocSnap = ratingResult.value;
          if (podcastDocSnap.exists()) {
            const rData = podcastDocSnap.data();
            ratingObj = {
              sum: rData.ratingSum || 0,
              count: rData.ratingCount || 0,
              ratedUsers: rData.ratedUsers || []
            };
          } else {
            ratingObj = { sum: 0, count: 0, ratedUsers: [] };
          }
        } else {
          ratingFetchFailed = true;
          console.error("Could not fetch rating:", ratingResult.reason?.code, ratingResult.reason?.message);
        }

        // עיבוד תוצאת הסרטונים
        let fetchedEpisodes = [];
        if (videosResult.status === 'fulfilled') {
          fetchedEpisodes = videosResult.value.docs.map(d => ({ id: d.id, ...d.data() }));
        } else {
          console.error("Could not fetch episodes:", videosResult.reason?.code, videosResult.reason?.message);
        }

        // 3. עדכון ה-State וה-Cache
        setEpisodes(fetchedEpisodes);
        localStorage.setItem(cacheKey, JSON.stringify(fetchedEpisodes));

        if (!ratingFetchFailed && ratingObj) {
          setPodcastRating(ratingObj);
          localStorage.setItem(ratingCacheKey, JSON.stringify(ratingObj));
        }

        setLoading(false);
      } catch (error) {
        console.error("Critical error:", error);
        setLoading(false);
      }
    };

    fetchPodcastData();
  }, [decodedId, cacheKey, ratingCacheKey, metadataCacheKey]);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      setCurrentUser(user);
      if (user && currentProfileId) {
        const profileSnap = await getDoc(doc(db, 'users', user.uid, 'profiles', currentProfileId));
        if (profileSnap.exists()) {
          const favList = profileSnap.data().favorites || [];
          const favMap = {}; favList.forEach(item => { if (item.id) favMap[item.id] = true; });
          setFavoriteEpisodes(favMap);
        }
      }
    });
    return () => unsubscribe();
  }, [auth, currentProfileId]);

  const podcastData = useMemo(() => {
    if (episodes.length === 0) return null;
    const isEn = currentLang === 'en';
    const sorted = [...episodes].sort((a, b) => (b.createdAt?.seconds || 0) - (a.createdAt?.seconds || 0));

    const bannerImage = podcastMetadata?.detailsImageUrl || podcastMetadata?.thumbnailUrl;
    return {
  title: (isEn ? sorted[0].subCategoryEn : sorted[0].subCategoryHe) || '',
  description: podcastMetadata?.description || '',
  mainImage: bannerImage,
  episodes: sorted.map((ep) => ({ ...ep, title: (isEn ? ep.titleEn : ep.titleHe) || '', thumbnail: ep.thumbnailUrl || '' }))
};

    // return {
    //   title: (isEn ? sorted[0].subCategoryEn : sorted[0].subCategoryHe) || '',
    //   description: isEn ? (sorted[0].descriptionEn || '') : (sorted[0].descriptionHe || ''),
    //   mainImage: bannerImage,
    //   episodes: sorted.map((ep) => ({ ...ep, title: (isEn ? ep.titleEn : ep.titleHe) || '', thumbnail: ep.thumbnailUrl || '' }))
    // };
  }, [episodes, currentLang, podcastMetadata]);


  const averageRating = useMemo(() => podcastRating.count === 0 ? 0 : Math.round((podcastRating.sum / podcastRating.count) * 10) / 10, [podcastRating]);

  const handleRatePodcast = async (starsValue) => {
    if (!currentUser) return;
    const profileIdentifier = `${currentUser.uid}_${currentProfileId || 'default'}`;
    if (podcastRating.ratedUsers.includes(profileIdentifier)) return;

    const updatedRating = {
      sum: podcastRating.sum + starsValue,
      count: podcastRating.count + 1,
      ratedUsers: [...podcastRating.ratedUsers, profileIdentifier]
    };
    setPodcastRating(updatedRating);
    localStorage.setItem(ratingCacheKey, JSON.stringify(updatedRating));

    try {
      await setDoc(
        doc(db, 'podcasts', decodedId),
        {
          ratingSum: increment(starsValue),
          ratingCount: increment(1),
          ratedUsers: arrayUnion(profileIdentifier)
        },
        { merge: true }
      );
    } catch (e) {
      console.error("Failed to save rating:", e.code, e.message);
      setPodcastRating(podcastRating);
      localStorage.setItem(ratingCacheKey, JSON.stringify(podcastRating));
    }
  };
  const formatViews = (num) => {
  const n = num || 0;
  if (n >= 1_000_000) {
    return (n / 1_000_000).toFixed(1).replace(/\.0$/, '') + 'M';
  }
  if (n >= 1_000) {
    return (n / 1_000).toFixed(1).replace(/\.0$/, '') + 'K';
  }
  return n.toString();
};

  const toggleLike = async (episodeId) => {
    if (!currentUser || isLiking[episodeId]) return;
    setIsLiking(prev => ({ ...prev, [episodeId]: true }));
    const profileIdentifier = `${currentUser.uid}_${currentProfileId}`;
    const isCurrentlyLiked = likedEpisodes[episodeId];
    setLikedEpisodes(prev => ({ ...prev, [episodeId]: !isCurrentlyLiked }));
    await updateDoc(doc(db, 'videos', episodeId), { likes: isCurrentlyLiked ? arrayRemove(profileIdentifier) : arrayUnion(profileIdentifier) });
    setIsLiking(prev => ({ ...prev, [episodeId]: false }));
  };

  const toggleFavorite = async (episode) => {
    if (!currentUser) return;
    setFavoriteEpisodes(prev => ({ ...prev, [episode.id]: !prev[episode.id] }));
    await updateDoc(doc(db, 'users', currentUser.uid, 'profiles', currentProfileId), { favorites: favoriteEpisodes[episode.id] ? arrayRemove(episode) : arrayUnion(episode) });
  };

  if (loading && episodes.length === 0) return <div className="loading-state-podcast-page"><div className="loading-spinner-podcast-page"></div></div>;
  if (!podcastData) return <div className="error-state"><h2>{t('podcast_not_found')}</h2><Link to="/">{t('back_to_home')}</Link></div>;

  return (
    <div className="podcast-page-wrapper">
      <div className="top-container">
  {podcastData.mainImage ? (
    <img 
      src={podcastData.mainImage} 
      alt={podcastData.title} 
      className="podcast-main-img" 
      fetchpriority="high"
      loading="eager"
      decoding="async"
    />
  ) : (
    <div className="podcast-main-img-skeleton" />
  )}
</div>
      <div className="description-section">
        <h1 className="podcast-title">{podcastData.title}</h1>
     
        <div className="podcast-rating-wrapper">
  <span className="rating-text-summary">
    {averageRating} ({podcastRating.count} דירוגים)
  </span>

  <div
    className="stars-container"
    onMouseLeave={() => setHoverRating(0)}
  >
    {[1, 2, 3, 4, 5].map((star) => (
      <span
        key={star}
        className={`star-item ${

          
          star <= (hoverRating || Math.round(averageRating))
            ? 'filled'
            : ''
        }`}
        onMouseEnter={() => setHoverRating(star)}
        onClick={() => handleRatePodcast(star)}
      >
        ★
      </span>
    ))}
  </div>
</div>
        <p className="podcast-desc">{podcastData.description}</p>
      </div>
      <div className="episodes-list">
        {podcastData.episodes.map((ep, index) => (
          <div key={ep.id} className="episode-row" onClick={() => setActiveDescEpisode(ep)}>
            <button className="play-button" onClick={(e) => { e.stopPropagation(); setSelectedVideo(ep.videoUrl); setSelectedVideoId(ep.id); setIsOpen(true); }}>▶</button>
            <div className="episode-info">
              <h4 className="episode-title">{ep.title}</h4>
              <span className="info-badge">{t('Click_for_details')}</span>
            </div>
            <div className="episode-actions-vertical" onClick={(e) => e.stopPropagation()}>
              <button className={`action-btn like-btn ${likedEpisodes[ep.id] ? 'active' : ''}`} onClick={() => toggleLike(ep.id)}><svg width="18" height="18" viewBox="0 0 24 24" fill={likedEpisodes[ep.id] ? "#3b82f6" : "none"} stroke={likedEpisodes[ep.id] ? "#3b82f6" : "currentColor"} strokeWidth="2"><path d="M14 9V5a3 3 0 0 0-3-3l-4 9v11h11.28a2 2 0 0 0 2-1.7l1.38-9a2 2 0 0 0-2-2.3zM7 22H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h3"></path></svg></button>
<button
  className={`action-btn favorite-btn ${favoriteEpisodes[ep.id] ? 'active' : ''}`}
  onClick={() => toggleFavorite(ep)}
>
  <span className="custom-tooltip">
  {favoriteEpisodes[ep.id]
    ? 'הסר מהמועדפים'
    : 'הוסף למועדפים'}
</span>

  <svg
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill={favoriteEpisodes[ep.id] ? "#ef4444" : "none"}
    stroke={favoriteEpisodes[ep.id] ? "#ef4444" : "currentColor"}
    strokeWidth="2"
  >
    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
  </svg>
</button>              
<div className="views-display">
  <svg
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8S1 12 1 12z" />
    <circle cx="12" cy="12" r="3" />
  </svg>

  <span>{formatViews(ep.views)}</span>
</div>
            </div>
<div className="thumb-container">
  <img 
    src={ep.thumbnail || podcastData.mainImage} 
    alt="" 
    className="episode-thumb-rect" 
    loading={index < 4 ? "eager" : "lazy"}
    decoding="async"
    onError={(e) => { e.target.src = podcastData.mainImage; }} 
  />
</div>
          </div>
        ))}
      </div>
      {isOpen && (
        <div className="video-overlay" onClick={() => setIsOpen(false)}>
          <div className="video-modal" onClick={(e) => e.stopPropagation()}>
            <button className="close-modal" onClick={() => setIsOpen(false)}>✕</button>
            <VideoPlayer url={selectedVideo} videoId={selectedVideoId} user={user} profileId={currentProfileId} />
          </div>
        </div>
      )}
      {activeDescEpisode && <div className="desc-overlay" onClick={() => setActiveDescEpisode(null)}><div className="desc-modal" onClick={(e) => e.stopPropagation()}><button className="close-desc-modal" onClick={() => setActiveDescEpisode(null)}>✕</button><h3 className="desc-modal-title">{activeDescEpisode.title}</h3><p className="desc-modal-text">{activeDescEpisode.descriptionHe || t('אין תיאור זמין עבור פרק זה.')}</p></div></div>}
    </div>
  );
};

export default PodcastPage;