// // import React, { useState, useEffect, useCallback } from 'react';
// // import Slider from "../JS/Slider";
// // import { SpecialHorizontalCard } from "./CardComponents"; 
// // import AllContentModal from "../JS/AllContentModal";
// // import VideoPlayer from './VideoPlayer'; 
// // import "../CSS/Podcasts.css";

// // import { db } from '../../firebase';
// // import { collection, getDocs, query, orderBy } from 'firebase/firestore';
// // import { useTranslation } from 'react-i18next';

// // function Podcasts() {
// //   const [podModalData, setPodModalData] = useState({ isOpen: false, title: '', data: [] });

// //   const [hebrewPodcasts, setHebrewPodcasts] = useState([]);
// //   const [englishPodcasts, setEnglishPodcasts] = useState([]);
// //   const [yiddishPodcasts, setYiddishPodcasts] = useState([]);

// //   // מדינות עבור חלונית הנגן הישיר
// //   const [isVideoOpen, setIsVideoOpen] = useState(false);
// //   const [selectedVideo, setSelectedVideo] = useState(null);

// //   const { t, i18n } = useTranslation();

// //   useEffect(() => {
// //     document.documentElement.dir = i18n.language === 'he' ? 'rtl' : 'ltr';
// //   }, [i18n.language]);

// //   useEffect(() => {
// //     const cached = localStorage.getItem('podcasts_page_cache');
// //     if (cached) {
// //       const parsed = JSON.parse(cached);
// //       setHebrewPodcasts(parsed.hebrew || []);
// //       setEnglishPodcasts(parsed.english || []);
// //       setYiddishPodcasts(parsed.yiddish || []);
// //     }

// //     const fetchLatestPodcasts = async () => {
// //       try {
// //         const vidsRef = collection(db, 'videos');
// //         const q = query(vidsRef, orderBy('createdAt', 'desc'));
// //         const snapshot = await getDocs(q);

// //         const hebrewMap = {};
// //         const englishList = [];
// //         const yiddishList = [];

// //         snapshot.forEach((doc) => {
// //           const data = doc.data();
// //           const category = data.subCategoryHe;
// //           if (!category) return;

// //           // מבנה הכותרת המאוחדת: שם הפודקאסט | שם המארח
// //           const host = i18n.language === 'en' ? data.hostNameEn || data.hostNameHe : data.hostNameHe;
// //           const fullTitle = host ? `${category} | ${host}` : category;

// //           // שליפה דינמית של השפה מה-DB ונרמול הערך
// //           const dbLang = data.videoLanguage ? data.videoLanguage.trim().toLowerCase() : 'hebrew';

// //           let currentLabel = 'עברית';
// //           let currentBadgeClass = 'lang-badge-hebrew';

// //           if (dbLang === 'yiddish' || dbLang === 'אידיש' || dbLang === 'yi') {
// //             currentLabel = 'אידיש';
// //             currentBadgeClass = 'lang-badge-yiddish';
// //           } else if (dbLang === 'english' || dbLang === 'אנגלית' || dbLang === 'en') {
// //             currentLabel = 'אנגלית';
// //             currentBadgeClass = 'lang-badge-english';
// //           } else if (dbLang === 'hebrew' || dbLang === 'עברית' || dbLang === 'he') {
// //             currentLabel = 'עברית';
// //             currentBadgeClass = 'lang-badge-hebrew';
// //           } else {
// //             currentLabel = data.videoLanguage;
// //             currentBadgeClass = 'lang-badge-generic';
// //           }

// //           const baseItem = {
// //             id: doc.id,
// //             img: data.thumbnailUrl,
// //             link: `/watch/${doc.id}`,
// //             videoUrl: data.videoUrl || '', 
// //             fullTitle: fullTitle,
// //             isDirectVideo: true, 
// //             languageLabel: currentLabel, 
// //             badgeClass: currentBadgeClass 
// //           };

// //           // 1. לוגיקה לעברית - הפרק האחרון בלבד מכל סדרה
// //           if (dbLang === 'hebrew' || dbLang === 'עברית' || dbLang === 'he') {
// //             const existing = hebrewMap[category];
// //             if (!existing || (data.createdAt?.toMillis?.() > existing.createdAt?.toMillis?.())) {
// //               hebrewMap[category] = baseItem;
// //             }
// //           }

// //           // 2. לוגיקה לאידיש - כל הפרקים שנמצאו
// //           if (dbLang === 'yiddish' || dbLang === 'אידיש' || dbLang === 'yi') {
// //             yiddishList.push(baseItem);
// //           }

// //           // 3. לוגיקה לאנגלית - כל הפרקים שנמצאו
// //           if (dbLang === 'english' || dbLang === 'אנגלית' || dbLang === 'en') {
// //             englishList.push(baseItem);
// //           }
// //         });

// //         const result = {
// //           hebrew: Object.values(hebrewMap),
// //           english: englishList,
// //           yiddish: yiddishList,
// //         };

// //         setHebrewPodcasts(result.hebrew);
// //         setEnglishPodcasts(result.english);
// //         setYiddishPodcasts(result.yiddish);

// //         localStorage.setItem('podcasts_page_cache', JSON.stringify(result));

// //       } catch (err) {
// //         console.error(err);
// //       }
// //     };

// //     fetchLatestPodcasts();
// //   }, [i18n.language]);

// //   const openPodModal = (title, data) => {
// //     setPodModalData({ isOpen: true, title, data });
// //   };

// //   const closePlayer = useCallback((e) => {
// //     if (e) e.stopPropagation();
// //     setIsVideoOpen(false);
// //   }, []);

// //   // הפונקציה המרכזית עם עצירת הבעבועה (stopPropagation)
// //   const handleCardClick = (e, item) => {
// //     e.preventDefault();
// //     e.stopPropagation(); // מונע מהסליידר לסגור את המודל מיד לאחר הפתיחה
// //     if (item.videoUrl) {
// //       setSelectedVideo(item.videoUrl);
// //       setIsVideoOpen(true);
// //     }
// //   };

// //   return (
// //     <div className="podcasts-page-wrapper">
// //       <div className="podcasts-content-body">

// //         {/* סליידר עברית */}
// //         {hebrewPodcasts.length > 0 && (
// //           <section className="podcasts-row">
// //             <div className="podcasts-row-header" onClick={() => openPodModal("עברית", hebrewPodcasts)}>
// //               <h2>{t('podcasts_hebrew')}</h2>
// //             </div>
// //             <Slider 
// //               data={hebrewPodcasts} 
// //               perView={5} 
// //               gap={12} 
// //               currentLang={i18n.language} 
// //               renderItem={(item) => (
// //                 <div onClick={(e) => handleCardClick(e, item)} style={{ cursor: 'pointer' }}>
// //                   <SpecialHorizontalCard item={item} />
// //                 </div>
// //               )}
// //             />
// //           </section>
// //         )}

// //         {/* סליידר אידיש */}
// //         {yiddishPodcasts.length > 0 && (
// //           <section className="podcasts-row">
// //             <div className="podcasts-row-header" onClick={() => openPodModal("אידיש", yiddishPodcasts)}>
// //               <h2>{t('podcasts_yiddish')}</h2>
// //             </div>
// //             <Slider 
// //               data={yiddishPodcasts} 
// //               perView={5} 
// //               gap={12} 
// //               currentLang={i18n.language} 
// //               renderItem={(item) => (
// //                 <div onClick={(e) => handleCardClick(e, item)} style={{ cursor: 'pointer' }}>
// //                   <SpecialHorizontalCard item={item} />
// //                 </div>
// //               )}
// //             />
// //           </section>
// //         )}

// //         {/* סליידר אנגלית */}
// //         {englishPodcasts.length > 0 && (
// //           <section className="podcasts-row">
// //             <div className="podcasts-row-header" onClick={() => openPodModal("אנגלית", englishPodcasts)}>
// //               <h2>{t('podcasts_english')}</h2>
// //             </div>
// //             <Slider 
// //               data={englishPodcasts} 
// //               perView={5} 
// //               gap={12} 
// //               currentLang={i18n.language} 
// //               renderItem={(item) => (
// //                 <div onClick={(e) => handleCardClick(e, item)} style={{ cursor: 'pointer' }}>
// //                   <SpecialHorizontalCard item={item} />
// //                 </div>
// //               )}
// //             />
// //           </section>
// //         )}

// //       </div>

// //       <AllContentModal
// //         isOpen={podModalData.isOpen}
// //         onClose={() => setPodModalData({ ...podModalData, isOpen: false })}
// //         title={podModalData.title}
// //         data={podModalData.data}
// //       />

// //       {/* חלונית הנגן - מוגנת מפני לחיצות רקע של הסליידר */}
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

// // export default Podcasts;





// import React, { useState, useEffect, useCallback } from 'react';
// import Slider from "../JS/Slider";
// import { SpecialHorizontalCard } from "./CardComponents"; 
// import AllContentModal from "../JS/AllContentModal";
// import VideoPlayer from './VideoPlayer'; 
// import "../CSS/Podcasts.css";

// import { db } from '../../firebase';
// import { collection, getDocs, query, orderBy } from 'firebase/firestore';
// import { useTranslation } from 'react-i18next';

// function Podcasts() {
//   const [podModalData, setPodModalData] = useState({ isOpen: false, title: '', data: [] });

//   const [hebrewPodcasts, setHebrewPodcasts] = useState([]);
//   const [englishPodcasts, setEnglishPodcasts] = useState([]);
//   const [yiddishPodcasts, setYiddishPodcasts] = useState([]);

//   const [isVideoOpen, setIsVideoOpen] = useState(false);
//   const [selectedVideo, setSelectedVideo] = useState(null);

//   const { t, i18n } = useTranslation();

//   useEffect(() => {
//     document.documentElement.dir = i18n.language === 'he' ? 'rtl' : 'ltr';
//   }, [i18n.language]);

//   useEffect(() => {
//     const cached = localStorage.getItem('podcasts_page_cache');
//     if (cached) {
//       const parsed = JSON.parse(cached);
//       setHebrewPodcasts(parsed.hebrew || []);
//       setEnglishPodcasts(parsed.english || []);
//       setYiddishPodcasts(parsed.yiddish || []);
//     }

//     const fetchLatestPodcasts = async () => {
//       try {
//         const vidsRef = collection(db, 'videos');
//         const q = query(vidsRef, orderBy('createdAt', 'desc'));
//         const snapshot = await getDocs(q);

//         const hebrewMap = {};
//         const englishList = [];
//         const yiddishList = [];

//         snapshot.forEach((doc) => {
//           const data = doc.data();
//           const category = data.subCategoryHe;
//           if (!category) return;

//           // בדיקת תקינות תמונה: אם חסרה, נציג אזהרה או נשלים ערך
//           const imageUrl = data.thumbnailUrl || ""; 
//           if (!imageUrl) {
//             console.warn(`Video ID ${doc.id} is missing a thumbnail.`);
//           }

//           const host = i18n.language === 'en' ? data.hostNameEn || data.hostNameHe : data.hostNameHe;
//           const fullTitle = host ? `${category} | ${host}` : category;

//           const dbLang = data.videoLanguage ? data.videoLanguage.trim().toLowerCase() : 'hebrew';

//           let currentLabel = 'עברית';
//           let currentBadgeClass = 'lang-badge-hebrew';

//           if (dbLang === 'yiddish' || dbLang === 'אידיש' || dbLang === 'yi') {
//             currentLabel = 'אידיש';
//             currentBadgeClass = 'lang-badge-yiddish';
//           } else if (dbLang === 'english' || dbLang === 'אנגלית' || dbLang === 'en') {
//             currentLabel = 'אנגלית';
//             currentBadgeClass = 'lang-badge-english';
//           } else if (dbLang === 'hebrew' || dbLang === 'עברית' || dbLang === 'he') {
//             currentLabel = 'עברית';
//             currentBadgeClass = 'lang-badge-hebrew';
//           } else {
//             currentLabel = data.videoLanguage;
//             currentBadgeClass = 'lang-badge-generic';
//           }

//           const baseItem = {
//             id: doc.id,
//             img: imageUrl, // מובטח שלא יהיה undefined
//             link: `/watch/${doc.id}`,
//             videoUrl: data.videoUrl || '', 
//             fullTitle: fullTitle,
//             isDirectVideo: true, 
//             languageLabel: currentLabel, 
//             badgeClass: currentBadgeClass 
//           };

//           if (dbLang === 'hebrew' || dbLang === 'עברית' || dbLang === 'he') {
//             const existing = hebrewMap[category];
//             if (!existing || (data.createdAt?.toMillis?.() > existing.createdAt?.toMillis?.())) {
//               hebrewMap[category] = baseItem;
//             }
//           }

//           if (dbLang === 'yiddish' || dbLang === 'אידיש' || dbLang === 'yi') {
//             yiddishList.push(baseItem);
//           }

//           if (dbLang === 'english' || dbLang === 'אנגלית' || dbLang === 'en') {
//             englishList.push(baseItem);
//           }
//         });

//         const result = {
//           hebrew: Object.values(hebrewMap),
//           english: englishList,
//           yiddish: yiddishList,
//         };

//         setHebrewPodcasts(result.hebrew);
//         setEnglishPodcasts(result.english);
//         setYiddishPodcasts(result.yiddish);

//         localStorage.setItem('podcasts_page_cache', JSON.stringify(result));

//       } catch (err) {
//         console.error(err);
//       }
//     };

//     fetchLatestPodcasts();
//   }, [i18n.language]);

//   const openPodModal = (title, data) => {
//     setPodModalData({ isOpen: true, title, data });
//   };

//   const closePlayer = useCallback((e) => {
//     if (e) e.stopPropagation();
//     setIsVideoOpen(false);
//   }, []);

//   const handleCardClick = (e, item) => {
//     e.preventDefault();
//     e.stopPropagation(); 
//     if (item.videoUrl) {
//       setSelectedVideo(item.videoUrl);
//       setIsVideoOpen(true);
//     }
//   };

//   return (
//     <div className="podcasts-page-wrapper">
//       <div className="podcasts-content-body">
//         {hebrewPodcasts.length > 0 && (
//           <section className="podcasts-row">
//             <div className="podcasts-row-header" onClick={() => openPodModal("עברית", hebrewPodcasts)}>
//               <h2>{t('podcasts_hebrew')}</h2>
//             </div>
//             <Slider 
//               data={hebrewPodcasts} 
//               perView={5} 
//               gap={12} 
//               currentLang={i18n.language} 
//               renderItem={(item) => (
//                 <div onClick={(e) => handleCardClick(e, item)} style={{ cursor: 'pointer' }}>
//                   <SpecialHorizontalCard item={item} />
//                 </div>
//               )}
//             />
//           </section>
//         )}

//         {yiddishPodcasts.length > 0 && (
//           <section className="podcasts-row">
//             <div className="podcasts-row-header" onClick={() => openPodModal("אידיש", yiddishPodcasts)}>
//               <h2>{t('podcasts_yiddish')}</h2>
//             </div>
//             <Slider 
//               data={yiddishPodcasts} 
//               perView={5} 
//               gap={12} 
//               currentLang={i18n.language} 
//               renderItem={(item) => (
//                 <div onClick={(e) => handleCardClick(e, item)} style={{ cursor: 'pointer' }}>
//                   <SpecialHorizontalCard item={item} />
//                 </div>
//               )}
//             />
//           </section>
//         )}

//         {englishPodcasts.length > 0 && (
//           <section className="podcasts-row">
//             <div className="podcasts-row-header" onClick={() => openPodModal("אנגלית", englishPodcasts)}>
//               <h2>{t('podcasts_english')}</h2>
//             </div>
//             <Slider 
//               data={englishPodcasts} 
//               perView={5} 
//               gap={12} 
//               currentLang={i18n.language} 
//               renderItem={(item) => (
//                 <div onClick={(e) => handleCardClick(e, item)} style={{ cursor: 'pointer' }}>
//                   <SpecialHorizontalCard item={item} />
//                 </div>
//               )}
//             />
//           </section>
//         )}
//       </div>

//       <AllContentModal
//         isOpen={podModalData.isOpen}
//         onClose={() => setPodModalData({ ...podModalData, isOpen: false })}
//         title={podModalData.title}
//         data={podModalData.data}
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

// export default Podcasts;


import React, { useState, useEffect, useCallback } from 'react';
import Slider from "../JS/Slider";
import { SpecialHorizontalCard } from "./CardComponents"; 
import AllContentModal from "../JS/AllContentModal";
import VideoPlayer from './VideoPlayer'; 
import "../CSS/Podcasts.css";

import { db } from '../../firebase';
import { collection, getDocs, query, orderBy } from 'firebase/firestore';
import { useTranslation } from 'react-i18next';

function Podcasts() {
  const [podModalData, setPodModalData] = useState({ isOpen: false, title: '', data: [] });

  const [hebrewPodcasts, setHebrewPodcasts] = useState([]);
  const [englishPodcasts, setEnglishPodcasts] = useState([]);
  const [yiddishPodcasts, setYiddishPodcasts] = useState([]);

  const [isVideoOpen, setIsVideoOpen] = useState(false);
  const [selectedVideo, setSelectedVideo] = useState(null);

  const { t, i18n } = useTranslation();

  useEffect(() => {
    document.documentElement.dir = i18n.language === 'he' ? 'rtl' : 'ltr';
  }, [i18n.language]);

  useEffect(() => {
    const cached = localStorage.getItem('podcasts_page_cache');
    if (cached) {
      const parsed = JSON.parse(cached);
      setHebrewPodcasts(parsed.hebrew || []);
      setEnglishPodcasts(parsed.english || []);
      setYiddishPodcasts(parsed.yiddish || []);
    }

    const fetchLatestPodcasts = async () => {
      try {
        const vidsRef = collection(db, 'videos');
        const q = query(vidsRef, orderBy('createdAt', 'desc'));
        const snapshot = await getDocs(q);

        const hebrewMap = {};
        const englishList = [];
        const yiddishList = [];

        snapshot.forEach((doc) => {
          const data = doc.data();
          
          // שינוי לוגיקה: שליפה דינמית לפי שפת הממשק
          const category = i18n.language === 'en' ? (data.subCategoryEn || data.subCategoryHe) : data.subCategoryHe;
          const host = i18n.language === 'en' ? (data.hostNameEn || data.hostNameHe) : data.hostNameHe;
          
          if (!category) return;

          const fullTitle = host ? `${category} | ${host}` : category;
          const dbLang = data.videoLanguage ? data.videoLanguage.trim().toLowerCase() : 'hebrew';

          // שינוי לוגיקה: הגדרת תווית שפה לפי השפה המוגדרת ב-i18next
          let currentLabel = i18n.language === 'en' ? 'Hebrew' : 'עברית';
          let currentBadgeClass = 'lang-badge-hebrew';

          if (dbLang === 'yiddish' || dbLang === 'אידיש' || dbLang === 'yi') {
            currentLabel = i18n.language === 'en' ? 'Yiddish' : 'אידיש';
            currentBadgeClass = 'lang-badge-yiddish';
          } else if (dbLang === 'english' || dbLang === 'אנגלית' || dbLang === 'en') {
            currentLabel = i18n.language === 'en' ? 'English' : 'אנגלית';
            currentBadgeClass = 'lang-badge-english';
          } else if (dbLang === 'hebrew' || dbLang === 'עברית' || dbLang === 'he') {
            currentLabel = i18n.language === 'en' ? 'Hebrew' : 'עברית';
            currentBadgeClass = 'lang-badge-hebrew';
          } else {
            currentLabel = data.videoLanguage;
            currentBadgeClass = 'lang-badge-generic';
          }

          const baseItem = {
            id: doc.id,
            img: data.thumbnailUrl || "",
            link: `/watch/${doc.id}`,
            videoUrl: data.videoUrl || '', 
            fullTitle: fullTitle,
            isDirectVideo: true, 
            languageLabel: currentLabel, 
            badgeClass: currentBadgeClass 
          };

          if (dbLang === 'hebrew' || dbLang === 'עברית' || dbLang === 'he') {
            const existing = hebrewMap[category];
            if (!existing || (data.createdAt?.toMillis?.() > existing.createdAt?.toMillis?.())) {
              hebrewMap[category] = baseItem;
            }
          } else if (dbLang === 'yiddish' || dbLang === 'אידיש' || dbLang === 'yi') {
            yiddishList.push(baseItem);
          } else if (dbLang === 'english' || dbLang === 'אנגלית' || dbLang === 'en') {
            englishList.push(baseItem);
          }
        });

        const result = {
          hebrew: Object.values(hebrewMap),
          english: englishList,
          yiddish: yiddishList,
        };

        setHebrewPodcasts(result.hebrew);
        setEnglishPodcasts(result.english);
        setYiddishPodcasts(result.yiddish);

        localStorage.setItem('podcasts_page_cache', JSON.stringify(result));
      } catch (err) {
        console.error(err);
      }
    };

    fetchLatestPodcasts();
  }, [i18n.language]);

  const openPodModal = (title, data) => {
    setPodModalData({ isOpen: true, title, data });
  };

  const closePlayer = useCallback((e) => {
    if (e) e.stopPropagation();
    setIsVideoOpen(false);
  }, []);

  const handleCardClick = (e, item) => {
    e.preventDefault();
    e.stopPropagation(); 
    if (item.videoUrl) {
      setSelectedVideo(item.videoUrl);
      setIsVideoOpen(true);
    }
  };

  return (
    <div className="podcasts-page-wrapper">
      <div className="podcasts-content-body">
        {hebrewPodcasts.length > 0 && (
          <section className="podcasts-row">
            <div className="podcasts-row-header" onClick={() => openPodModal(t('podcasts_hebrew'), hebrewPodcasts)}>
              <h2>{t('podcasts_hebrew')}</h2>
            </div>
            <Slider 
              data={hebrewPodcasts} 
              perView={5} 
              gap={12} 
              currentLang={i18n.language} 
              renderItem={(item) => (
                <div onClick={(e) => handleCardClick(e, item)} style={{ cursor: 'pointer' }}>
                  <SpecialHorizontalCard item={item} />
                </div>
              )}
            />
          </section>
        )}

        {yiddishPodcasts.length > 0 && (
          <section className="podcasts-row">
            <div className="podcasts-row-header" onClick={() => openPodModal(t('podcasts_yiddish'), yiddishPodcasts)}>
              <h2>{t('podcasts_yiddish')}</h2>
            </div>
            <Slider 
              data={yiddishPodcasts} 
              perView={5} 
              gap={12} 
              currentLang={i18n.language} 
              renderItem={(item) => (
                <div onClick={(e) => handleCardClick(e, item)} style={{ cursor: 'pointer' }}>
                  <SpecialHorizontalCard item={item} />
                </div>
              )}
            />
          </section>
        )}

        {englishPodcasts.length > 0 && (
          <section className="podcasts-row">
            <div className="podcasts-row-header" onClick={() => openPodModal(t('podcasts_english'), englishPodcasts)}>
              <h2>{t('podcasts_english')}</h2>
            </div>
            <Slider 
              data={englishPodcasts} 
              perView={5} 
              gap={12} 
              currentLang={i18n.language} 
              renderItem={(item) => (
                <div onClick={(e) => handleCardClick(e, item)} style={{ cursor: 'pointer' }}>
                  <SpecialHorizontalCard item={item} />
                </div>
              )}
            />
          </section>
        )}
      </div>

      <AllContentModal
        isOpen={podModalData.isOpen}
        onClose={() => setPodModalData({ ...podModalData, isOpen: false })}
        title={podModalData.title}
        data={podModalData.data}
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

export default Podcasts;