// // import React, { useState, useEffect, useRef, useMemo, useCallback } from 'react';
// // import Slider from "../JS/Slider";
// // import { PodcastCard, VideoCard, SpecialHorizontalCard } from "./CardComponents"; 
// // import AllContentModal from "../JS/AllContentModal";
// // import VideoPlayer from './VideoPlayer'; 
// // import "../CSS/home.css";
// // import { getFirestore, collection, getDocs, query, orderBy } from 'firebase/firestore';
// // import { getApp } from 'firebase/app';
// // import { Link } from 'react-router-dom';
// // import { useTranslation } from 'react-i18next';

// // function Home() {
// //   const [rawVideos, setRawVideos] = useState(() => {
// //     const saved = localStorage.getItem('homepage_raw_videos_cache');
// //     return saved ? JSON.parse(saved) : [];
// //   });
  
// //   const db = getFirestore(getApp());
// //   const { t, i18n } = useTranslation();
// //   const currentLang = i18n.language; 
  
// //   const [modalOpen, setModalOpen] = useState(false);
// //   const [modalTitle, setModalTitle] = useState('');
// //   const modalDataRef = useRef([]);

// //   // מדינות עבור חלונית הנגן הישיר בסליידר הראשון
// //   const [isVideoOpen, setIsVideoOpen] = useState(false);
// //   const [selectedVideo, setSelectedVideo] = useState(null);

// //   // שליפה מהירה מה-Firebase ברקע
// //   useEffect(() => {
// //     const fetchBackgroundData = async () => {
// //       try {
// //         const vidsRef = collection(db, 'videos');
// //         const q = query(vidsRef, orderBy('createdAt', 'desc'));
// //         const querySnapshot = await getDocs(q);
        
// //         const videosList = [];
// //         querySnapshot.forEach((doc) => {
// //           videosList.push({ id: doc.id, ...doc.data() });
// //         });

// //         setRawVideos(videosList);
// //         localStorage.setItem('homepage_raw_videos_cache', JSON.stringify(videosList));
// //       } catch (error) {
// //         console.error("Error fetching background data:", error);
// //       }
// //     };

// //     fetchBackgroundData();
// //   }, [db]);

// //   // עיבוד המידע
// //   const { dynamicPodcasts, dynamicDoku, specialContent } = useMemo(() => {
// //     const uniqueEpisodesMap = {}; // סינון עבור סליידר 1: פרק אחרון מכל פודקאסט
// //     const dokuList = [];
// //     const specialMap = {}; // קיבוץ עבור סליידר 3: הפודקאסטים שלנו
    
// //     const fallbackCountMap = {};
// //     rawVideos.forEach(v => {
// //       if (v.subCategoryHe) {
// //         fallbackCountMap[v.subCategoryHe] = (fallbackCountMap[v.subCategoryHe] || 0) + 1;
// //       }
// //     });

// //     rawVideos.forEach((data) => {
// //       const categoryHe = data.subCategoryHe;
// //       const mainCategory = data.mainCategoryHe;

// //       if (!categoryHe) return;

// //       // סליידר 2: דוקו
// //       if (mainCategory === 'דוקו' || data.isDoku) {
// //         dokuList.push({
// //           id: data.id,
// //           videoTitleHe: data.titleHe || '',
// //           videoTitleEn: data.titleEn || '',
// //           img: data.thumbnailUrl,
// //           duration: data.duration || '',
// //           link: `/watch/${data.id}`
// //         });
// //       } else {
        
// //         // חישוב מספר פרקים כללי
// //         let extractedNumber = null;
// //         if (data.titleHe) {
// //           const match = data.titleHe.match(/פרק\s+(\d+)/);
// //           if (match && match[1]) {
// //             extractedNumber = parseInt(match[1], 10);
// //           }
// //         }
// //         const finalCount = data.episodesCount || data.episodeNumber || extractedNumber || fallbackCountMap[categoryHe] || 1;

// //         // סליידר 1: פרקים חדשים - סינון כך שיוצג רק הפרק האחרון ביותר של כל פודקאסט
// //         // מכיוון שהנתונים מגיעים ממוינים לפי createdAt מה-DB, הפעם הראשונה שניתקל בסדרה היא הפרק הכי חדש
// //         if (!uniqueEpisodesMap[categoryHe]) {
// //           uniqueEpisodesMap[categoryHe] = {
// //             id: data.id,
// //             podcastNameHe: categoryHe, 
// //             hostNameHe: data.hostNameHe || '', 
// //             img: data.thumbnailUrl,
// //             videoUrl: data.videoUrl || '', // מאפשר פתיחה ישירה בנגן
// //             link: `/watch/${data.id}`,
// //             episodesCount: finalCount 
// //           };
// //         }

// //         // סליידר 3: הפודקאסטים שלנו - קיבוץ לפתיחת עמוד הפודקאסט הכללי כמו מקודם
// //         if (!specialMap[categoryHe]) {
// //           const category = currentLang === 'en' ? data.subCategoryEn || data.subCategoryHe : data.subCategoryHe;
// //           const host = currentLang === 'en' ? data.hostNameEn || data.hostNameHe : data.hostNameHe;
// //           const fullTitle = host ? `${category} | ${host}` : category;

// //           const dbLang = data.videoLanguage ? data.videoLanguage.trim().toLowerCase() : 'עברית';
// //           const isYiddish = dbLang === 'אידיש' || dbLang === 'yiddish' || dbLang === 'yi';

// //           specialMap[categoryHe] = {
// //             id: data.id,
// //             img: data.thumbnailUrl,
// //             link: `/podcast/${encodeURIComponent(categoryHe.trim())}`, // מוביל לעמוד הפרקים המלא
// //             fullTitle: fullTitle,
// //             languageLabel: isYiddish ? 'אידיש' : 'עברית',
// //             badgeClass: isYiddish ? 'lang-badge-yiddish' : 'lang-badge-hebrew'
// //           };
// //         }
// //       }
// //     });

// //     return {
// //       dynamicPodcasts: Object.values(uniqueEpisodesMap), // רק הפרק האחרון של כל סדרה
// //       dynamicDoku: dokuList,
// //       specialContent: Object.values(specialMap) // סדרות שלמות המובילות לעמוד פודקאסט
// //     };
// //   }, [rawVideos, currentLang]);

// //   const openModal = (title, data) => {
// //     modalDataRef.current = data;
// //     setModalTitle(title);
// //     setModalOpen(true);
// //   };

// //   // פונקציות שליטה בנגן הוידאו והגנה מפני בעבוע
// //   const closePlayer = useCallback((e) => {
// //     if (e) e.stopPropagation();
// //     setIsVideoOpen(false);
// //   }, []);

// //   const handlePodcastCardClick = (e, item) => {
// //     e.preventDefault();
// //     e.stopPropagation(); 
// //     if (item.videoUrl) {
// //       setSelectedVideo(item.videoUrl);
// //       setIsVideoOpen(true);
// //     }
// //   };

// //   return (
// //     <div className="home-wrapper">
// //       {/* HERO SECTION */}
// //       <div className="hero">
// //         <div className="video-background"></div>
// //         <div className="hero-overlay"></div>
// //         <div className="hero-content">
// //           <div className="hero-content-inner">
// //             <h1>{t('stock_market_title')}</h1>
// //             <p>{t('shmily_ungar_title')}</p>
// //             <div className="hero-buttons">
// //               <Link to={`/podcast/${encodeURIComponent('הבורסה')}`} className="hero-button-grow">
// //                {t('view_now')}
// //               </Link>
// //             </div>
// //           </div>
// //         </div>
// //       </div>

// //       <div className="main-content-area">
// //         {/* סליידר 1 - פרקים חדשים (מציג פרק אחרון מכל סדרה, פותח נגן ישיר בחלונית) */}
// //         {dynamicPodcasts.length > 0 && (
// //           <section className="slider-section">
// //             <div className="slider-header-wrapper" onClick={() => openModal("פודקאסטים", dynamicPodcasts)}>
// //               <h2 className="slider-title">{t('new_episodes')}</h2>
// //               <span className="show-all-link">{t('view_all')} &gt;</span>
// //             </div>
// //             <Slider
// //               data={dynamicPodcasts}
// //               perView={5}
// //               gap={12}
// //               renderItem={(item) => (
// //                 <div onClick={(e) => handlePodcastCardClick(e, item)} style={{ cursor: 'pointer' }}>
// //                   <PodcastCard item={item} />
// //                 </div>
// //               )}
// //             />
// //           </section>
// //         )}

// //         {/* סליידר 2 - דוקו חדש */}
// //         {dynamicDoku.length > 0 && (
// //           <section className="slider-section">
// //             <div className="slider-header-wrapper" onClick={() => openModal("דוקו חדש", dynamicDoku)}>
// //               <h2 className="slider-title">דוקו חדש</h2>
// //               <span className="show-all-link">הצג הכל &gt;</span>
// //             </div>
// //             <Slider 
// //               data={dynamicDoku} 
// //               perView={4} 
// //               gap={12} 
// //               renderItem={(item) => <VideoCard item={item} />}
// //             />
// //           </section>
// //         )}

// //         {/* סליידר 3 - הפודקאסטים שלנו (מפנה כרגיל לעמוד הפודקאסט המלא) */}
// //         {specialContent.length > 0 && (
// //           <section className="slider-section">
// //             <div className="slider-header-wrapper" onClick={() => openModal("תכנים נבחרים", specialContent)}>
// //               <h2 className="slider-title">{t('our_espides')}</h2>
// //               <span className="show-all-link">הצג הכל &gt;</span>
// //             </div>
// //             <Slider 
// //               data={specialContent} 
// //               perView={5} 
// //               gap={12} 
// //               renderItem={(item) => <SpecialHorizontalCard item={item} />}
// //             />
// //           </section>
// //         )}
// //       </div>

// //       <AllContentModal 
// //         isOpen={modalOpen} 
// //         onClose={() => setModalOpen(false)}
// //         title={modalTitle}
// //         data={modalDataRef.current}
// //       />

// //       {/* חלונית הנגן - נפתח אך ורק עבור לחיצות מסליידר 1 */}
// //       {isVideoOpen && (
// //         <div className="video-overlay" onClick={(e) => closePlayer(e)}>
// //           <div className="video-modal" onClick={(e) => e.stopPropagation()}>
// //             <button className="close-modal" onClick={(e) => closePlayer(e)}>✕</button>
// //             <div style={{ position: 'relative', width: '100%', aspectRatio: '16/9' }}>
// //               <VideoPlayer url={selectedVideo} />
// //             </div>
// //           </div>
// //         </div>
// //       )}
// //     </div>
// //   );
// // }

// // export default Home;
















// import React, { useState, useEffect, useRef, useMemo, useCallback } from 'react';
// import Slider from "../JS/Slider";
// import { PodcastCard, VideoCard, SpecialHorizontalCard } from "./CardComponents"; 
// import AllContentModal from "../JS/AllContentModal";
// import VideoPlayer from './VideoPlayer'; 
// import "../CSS/home.css";
// import { getFirestore, collection, getDocs, query, orderBy } from 'firebase/firestore';
// import { getApp } from 'firebase/app';
// import { Link, useNavigate } from 'react-router-dom';
// import { useTranslation } from 'react-i18next';

// function Home() {
//   const [rawVideos, setRawVideos] = useState(() => {
//     const saved = localStorage.getItem('homepage_raw_videos_cache');
//     return saved ? JSON.parse(saved) : [];
//   });
  
//   const db = getFirestore(getApp());
//   const { t, i18n } = useTranslation();
//   const currentLang = i18n.language; 
//   const navigate = useNavigate();
  
//   const [modalOpen, setModalOpen] = useState(false);
//   const [modalTitle, setModalTitle] = useState('');
//   const modalDataRef = useRef([]);

//   const [isVideoOpen, setIsVideoOpen] = useState(false);
//   const [selectedVideo, setSelectedVideo] = useState(null);

//   useEffect(() => {
//     const fetchBackgroundData = async () => {
//       try {
//         const vidsRef = collection(db, 'videos');
//         const q = query(vidsRef, orderBy('createdAt', 'desc'));
//         const querySnapshot = await getDocs(q);
        
//         const videosList = [];
//         querySnapshot.forEach((doc) => {
//           videosList.push({ id: doc.id, ...doc.data() });
//         });

//         setRawVideos(videosList);
//         localStorage.setItem('homepage_raw_videos_cache', JSON.stringify(videosList));
//       } catch (error) {
//         console.error("Error fetching background data:", error);
//       }
//     };

//     fetchBackgroundData();
//   }, [db]);

//   const { dynamicPodcasts, dynamicDoku, specialContent } = useMemo(() => {
//     const uniqueEpisodesMap = {}; 
//     const dokuList = [];
//     const specialMap = {}; 
    
//     const fallbackCountMap = {};
//     rawVideos.forEach(v => {
//       if (v.subCategoryHe) {
//         fallbackCountMap[v.subCategoryHe] = (fallbackCountMap[v.subCategoryHe] || 0) + 1;
//       }
//     });

//     rawVideos.forEach((data) => {
//       const categoryHe = data.subCategoryHe;
//       const mainCategory = data.mainCategoryHe;

//       if (!categoryHe) return;

//       if (mainCategory === 'דוקו' || data.isDoku) {
//         dokuList.push({
//           id: data.id,
//           videoTitleHe: data.titleHe || '',
//           videoTitleEn: data.titleEn || '',
//           img: data.thumbnailUrl,
//           duration: data.duration || '',
//           link: `/watch/${data.id}`
//         });
//       } else {
//         let extractedNumber = null;
//         if (data.titleHe) {
//           const match = data.titleHe.match(/פרק\s+(\d+)/);
//           if (match && match[1]) {
//             extractedNumber = parseInt(match[1], 10);
//           }
//         }
//         const finalCount = data.episodesCount || data.episodeNumber || extractedNumber || fallbackCountMap[categoryHe] || 1;

//         if (!uniqueEpisodesMap[categoryHe]) {
//           uniqueEpisodesMap[categoryHe] = {
//             id: data.id,
//             podcastNameHe: categoryHe, 
//             hostNameHe: data.hostNameHe || '', 
//             guestNameHe: data.guestNameHe || '',
//             img: data.thumbnailUrl,
//             videoUrl: data.videoUrl || '', 
//             link: `/watch/${data.id}`,
//             episodesCount: finalCount 
//           };
//         }

//         if (!specialMap[categoryHe]) {
//           const category = currentLang === 'en' ? data.subCategoryEn || data.subCategoryHe : data.subCategoryHe;
//           const host = currentLang === 'en' ? data.guestNameHe || data.guestNameHe : data.guestNameHe;
//           const fullTitle = host ? `${category} | ${host}` : category;

//           const dbLang = data.videoLanguage ? data.videoLanguage.trim().toLowerCase() : 'עברית';
//           const isYiddish = dbLang === 'אידיש' || dbLang === 'yiddish' || dbLang === 'yi';

//           specialMap[categoryHe] = {
//             id: data.id,
//             img: data.thumbnailUrl,
//             link: `/podcast/${encodeURIComponent(categoryHe.trim())}`, 
//             fullTitle: fullTitle,
//             languageLabel: isYiddish ? 'אידיש' : 'עברית',
//             badgeClass: isYiddish ? 'lang-badge-yiddish' : 'lang-badge-hebrew'
//           };
//         }
//       }
//     });

//     return {
//       dynamicPodcasts: Object.values(uniqueEpisodesMap), 
//       dynamicDoku: dokuList,
//       specialContent: Object.values(specialMap) 
//     };
//   }, [rawVideos, currentLang]);

//   const openModal = (title, data) => {
//     modalDataRef.current = data;
//     setModalTitle(title);
//     setModalOpen(true);
//   };

//   const closePlayer = useCallback((e) => {
//     if (e) e.stopPropagation();
//     setIsVideoOpen(false);
//   }, []);

//   const handlePodcastCardClick = (e, item) => {
//     e.preventDefault();
//     e.stopPropagation(); 
//     if (item.videoUrl) {
//       setSelectedVideo(item.videoUrl);
//       setIsVideoOpen(true);
//     }
//   };
  

//   return (
//     <div className="home-wrapper">
//       <div className="hero">
//         <video 
//     autoPlay 
//     muted 
//     loop 
//     playsInline 
//     style={{ position: 'absolute', width: '100%', height: '100%', objectFit: 'cover' }}
// >
//     {/* הוספת #t=30 לכתובת ה-URL */}
//     <source src="https://vz-a6794448-29d.b-cdn.net/f071201e-d1a9-466a-ad38-3cccbea1632e/playlist.m3u8#t=55" type="application/x-mpegURL" />
// </video>
//         <div className="hero-overlay"></div>
//         <div className="hero-content">
//           <div className="hero-content-inner">
//             <h1>{t('hachef_title')}</h1>
//             <p>{t('hachef_des')}</p>
//             <div className="hero-buttons">
//               <Link to={`/podcast/${encodeURIComponent('השף')}`} className="hero-button-grow">
//                {t('view_now')}
//               </Link>
//             </div>
//           </div>
//         </div>
//       </div>

//       <div className="main-content-area">
//         {dynamicPodcasts.length > 0 && (
//           <section className="slider-section">
//             <div className="slider-header-wrapper" onClick={() => openModal("פודקאסטים", dynamicPodcasts)}>
//               <h2 className="slider-title">{t('new_episodes')}</h2>
//               <span className="show-all-link">{t('view_all')} &gt;</span>
//             </div>
//             <Slider
//               data={dynamicPodcasts}
//               perView={5}
//               gap={12}
//               renderItem={(item) => (
//                 <div onClick={(e) => handlePodcastCardClick(e, item)} style={{ cursor: 'pointer' }}>
//                   <PodcastCard item={item} />
//                 </div>
//               )}
//             />
//           </section>
//         )}

//         {dynamicDoku.length > 0 && (
//           <section className="slider-section">
//             <div className="slider-header-wrapper" onClick={() => openModal("דוקו חדש", dynamicDoku)}>
//               <h2 className="slider-title">דוקו חדש</h2>
//               <span className="show-all-link">הצג הכל &gt;</span>
//             </div>
//             <Slider 
//               data={dynamicDoku} 
//               perView={4} 
//               gap={12} 
//               renderItem={(item) => <VideoCard item={item} />}
//             />
//           </section>
//         )}

//         {specialContent.length > 0 && (
//           <section className="slider-section">
//             <div className="slider-header-wrapper" onClick={() => openModal("תכנים נבחרים", specialContent)}>
//               <h2 className="slider-title">{t('our_espides')}</h2>
//               <span className="show-all-link">הצג הכל &gt;</span>
//             </div>
//             <Slider 
//               data={specialContent} 
//               perView={5} 
//               gap={12} 
//               renderItem={(item) => (
//                 <div onClick={() => navigate(item.link)} style={{ cursor: 'pointer' }}>
//                     <SpecialHorizontalCard item={item} />
//                 </div>
//               )}
//             />
//           </section>
//         )}
//         {/* {dynamicDoku.length > 0 && (
//           <section className="slider-section">
//             <div className="slider-header-wrapper" onClick={() => openModal("דוקו חדש", dynamicDoku)}>
//               <h2 className="slider-title">{t('coming_soon')}</h2>
//               <span className="show-all-link">הצג הכל &gt;</span>
//             </div>
//             <Slider 
//               data={dynamicDoku} 
//               perView={4} 
//               gap={12} 
//               renderItem={(item) => <VideoCard item={item} />}
//             />
//           </section>
//         )} */}
//       </div>

//       <AllContentModal 
//         isOpen={modalOpen} 
//         onClose={() => setModalOpen(false)}
//         title={modalTitle}
//         data={modalDataRef.current}
//       />

//       {isVideoOpen && (
//         <div className="video-overlay" onClick={(e) => closePlayer(e)}>
//           <div className="video-modal" onClick={(e) => e.stopPropagation()}>
//             <button className="close-modal" onClick={(e) => closePlayer(e)}>✕</button>
//             <div style={{ position: 'relative', width: '100%', aspectRatio: '16/9' }}>
//               <VideoPlayer url={selectedVideo} />
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// export default Home;








import React, { useState, useEffect, useRef, useMemo, useCallback } from 'react';
import Slider from "../JS/Slider";
import { PodcastCard, VideoCard, SpecialHorizontalCard } from "./CardComponents"; 
import AllContentModal from "../JS/AllContentModal";
import VideoPlayer from './VideoPlayer'; 
import "../CSS/home.css";
import { getFirestore, collection, getDocs, query, orderBy } from 'firebase/firestore';
import { getApp } from 'firebase/app';
import { Link, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';


function Home() {
  const [rawVideos, setRawVideos] = useState(() => {
    const saved = localStorage.getItem('homepage_raw_videos_cache');
    return saved ? JSON.parse(saved) : [];
  });
  
  const db = getFirestore(getApp());
  const { t, i18n } = useTranslation();
  const currentLang = i18n.language; 
  const navigate = useNavigate();
  
  const [modalOpen, setModalOpen] = useState(false);
  const [modalTitle, setModalTitle] = useState('');
  const modalDataRef = useRef([]);

  const [isVideoOpen, setIsVideoOpen] = useState(false);
  const [selectedVideo, setSelectedVideo] = useState(null);
  

  useEffect(() => {
    const fetchBackgroundData = async () => {
      try {
        const vidsRef = collection(db, 'videos');
        const q = query(vidsRef, orderBy('createdAt', 'desc'));
        const querySnapshot = await getDocs(q);
        
        const videosList = [];
        querySnapshot.forEach((doc) => {
          videosList.push({ id: doc.id, ...doc.data() });
        });

        setRawVideos(videosList);
        localStorage.setItem('homepage_raw_videos_cache', JSON.stringify(videosList));
      } catch (error) {
        console.error("Error fetching background data:", error);
      }
    };

    fetchBackgroundData();
  }, [db]);
  const getPodcastImage = (podcastName) => {
  if (!podcastName) {
    return '/default-podcast.jpg';
  }

  return `/podcasts/${podcastName.trim()}.jpg`;
};

  const { dynamicPodcasts, dynamicDoku, specialContent } = useMemo(() => {
    const uniqueEpisodesMap = {}; 
    const dokuList = [];
    const specialMap = {}; 
    
    const fallbackCountMap = {};
    rawVideos.forEach(v => {
      if (v.subCategoryHe) {
        fallbackCountMap[v.subCategoryHe] = (fallbackCountMap[v.subCategoryHe] || 0) + 1;
      }
    });

    rawVideos.forEach((data) => {
      const categoryHe = data.subCategoryHe;
      const mainCategory = data.mainCategoryHe;

      if (!categoryHe) return;

      if (mainCategory === 'דוקו' || data.isDoku) {
        dokuList.push({
          id: data.id,
          videoTitleHe: data.titleHe || '',
          videoTitleEn: data.titleEn || '',
          img: getPodcastImage(categoryHe),
          duration: data.duration || '',
          link: `/watch/${data.id}`
        });
      } else {
        let extractedNumber = null;
        if (data.titleHe) {
          const match = data.titleHe.match(/פרק\s+(\d+)/);
          if (match && match[1]) {
            extractedNumber = parseInt(match[1], 10);
          }
        }
        const finalCount = data.episodesCount || data.episodeNumber || extractedNumber || fallbackCountMap[categoryHe] || 1;

        if (!uniqueEpisodesMap[categoryHe]) {
  uniqueEpisodesMap[categoryHe] = {
    id: data.id,
    podcastNameHe: categoryHe,
    hostNameHe: data.hostNameHe || '',
    guestNameHe: data.guestNameHe || '',
    img: getPodcastImage(categoryHe),
    videoUrl: data.videoUrl || '',
    link: `/podcast/${encodeURIComponent(categoryHe.trim())}`,
    episodesCount: finalCount
  };
}
        if (!specialMap[categoryHe]) {
          const category = currentLang === 'en' ? data.subCategoryEn || data.subCategoryHe : data.subCategoryHe;
          const host = currentLang === 'en' ? data.guestNameHe || data.guestNameHe : data.guestNameHe;
          const fullTitle = host ? `${category} | עם ${host}` : category;

          const dbLang = data.videoLanguage ? data.videoLanguage.trim().toLowerCase() : 'עברית';
          const isYiddish = dbLang === 'אידיש' || dbLang === 'yiddish' || dbLang === 'yi';

          specialMap[categoryHe] = {
            id: data.id,
            img: data.thumbnailUrl,
            videoUrl: data.videoUrl || '',
            link: `/podcast/${encodeURIComponent(categoryHe.trim())}`, 
            fullTitle: fullTitle,
            languageLabel: isYiddish ? 'אידיש' : 'עברית',
            badgeClass: isYiddish ? 'lang-badge-yiddish' : 'lang-badge-hebrew'
          };
        }
      }
    });

    return {
      dynamicPodcasts: Object.values(uniqueEpisodesMap), 
      dynamicDoku: dokuList,
      specialContent: Object.values(specialMap) 
    };
  }, [rawVideos, currentLang]);

  const openModal = (title, data) => {
    modalDataRef.current = data;
    setModalTitle(title);
    setModalOpen(true);
  };

  const closePlayer = useCallback((e) => {
    if (e) e.stopPropagation();
    setIsVideoOpen(false);
  }, []);

  const handleVideoCardClick = (e, item) => {
    e.preventDefault();
    e.stopPropagation(); 
    if (item.videoUrl) {
      setSelectedVideo(item.videoUrl);
      setIsVideoOpen(true);
    }
  };
  const comingSoonData = [
  { id: 'cs1', videoTitleHe: 'נדל"ן | עם עו"ד נתן רוזנבלט | הסודות של הנדל"ן החרדי', img: 'https://vz-a6794448-29d.b-cdn.net/9c4c3432-c2e1-4a1f-8491-1b839c49b4b9/thumbnail_e74a6126.jpg', duration: 'בקרוב' },
  { id: 'cs2', videoTitleHe: 'עתיקות | עם הרב בנימין נויפלד | על שימור ותיעוד ניגונים עתיקים', img: 'https://vz-a6794448-29d.b-cdn.net/b337d1bd-923f-45b4-921e-d13015c67f5f/thumbnail_ffe837a3.jpg', duration: 'בקרוב' },
  // ניתן להוסיף כאן עוד פריטים
];

  return (
    <div className="home-wrapper">
      <div className="hero">
        <video 
          autoPlay 
          muted 
          loop 
          playsInline 
          style={{ position: 'absolute', width: '100%', height: '100%', objectFit: 'cover' }}
        >
          <source src="https://vz-a6794448-29d.b-cdn.net/f071201e-d1a9-466a-ad38-3cccbea1632e/playlist.m3u8#t=55" type="application/x-mpegURL" />
        </video>
        <div className="hero-overlay"></div>
        <div className="hero-content">
          <div className="hero-content-inner">
            <h1>{t('hachef_title')}</h1>
            <p>{t('hachef_des')}</p>
            <div className="hero-buttons">
              <Link to={`/podcast/${encodeURIComponent('השף')}`} className="hero-button-grow">
               {t('view_now')}
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="main-content-area">
        

        {dynamicDoku.length > 0 && (
          <section className="slider-section">
            <div className="slider-header-wrapper" onClick={() => openModal("דוקו חדש", dynamicDoku)}>
              <h2 className="slider-title">דוקו חדש</h2>
              <span className="show-all-link">הצג הכל &gt;</span>
            </div>
            <Slider 
              data={dynamicDoku} 
              perView={4} 
              gap={12} 
              renderItem={(item) => <VideoCard item={item} />}
            />
          </section>
        )}

        {specialContent.length > 0 && (
          <section className="slider-section">
            <div className="slider-header-wrapper" onClick={() => openModal("תכנים נבחרים", specialContent)}>
              <h2 className="slider-title">{t('new_episodes')}</h2>
              <span className="show-all-link">הצג הכל &gt;</span>
            </div>
            <Slider 
              data={specialContent} 
              perView={5} 
              gap={12} 
              renderItem={(item) => (
                <div onClick={(e) => handleVideoCardClick(e, item)} style={{ cursor: 'pointer' }}>
                    <SpecialHorizontalCard item={item} />
                </div>
              )}
            />
          </section>
        )}
        {dynamicPodcasts.length > 0 && (
          <section className="slider-section">
            <div className="slider-header-wrapper" onClick={() => openModal("פודקאסטים", dynamicPodcasts)}>
              <h2 className="slider-title">{t('our_espides')}</h2>
              <span className="show-all-link">{t('view_all')} &gt;</span>
            </div>
            <Slider
              data={dynamicPodcasts}
              perView={5}
              gap={12}
              renderItem={(item) => (
                <div onClick={() => navigate(item.link)} style={{ cursor: 'pointer' }}>
                  <PodcastCard item={item} />
                </div>
              )}
            />
          </section>
        )}
        <section className="slider-section">
    <div className="slider-header-wrapper">
      <h2 className="slider-title">עולה בקרוב</h2>
    </div>
    <Slider 
      data={comingSoonData} 
      perView={4} 
      gap={12} 
      renderItem={(item) => (
        <div style={{ cursor: 'default' }}>
          <VideoCard item={item} />
        </div>
      )}
    />
  </section>
      </div>

      <AllContentModal 
        isOpen={modalOpen} 
        onClose={() => setModalOpen(false)}
        title={modalTitle}
        data={modalDataRef.current}
      />

      {isVideoOpen && (
        <div className="video-overlay" onClick={(e) => closePlayer(e)}>
          <div className="video-modal" onClick={(e) => e.stopPropagation()}>
            <button className="close-modal" onClick={(e) => closePlayer(e)}>✕</button>
            <div style={{ position: 'relative', width: '100%', aspectRatio: '16/9' }}>
              <VideoPlayer url={selectedVideo} />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Home;