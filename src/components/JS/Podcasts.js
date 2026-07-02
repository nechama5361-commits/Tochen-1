// import React, { useState, useEffect } from 'react';
// import { useNavigate } from 'react-router-dom';
// import Slider from "../JS/Slider";
// import { PodcastCard } from "./CardComponents"; 
// import AllContentModal from "../JS/AllContentModal";
// import "../CSS/Podcasts.css";
// import { db } from '../../firebase';
// import { collection, getDocs, query, orderBy } from 'firebase/firestore';
// import { useTranslation } from 'react-i18next';

// const CACHE_KEY = 'podcasts_sections_cache';

// function Podcasts() {
//   const navigate = useNavigate();
//   const [podModalData, setPodModalData] = useState({ isOpen: false, title: '', data: [] });
//   const [sections, setSections] = useState(() => {
//     try {
//       return JSON.parse(localStorage.getItem(CACHE_KEY)) || [];
//     } catch {
//       return [];
//     }
//   });
//   const { t, i18n } = useTranslation();

//   useEffect(() => {
//     document.documentElement.dir = i18n.language === 'he' ? 'rtl' : 'ltr';
//   }, [i18n.language]);

//   useEffect(() => {
//     const fetchPodcasts = async () => {
//       try {
//         const vidsRef = collection(db, 'videos');
//         const q = query(vidsRef, orderBy('createdAt', 'desc'));

//         const [snapshot, subCatsSnap] = await Promise.all([
//           getDocs(q),
//           getDocs(collection(db, 'subcategories'))
//         ]);

//         // מפה של תמונה + ID לכל פודקאסט, לפי שם הקטגוריה (nameHe)
//         const subCatImageMap = {};
//         const subCatIdMap = {};
//         subCatsSnap.forEach((doc) => {
//           const subData = doc.data();
//           if (subData.nameHe) {
//             subCatImageMap[subData.nameHe] = subData.thumbnailUrl || subData.img || '';
//             subCatIdMap[subData.nameHe] = doc.id;
//           }
//         });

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
//               id: subCatIdMap[category] || null,
//               nameHe: category,
//               hostNameHe: data.hostNameHe || '',
//               img: subCatImageMap[category] || data.thumbnailUrl || '',
//               episodes: [],
//               episodesCount: 0
//             };
//           }

//           map[langKey][category].episodes.push({ id: doc.id, ...data });
//         });

//         Object.keys(map).forEach(lang => {
//           Object.keys(map[lang]).forEach(cat => {
//             map[lang][cat].episodesCount = map[lang][cat].episodes.length;
//           });
//         });

//         const newSections = [
//           { key: 'hebrew', title: t('podcasts_hebrew'), list: Object.values(map.hebrew) },
//           { key: 'yiddish', title: t('podcasts_yiddish'), list: Object.values(map.yiddish) },
//           { key: 'english', title: t('podcasts_english'), list: Object.values(map.english) }
//         ].filter(s => s.list.length > 0);

//         setSections(newSections);

//         try {
//           localStorage.setItem(CACHE_KEY, JSON.stringify(newSections));
//         } catch (storageErr) {
//           console.warn("Could not cache podcasts data:", storageErr);
//         }
//       } catch (err) {
//         console.error("Error fetching podcasts:", err);
//       }
//     };

//     fetchPodcasts();
//   }, [i18n, t]);
//   const handlePodcastClick = (item) => {
//   if (item.id) {
//     navigate(`/podcast/${item.id}`);
//   } else {
//     setPodModalData({ isOpen: true, title: item.nameHe, data: item.episodes });
//   }
// };

//   // const handlePodcastClick = (item) => {
//   //   if (item.id) {
//   //     navigate(`/podcast/${item.id}`);
//   //   } else {
//   //     setPodModalData({ isOpen: true, title: item.nameHe, data: item.episodes });
//   //   }
//   // };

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
//                 <div onClick={() => handlePodcastClick(item)} style={{ cursor: 'pointer' }}>
//                   <PodcastCard item={item} />
//                 </div>
//               )}
//             />
//           </section>
//         ))}
//       </div>

//       <AllContentModal
//   isOpen={podModalData.isOpen}
//   onClose={() => setPodModalData({ ...podModalData, isOpen: false })}
//   title={podModalData.title}
//   data={podModalData.data}
//   onItemClick={handlePodcastClick}
// />
//     </div>
//   );
// }

// export default Podcasts;
















import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Slider from "../JS/Slider";
import { PodcastCard } from "./CardComponents"; 
import AllContentModal from "../JS/AllContentModal";
import "../CSS/Podcasts.css";
import { db } from '../../firebase';
import { collection, getDocs, query, orderBy } from 'firebase/firestore';
import { useTranslation } from 'react-i18next';

const CACHE_KEY = 'podcasts_sections_cache';

function Podcasts() {
  const navigate = useNavigate();
  const [podModalData, setPodModalData] = useState({ isOpen: false, title: '', data: [] });
  const [sections, setSections] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(CACHE_KEY)) || [];
    } catch {
      return [];
    }
  });
  const { t, i18n } = useTranslation();

  useEffect(() => {
    document.documentElement.dir = i18n.language === 'he' ? 'rtl' : 'ltr';
  }, [i18n.language]);

  useEffect(() => {
    const fetchPodcasts = async () => {
      try {
        const vidsRef = collection(db, 'videos');
        const q = query(vidsRef, orderBy('createdAt', 'desc'));

        const [snapshot, subCatsSnap] = await Promise.all([
          getDocs(q),
          getDocs(collection(db, 'subcategories'))
        ]);

        // מפה של תמונה + ID לכל פודקאסט, לפי שם הקטגוריה (nameHe)
        const subCatImageMap = {};
        const subCatIdMap = {};
        const subCatNameEnMap = {};
        subCatsSnap.forEach((doc) => {
          const subData = doc.data();
          if (subData.nameHe) {
            subCatImageMap[subData.nameHe] = subData.thumbnailUrl || subData.img || '';
            subCatIdMap[subData.nameHe] = doc.id;
            subCatNameEnMap[subData.nameHe] = subData.nameEn || '';
          }
        });

        const map = { hebrew: {}, english: {}, yiddish: {} };

        snapshot.forEach((doc) => {
          const data = doc.data();
          if (data.mainCategoryHe !== 'פודקאסטים' || !data.subCategoryHe) return;

          const category = data.subCategoryHe;
          const dbLang = (data.videoLanguage || 'hebrew').trim().toLowerCase();

          let langKey = 'hebrew';
          if (dbLang.includes('yi') || dbLang.includes('yiddish') || dbLang.includes('אידיש')) langKey = 'yiddish';
          else if (dbLang.includes('en') || dbLang.includes('english') || dbLang.includes('אנגלית')) langKey = 'english';

          if (!map[langKey][category]) {
            map[langKey][category] = {
              id: subCatIdMap[category] || null,
              nameHe: category,
              nameEn: subCatNameEnMap[category] || category,
              hostNameHe: data.hostNameHe || '',
              img: subCatImageMap[category] || data.thumbnailUrl || '',
              episodes: [],
              episodesCount: 0
            };
          }

          map[langKey][category].episodes.push({ id: doc.id, ...data });
        });

        Object.keys(map).forEach(lang => {
          Object.keys(map[lang]).forEach(cat => {
            map[lang][cat].episodesCount = map[lang][cat].episodes.length;
          });
        });

        const newSections = [
          { key: 'hebrew', title: t('podcasts_hebrew'), list: Object.values(map.hebrew) },
          { key: 'yiddish', title: t('podcasts_yiddish'), list: Object.values(map.yiddish) },
          { key: 'english', title: t('podcasts_english'), list: Object.values(map.english) }
        ].filter(s => s.list.length > 0);

        setSections(newSections);

        try {
          localStorage.setItem(CACHE_KEY, JSON.stringify(newSections));
        } catch (storageErr) {
          console.warn("Could not cache podcasts data:", storageErr);
        }
      } catch (err) {
        console.error("Error fetching podcasts:", err);
      }
    };

    fetchPodcasts();
  }, [i18n, t]);

  const handlePodcastClick = (item) => {
    if (item.id) {
      navigate(`/podcast/${item.id}`);
    } else {
      setPodModalData({ isOpen: true, title: item.nameHe, data: item.episodes });
    }
  };

  return (
    <div className="podcasts-page-wrapper">
      <div className="podcasts-content-body">
        {sections.map((section) => (
          <section key={section.key} className="podcasts-row">
            <div className="podcasts-row-header" onClick={() => setPodModalData({ isOpen: true, title: section.title, data: section.list })}>
              <h2>{section.title}</h2>
              <span className="show-all-link">{t('view_all')} &gt;</span>
            </div>
            <Slider
  data={section.list} perView={6} gap={12} currentLang={i18n.language}
  renderItem={(item) => (
    <div onClick={() => handlePodcastClick(item)} style={{ cursor: 'pointer' }}>
      <PodcastCard item={item} />
    </div>
  )}
/>
            {/* <Slider
              data={section.list} perView={5} gap={12}
              renderItem={(item) => (
                <div onClick={() => handlePodcastClick(item)} style={{ cursor: 'pointer' }}>
                  <PodcastCard item={item} />
                </div>
              )}
            /> */}
          </section>
        ))}
      </div>

      <AllContentModal
        isOpen={podModalData.isOpen}
        onClose={() => setPodModalData({ ...podModalData, isOpen: false })}
        title={podModalData.title}
        data={podModalData.data}
        onItemClick={handlePodcastClick}
      />
    </div>
  );
}

export default Podcasts;