





// import React, { useState, useEffect, useCallback } from 'react';
// import { useNavigate } from 'react-router-dom';
// import Slider from "../JS/Slider";
// import { SpecialHorizontalCard } from "./CardComponents"; 
// import AllContentModal from "../JS/AllContentModal";
// import VideoPlayer from './VideoPlayer'; 
// import "../CSS/Podcasts.css";

// import { db } from '../../firebase';
// import { collection, getDocs, query, orderBy } from 'firebase/firestore';
// import { useTranslation } from 'react-i18next';

// // ייבוא התמונות
// import imgPodcast1 from "../../images/podcasts/הקשר.jpg";
// import imgPodcast2 from "../../images/podcasts/120.jpg";
// import imgPodcast3 from "../../images/podcasts/ביזנעס.jpg";
// import imgPodcast4 from "../../images/podcasts/דורות.jpg";
// import imgPodcast5 from "../../images/podcasts/הארנק.jpg";
// import imgPodcast6 from "../../images/podcasts/הבורסה.jpg";
// import imgPodcast7 from "../../images/podcasts/הגלובוס.jpg";
// import imgPodcast8 from "../../images/podcasts/ההיכל.jpg";
// import imgPodcast9 from "../../images/podcasts/אנטיק.jpg";
// import imgPodcast10 from "../../images/podcasts/הוויכוח.jpg";
// import imgPodcast11 from "../../images/podcasts/הורות.jpg";
// import imgPodcast12 from "../../images/podcasts/המגייסים.jpg";
// import imgPodcast13 from "../../images/podcasts/המזמרים.jpg";
// import imgPodcast14 from "../../images/podcasts/המטפל.jpg";
// import imgPodcast15 from "../../images/podcasts/המימון.jpg";
// import imgPodcast16 from "../../images/podcasts/המתבגר.jpg";
// import imgPodcast17 from "../../images/podcasts/הנפש.jpg";
// import imgPodcast18 from "../../images/podcasts/הנתינה.jpg";
// import imgPodcast19 from "../../images/podcasts/הפרסומאי.jpg";
// import imgPodcast20 from "../../images/podcasts/השף.jpg";
// import imgPodcast21 from "../../images/podcasts/נדלן.jpg";
// import imgPodcast22 from "../../images/podcasts/ערליכקייט.jpg";
// import imgPodcast23 from "../../images/podcasts/עתיקות.jpg";
// import imgPodcast24 from "../../images/podcasts/שידוכים.jpg";
// import imgPodcast25 from "../../images/podcasts/תזונה.jpg";
// import imgPodcast26 from "../../images/podcasts/השתוקקות.jpg";
// import imgPodcast27 from "../../images/podcasts/העיתונאים.jpg";
// import imgPodcast28 from "../../images/podcasts/החוקה.jpg";

// const podcastImages = {
//   "הקשר": imgPodcast1, "120": imgPodcast2, "ביזנעס": imgPodcast3, "דורות": imgPodcast4,
//   "הארנק": imgPodcast5, "הבורסה": imgPodcast6, "הגלובוס": imgPodcast7, "ההיכל": imgPodcast8,
//   "אנטיק": imgPodcast9, "הוויכוח": imgPodcast10, "הורות": imgPodcast11, "המגייסים": imgPodcast12,
//   "המזמרים": imgPodcast13, "המטפל": imgPodcast14, "המימון": imgPodcast15, "המתבגר": imgPodcast16,
//   "הנפש": imgPodcast17, "הנתינה": imgPodcast18, "הפרסומאי": imgPodcast19, "השף": imgPodcast20,
//   "נדלן": imgPodcast21, "ערליכקייט": imgPodcast22, "עתיקות": imgPodcast23, "שידוכים": imgPodcast24,
//   "תזונה": imgPodcast25, "השתוקקות": imgPodcast26,  "העיתונאים": imgPodcast27,  "החוקה": imgPodcast28,
// };

// const getPodcastImage = (podcastName) => {
//   const normalizedName = podcastName.replace(/["']/g, '');
//   return podcastImages[normalizedName.trim()] || '/default-podcast.jpg';
// };

// function Podcasts() {
//   const navigate = useNavigate();
//   const [podModalData, setPodModalData] = useState({ isOpen: false, title: '', data: [] });
//   const [hebrewPodcasts, setHebrewPodcasts] = useState([]);
//   const [englishPodcasts, setEnglishPodcasts] = useState([]);
//   const [yiddishPodcasts, setYiddishPodcasts] = useState([]);

//   const { t, i18n } = useTranslation();

//   useEffect(() => {
//     document.documentElement.dir = i18n.language === 'he' ? 'rtl' : 'ltr';
//   }, [i18n.language]);
//   useEffect(() => {
//     const fetchPodcasts = async () => {
//       try {
//         const vidsRef = collection(db, 'videos');
//         const q = query(vidsRef, orderBy('createdAt', 'desc'));
//         const snapshot = await getDocs(q);

//         const map = { hebrew: {}, yiddish: {} };

//         snapshot.forEach((doc) => {
//           const data = doc.data();
//           // סינון: רק אם הקטגוריה הראשית היא "פודקאסטים"
//           if (data.mainCategoryHe !== 'פודקאסטים') return;

//           const category = data.subCategoryHe;
//           if (!category) return;

//           const dbLang = (data.videoLanguage || 'hebrew').trim().toLowerCase();
//           let langKey = 'hebrew';
//           if (dbLang.includes('yi') || dbLang.includes('yiddish') || dbLang.includes('אידיש')) langKey = 'yiddish';

//           if (!map[langKey][category]) {
//             map[langKey][category] = {
//               id: doc.id,
//               img: getPodcastImage(category),
//               fullTitle: data.hostNameHe ? `${category} | עם ${data.hostNameHe}` : category,
//               link: `/podcast/${encodeURIComponent(category.trim())}`,
//               name: category // שמנו את השם כדי שנוכל למיין לפי המערכים למטה
//             };
//           }
//         });

//         // הגדרת סדר ידני
//         const heOrder = ["נדל\u0022ן", "החוקה", "הוויכוח", "עתיקות", "הבורסה", "המימון", "דורות", "הפרסומאי", "הגלובוס", "העיתונאים", "השתוקקות", "המתבגר", "שידוכים", "120", "ביזנעס", "הנתינה", "תזונה", "המגייסים", "המטפל", "ההיכל", "הארנק", "הורות", "הקשר", "ערליכקייט", "השף"];
//         const yiOrder = ["המזמרים", "הנפש", "אנטיק"];

//         // מיון הפודקאסטים לפי הסדר הידני
//         const sortList = (listMap, order) => {
//           return order
//             .map(name => listMap[name])
//             .filter(Boolean);
//         };

//         setHebrewPodcasts(sortList(map.hebrew, heOrder));
//         setYiddishPodcasts(sortList(map.yiddish, yiOrder));
//       } catch (err) {
//         console.error(err);
//       }
//     };

//     fetchPodcasts();
//   }, [i18n.language]);

//   // useEffect(() => {
//   //   const fetchPodcasts = async () => {
//   //     try {
//   //       const vidsRef = collection(db, 'videos');
//   //       const q = query(vidsRef, orderBy('createdAt', 'desc'));
//   //       const snapshot = await getDocs(q);

//   //       const map = { hebrew: {}, english: {}, yiddish: {} };

//   //       snapshot.forEach((doc) => {
//   //         const data = doc.data();
//   //         const category = data.subCategoryHe;
//   //         if (!category) return;

//   //         const dbLang = (data.videoLanguage || 'hebrew').trim().toLowerCase();
          
//   //         let langKey = 'hebrew';
//   //         if (dbLang.includes('yi') || dbLang.includes('yiddish') || dbLang.includes('אידיש')) langKey = 'yiddish';
//   //         else if (dbLang.includes('en') || dbLang.includes('english') || dbLang.includes('אנגלית')) langKey = 'english';

//   //         if (!map[langKey][category]) {
//   //           map[langKey][category] = {
//   //             id: doc.id,
//   //             img: getPodcastImage(category),
//   //             fullTitle: data.hostNameHe ? `${category} | ${data.hostNameHe}` : category,
//   //             // הקישור לעמוד הפודקאסט לפי השם
//   //             link: `/podcast/${encodeURIComponent(category.trim())}`
//   //           };
//   //         }
//   //       });

//   //       setHebrewPodcasts(Object.values(map.hebrew));
//   //       setEnglishPodcasts(Object.values(map.english));
//   //       setYiddishPodcasts(Object.values(map.yiddish));
//   //     } catch (err) {
//   //       console.error(err);
//   //     }
//   //   };

//   //   fetchPodcasts();
//   // }, [i18n.language]);

//   const openPodModal = (title, data) => setPodModalData({ isOpen: true, title, data });

//   return (
//     <div className="podcasts-page-wrapper">
//       <div className="podcasts-content-body">
//         {[ 
//           { list: hebrewPodcasts, title: t('podcasts_hebrew') },
//           { list: yiddishPodcasts, title: t('podcasts_yiddish') },
//           { list: englishPodcasts, title: t('podcasts_english') }
//         ].map((section, idx) => (
//           section.list.length > 0 && (
//             <section key={idx} className="podcasts-row">
//               <div className="podcasts-row-header" onClick={() => openPodModal(section.title, section.list)}>
//                 <h2>{section.title}</h2>
//                 <span className="show-all-link">{t('view_all')} &gt;</span>
//               </div>
//               <Slider 
//                 data={section.list} perView={5} gap={12} currentLang={i18n.language} 
//                 renderItem={(item) => (
//                   <div onClick={() => navigate(item.link)} style={{ cursor: 'pointer' }}>
//                     <SpecialHorizontalCard item={item} />
//                   </div>
//                 )}
//               />
//             </section>
//           )
//         ))}
//       </div>

//       <AllContentModal 
//         isOpen={podModalData.isOpen} 
//         onClose={() => setPodModalData({ ...podModalData, isOpen: false })} 
//         title={podModalData.title} 
//         data={podModalData.data} 
//         onItemClick={(item) => navigate(item.link)} 
//       />
//     </div>
//   );
// }

// export default Podcasts;





























// import React, { useState, useEffect } from 'react';
// import { useNavigate } from 'react-router-dom';
// import Slider from "../JS/Slider";
// import { PodcastCard } from "./CardComponents"; 
// import AllContentModal from "../JS/AllContentModal";
// import "../CSS/Podcasts.css";
// import { db } from '../../firebase';
// import { collection, getDocs, query, orderBy } from 'firebase/firestore';
// import { useTranslation } from 'react-i18next';

// function Podcasts() {
//   const navigate = useNavigate();
//   const [podModalData, setPodModalData] = useState({ isOpen: false, title: '', data: [] });
//   const [sections, setSections] = useState([]);
//   const { t, i18n } = useTranslation();

//   useEffect(() => {
//     document.documentElement.dir = i18n.language === 'he' ? 'rtl' : 'ltr';
//   }, [i18n.language]);

//   useEffect(() => {
//     const fetchPodcasts = async () => {
//       try {
//         const vidsRef = collection(db, 'videos');
//         const q = query(vidsRef, orderBy('createdAt', 'desc'));
//         const snapshot = await getDocs(q);

//         const map = { hebrew: {}, english: {}, yiddish: {} };

//         snapshot.forEach((doc) => {
//           const data = doc.data();
//           if (data.mainCategoryHe !== 'פודקאסטים' || !data.subCategoryHe) return;

//           const category = data.subCategoryHe;
//           const dbLang = (data.videoLanguage || 'hebrew').trim().toLowerCase();
          
//           let langKey = 'hebrew';
//           if (dbLang.includes('yi') || dbLang.includes('yiddish') || dbLang.includes('אידיש')) langKey = 'yiddish';
//           else if (dbLang.includes('en') || dbLang.includes('english') || dbLang.includes('אנגלית')) langKey = 'english';

//           if (!map[langKey][category]) {
//             map[langKey][category] = {
//               nameHe: category,
//               hostNameHe: data.hostNameHe || '',
//               img: data.thumbnailUrl,
//               episodes: [],
//               episodesCount: 0
//             };
//           }
          
//           map[langKey][category].episodes.push({ id: doc.id, ...data });
//         });

//         // חישוב כמות פרקים ועדכון תמונה לכל פודקאסט
//         Object.keys(map).forEach(lang => {
//           Object.keys(map[lang]).forEach(cat => {
//             map[lang][cat].episodesCount = map[lang][cat].episodes.length;
//             // התמונה תהיה של הסרטון האחרון שנוסף (הכי חדש)
//             map[lang][cat].img = map[lang][cat].episodes[0].thumbnailUrl;
//           });
//         });

//         const newSections = [
//           { key: 'hebrew', title: t('podcasts_hebrew'), list: Object.values(map.hebrew) },
//           { key: 'yiddish', title: t('podcasts_yiddish'), list: Object.values(map.yiddish) },
//           { key: 'english', title: t('podcasts_english'), list: Object.values(map.english) }
//         ].filter(s => s.list.length > 0);

//         setSections(newSections);
//       } catch (err) {
//         console.error("Error fetching podcasts:", err);
//       }
//     };

//     fetchPodcasts();
//   }, [i18n, t]);

//   return (
//     <div className="podcasts-page-wrapper">
//       <div className="podcasts-content-body">
//         {sections.map((section) => (
//           <section key={section.key} className="podcasts-row">
//             <div className="podcasts-row-header" onClick={() => setPodModalData({ isOpen: true, title: section.title, data: section.list })}>
//               <h2>{section.title}</h2>
//               <span className="show-all-link">{t('view_all')} &gt;</span>
//             </div>
//             <Slider 
//               data={section.list} perView={5} gap={12} 
//               renderItem={(item) => (
//                 <div onClick={() => setPodModalData({ isOpen: true, title: item.nameHe, data: item.episodes })} style={{ cursor: 'pointer' }}>
//                   <PodcastCard item={item} />
//                 </div>
//               )}
//             />
//           </section>
//         ))}
//       </div>

//       <AllContentModal 
//         isOpen={podModalData.isOpen} 
//         onClose={() => setPodModalData({ ...podModalData, isOpen: false })} 
//         title={podModalData.title} 
//         data={podModalData.data} 
//         onItemClick={(item) => { /* לוגיקת פתיחת פרק ספציפי אם צריך */ }} 
//       />
//     </div>
//   );
// }

// export default Podcasts;



import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getFirestore, collection, getDocs, query, orderBy } from 'firebase/firestore';
import { useTranslation } from 'react-i18next';
import Slider from "../JS/Slider";
import { PodcastCard } from "./CardComponents";
import AllContentModal from "../JS/AllContentModal";
import "../CSS/Podcasts.css";

function Podcasts() {
  const navigate = useNavigate();
  const [podcastsByLang, setPodcastsByLang] = useState({ hebrew: [], english: [], yiddish: [] });
  const [modalData, setModalData] = useState({ isOpen: false, title: '', data: [] });
  const { t, i18n } = useTranslation();
  const db = getFirestore();

  useEffect(() => {
    // עדכון כיוון דף לפי שפה (RTL/LTR)
    document.documentElement.dir = i18n.language === 'he' ? 'rtl' : 'ltr';
  }, [i18n.language]);

  useEffect(() => {
    const fetchPodcastsPage = async () => {
      try {
        // 1. משיכת כל הסרטונים כדי לחשב כמות פרקים ולזהות שפה של תיקייה
        const vidsSnap = await getDocs(query(collection(db, 'videos'), orderBy('createdAt', 'desc')));
        const allVideos = vidsSnap.docs.map(d => ({ id: d.id, ...d.data() }));

        // 2. משיכת כל תת-הקטגוריות (התיקיות)
        const subCatsSnap = await getDocs(collection(db, 'subcategories'));
        const allSubCats = subCatsSnap.docs.map(d => ({ id: d.id, ...d.data() }));

        const map = { hebrew: [], english: [], yiddish: [] };

        // 3. עיבוד התיקיות וחלוקה לפי שפה
        allSubCats.forEach(cat => {
          // סינון: רק תיקיות ששייכות לקטגוריית פודקאסטים
          if (cat.mainCategoryHe !== 'פודקאסטים') return;

          // מציאת הסרטונים ששייכים לתיקייה הזו
          const folderVideos = allVideos.filter(v => v.subCategoryHe === cat.nameHe);
          const episodesCount = folderVideos.length;

          // אם התיקייה ריקה לגמרי, ניתן לבחור לא להציג אותה
          if (episodesCount === 0) return;

          // זיהוי שפה: עדיפות לשדה language בתיקייה, ואז לשפה של הסרטון הראשון בתוכה
          const firstVid = folderVideos[0];
          const dbLang = (cat.language || firstVid?.videoLanguage || 'hebrew').trim().toLowerCase();

          let langKey = 'hebrew';
          if (dbLang.includes('yi') || dbLang.includes('yiddish') || dbLang.includes('אידיש')) {
            langKey = 'yiddish';
          } else if (dbLang.includes('en') || dbLang.includes('english') || dbLang.includes('אנגלית')) {
            langKey = 'english';
          }

          // הכנת האובייקט בדיוק כפי שה-PodcastCard מצפה לו בעמוד הבית
          map[langKey].push({
            ...cat,
            img: cat.thumbnailUrl || firstVid?.thumbnailUrl,
            episodesCount: episodesCount
          });
        });

        setPodcastsByLang(map);
      } catch (err) {
        console.error("Error fetching podcasts content:", err);
      }
    };

    fetchPodcastsPage();
  }, [db]);

  const openModal = (title, data) => {
    setModalData({ isOpen: true, title, data });
  };

  // יצירת רשימת הסקשנים להצגה (רק שפות שיש בהן תוכן)
  const sections = [
    { key: 'hebrew', title: t('podcasts_hebrew'), list: podcastsByLang.hebrew },
    { key: 'yiddish', title: t('podcasts_yiddish'), list: podcastsByLang.yiddish },
    { key: 'english', title: t('podcasts_english'), list: podcastsByLang.english }
  ].filter(s => s.list.length > 0);

  return (
    <div className="podcasts-page-wrapper">
      <div className="podcasts-content-body">
        {sections.map((section) => (
          <section key={section.key} className="podcasts-row">
            {/* כותרת הסקשן - לחיצה פותחת מודל עם כל התיקיות באותה שפה */}
            <div className="podcasts-row-header" onClick={() => openModal(section.title, section.list)}>
              <h2 className="slider-title">{section.title}</h2>
              <span className="show-all-link">{t('view_all')} &gt;</span>
            </div>

            <Slider 
              data={section.list} 
              perView={8} // תצוגה של 8 תיקיות במקביל כמו ב-Home
              gap={12} 
              renderItem={(item) => (
                <div onClick={() => navigate(`/podcast/${item.id}`)} style={{ cursor: 'pointer' }}>
                  <PodcastCard item={item} />
                </div>
              )} 
            />
          </section>
        ))}
      </div>

      {/* מודל "הצג הכל" */}
      <AllContentModal 
        isOpen={modalData.isOpen} 
        onClose={() => setModalData({ ...modalData, isOpen: false })} 
        title={modalData.title} 
        data={modalData.data} 
      />
    </div>
  );
}

export default Podcasts;