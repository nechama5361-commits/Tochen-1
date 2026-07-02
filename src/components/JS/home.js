// import React, { useState, useEffect, useRef } from 'react';
// import { getFirestore, collection, query, orderBy, getDocs, doc, getDoc, where, limit } from 'firebase/firestore';
// import { useAuth } from "../JS/AuthProvider";
// import Slider from "../JS/Slider";
// import { PodcastCard, VideoCard, SpecialHorizontalCard, RecentVideoCard} from "./CardComponents";
// import AllContentModal from "../JS/AllContentModal";
// import "../CSS/home.css";
// import VideoPlayer from '../JS/VideoPlayer';
// import { useTranslation } from 'react-i18next';
// import { Link } from 'react-router-dom';

// function Home() {
//   const [sliders, setSliders] = useState(() => JSON.parse(localStorage.getItem('home_sliders_cache')) || []);
//   const [rawVideos, setRawVideos] = useState(() => JSON.parse(localStorage.getItem('home_videos_cache')) || []);
//   const [subCategories, setSubCategories] = useState(() => JSON.parse(localStorage.getItem('home_subcats_cache')) || []);
//   const [recentlyViewed, setRecentlyViewed] = useState([]);
  
//   const [modalOpen, setModalOpen] = useState(false);
//   const [modalTitle, setModalTitle] = useState('');
// const modalDataRef = useRef([]);
// const modalItemClickRef = useRef(null);  const { t, i18n } = useTranslation();
//   const { user } = useAuth();
//   const db = getFirestore();
  
//   const [videoModalOpen, setVideoModalOpen] = useState(false);
//   const [selectedVideo, setSelectedVideo] = useState(null);
//   const [selectedVideoId, setSelectedVideoId] = useState(null);
//   const [isVideoOpen, setIsVideoOpen] = useState(false);
//   const [featuredVideo, setFeaturedVideo] = useState(null);
// const [homeData, setHomeData] = useState(() => 
//   JSON.parse(localStorage.getItem('home_settings_cache')) || null
// ); 
//   const isInitialized = useRef(false);
//   const videoRef = useRef(null);

//   const handleCanPlay = () => {
//     if (videoRef.current && !isInitialized.current) {
//       videoRef.current.currentTime = 20;
//       isInitialized.current = true;
//     }
//   };

//   const handleVideoClick = (video) => {
//     setSelectedVideo(video);
//     setVideoModalOpen(true);
//   };

//   useEffect(() => {
//     window.scrollTo(0, 0);
//     const fetchAllData = async () => {
//       try {
//         // הוסף בתוך ה-try של useEffect של ה-fetch
// const homeSnap = await getDoc(doc(db, 'settings', 'home'));
// if (homeSnap.exists()) {
//   const data = homeSnap.data();
//   setHomeData(data);
//   localStorage.setItem('home_settings_cache', JSON.stringify(data));
// }
//         const [vidsSnap, subCatsSnap, slidersSnap] = await Promise.all([
//           getDocs(collection(db, 'videos')),
//           getDocs(collection(db, 'subcategories')),
//           getDocs(query(collection(db, 'home_sliders'), orderBy('sortOrder', 'asc')))
//         ]);

//         const videos = vidsSnap.docs.map(d => ({ id: d.id, ...d.data() }));
//         const subCats = subCatsSnap.docs.map(d => ({ id: d.id, ...d.data() }));
//         const slidersData = slidersSnap.docs.map(d => ({ id: d.id, ...d.data() })).filter(s => s.isVisible !== false);
        
//         setRawVideos(videos);
//         console.log("דגימת מבנה סרטון:", videos[0]); // זה ידפיס לנו את כל השדות בקונסול
//         setSubCategories(subCats);
//         setSliders(slidersData);

//         localStorage.setItem('home_videos_cache', JSON.stringify(videos));
//         localStorage.setItem('home_subcats_cache', JSON.stringify(subCats));
//         localStorage.setItem('home_sliders_cache', JSON.stringify(slidersData));

//         const featured = videos.find(v => v.isFeatured === true);
//         if(featured) setFeaturedVideo(featured);
//       } catch (e) { console.error("Error fetching data", e); }
//     };
//     fetchAllData();
//   }, [db]);

//   useEffect(() => {
//     if (!user) return;
//     const fetchRecent = async () => {
//       const profileId = localStorage.getItem('activeProfileId');
//       if (profileId) {
//         const snap = await getDoc(doc(db, `users/${user.uid}/profiles/${profileId}`));
//         if (snap.exists()) {
//           const ids = snap.data().recentlyViewed || [];
//           const watched = ids.map(id => rawVideos.find(v => v.id === id)).filter(Boolean);
//           setRecentlyViewed(watched);
//         }
//       }
//     };
//     fetchRecent();
//   }, [user, db, rawVideos]);

//   // const openModal = (title, data) => {
//   //   modalDataRef.current = data;
//   //   setModalTitle(title);
//   //   setModalOpen(true);
//   // };
//   const openModal = (title, data, onItemClick = null) => {
//   modalDataRef.current = data;
//   modalItemClickRef.current = onItemClick;
//   setModalTitle(title);
//   setModalOpen(true);
// };


//   // const renderSlider = (slider) => {
//   //   let data = [];
//   //   let content = null;
//   //   const itemsPerView = 6;

//   //   switch (slider.type) {
//   //     case 'episodes_of_week':
//   //       data = (slider.config?.pinnedVideoIds || []).map(id => rawVideos.find(v => v.id === id)).filter(Boolean);
//   //       content = <Slider data={data} perView={itemsPerView} gap={12} renderItem={(item) => (
//   //         <div onClick={() => handleVideoClick(item)} style={{ cursor: 'pointer' }}>
//   //           <SpecialHorizontalCard item={{ ...item, img: item.thumbnailUrl || item.img }} />
//   //         </div>
//   //       )} />;
//   //       break;
//   //       case 'continue_watching':
//   // data = recentlyViewed;
//   // content = <Slider data={data} perView={itemsPerView} gap={12} renderItem={(item) => (
//   //   <div onClick={() => handleVideoClick(item)} style={{ cursor: 'pointer' }}>
//   //     <SpecialHorizontalCard item={{ ...item, img: item.thumbnailUrl || item.img }} />
//   //   </div>
//   // )} />;
//   // break;
//   const renderSlider = (slider) => {
//     let data = [];
//     let content = null;
//     const itemsPerView = 6;

//     switch (slider.type) {
//       case 'episodes_of_week':
//         data = (slider.config?.pinnedVideoIds || []).map(id => rawVideos.find(v => v.id === id)).filter(Boolean);
//         content = <Slider data={data} perView={5} gap={12} renderItem={(item) => (
//           <div onClick={() => handleVideoClick(item)} style={{ cursor: 'pointer' }}>
//             <SpecialHorizontalCard item={{ ...item, img: item.thumbnailUrl || item.img }} />
//           </div>
//         )} />;
//         break;

//       case 'continue_watching':
//         data = recentlyViewed;
//         content = <Slider data={data} perView={5} gap={12} renderItem={(item) => (
//           <div onClick={() => handleVideoClick(item)} style={{ cursor: 'pointer' }}>
//             <SpecialHorizontalCard item={{ ...item, img: item.thumbnailUrl || item.img }} />
//           </div>
//         )} />;
//         break;

//       // case 'continue_watching':
//       //   data = recentlyViewed;
//       //   content = <Slider data={data} perView={itemsPerView} gap={12} renderItem={(item) => (
//       //     <div onClick={() => handleVideoClick(item)} style={{ cursor: 'pointer' }}>
//       //       <VideoCard item={{ ...item, img: item.thumbnailUrl || item.img }} />
//       //     </div>
//       //   )} />;
//       //   break;

//       case 'custom':
//         data = (slider.config?.videoIds || []).map(id => rawVideos.find(v => v.id === id)).filter(Boolean);
//         content = <Slider data={data} perView={6} gap={12} renderItem={(item) => (
//           <div onClick={() => handleVideoClick(item)} style={{ cursor: 'pointer' }}>
//             <VideoCard item={{ ...item, img: item.thumbnailUrl || item.img }} />
//           </div>
//         )} />;
//         break;
//         case 'subcategory_folders':
//   const subIds = slider.config?.subcategoryIds || [];
//   const mainCatId = slider.config?.mainCategoryId;

//   const categoryFiltered = mainCatId
//     ? subCategories.filter(cat => cat.categoryId === mainCatId)
//     : subCategories;

//   data = subIds.length > 0
//     ? subIds
//         .map(id => categoryFiltered.find(cat => cat.id === id))
//         .filter(Boolean)
//     : categoryFiltered;

//   content = <Slider data={data} perView={6} gap={12} renderItem={(item) => (
//     <div onClick={() => window.location.href = `/podcast/${item.id}`} style={{ cursor: 'pointer' }}>
//       <PodcastCard item={{ ...item, img: item.thumbnailUrl, episodesCount: rawVideos.filter(v => v.subCategoryHe === item.nameHe).length }} />
//     </div>
//   )} />;
//   break;

//       // case 'subcategory_folders':
//       //   const subIds = slider.config?.subcategoryIds || [];
//       //   data = subIds.length > 0 ? subCategories.filter(cat => subIds.includes(cat.id)) : subCategories;
//       //   content = <Slider data={data} perView={6} gap={12} renderItem={(item) => (
//       //     <div onClick={() => window.location.href = `/podcast/${item.id}`} style={{ cursor: 'pointer' }}>
//       //       <PodcastCard item={{ ...item, img: item.thumbnailUrl, episodesCount: rawVideos.filter(v => v.subCategoryHe === item.nameHe).length }} />
//       //     </div>
//       //   )} />;
//       //   break;
      
//      case 'coming_soon':
//         // כאן הקסם: אנחנו מסננים את כל הוידאו שקיימים אצלנו (rawVideos) 
//         // ומחפשים רק את אלו שהשדה comingSoon שלהם הוא true
//         data = rawVideos.filter(v => v.comingSoon === true);
        
//         content = <Slider data={data} perView={itemsPerView} gap={12} renderItem={(item) => (
//           <div onClick={() => handleVideoClick(item)} style={{ cursor: 'pointer' }}>
//             <SpecialHorizontalCard item={{ ...item, img: item.thumbnailUrl || item.img }} />
//           </div>
//         )} />;
//         break;

//       default:
//         // ברירת מחדל חכמה: אם יש לו IDs, נציג אותם. 
//         const defaultIds = slider.config?.videoIds || slider.config?.pinnedVideoIds || [];
//         data = defaultIds.map(id => rawVideos.find(v => v.id === id)).filter(Boolean);
//         content = <Slider data={data} perView={itemsPerView} gap={12} renderItem={(item) => (
//           <div onClick={() => handleVideoClick(item)} style={{ cursor: 'pointer' }}>
//             <SpecialHorizontalCard item={{ ...item, img: item.thumbnailUrl || item.img }} />
//           </div>
//         )} />;
//         break;
//     }

//     // לוגיקה סופית: אם יש נתונים - מציגים. אם אין - לא מציגים (מונע שגיאות).
//     // אם את רוצה לראות את הכותרת גם כשהוא ריק, תורידי את ה-&& data.length > 0
//     return (
//       <section className="slider-section">
//         <div className="slider-header-wrapper" onClick={() => openModal(slider.nameHe, data, slider.type !== 'subcategory_folders' ? handleVideoClick : null)}>
//         {/* <div className="slider-header-wrapper" onClick={() => openModal(slider.nameHe, data)}> */}
//           {/* <h2 className="slider-title">{slider.nameHe}</h2> */}
//           <h2 className="slider-title">{i18n.language === 'en' ? (slider.nameEn || slider.nameHe) : slider.nameHe}</h2>
//           {data.length > 0 && (
//   <span className="show-all-link">
//     {t('view_all')} {i18n.language === 'en' ? '>' : '>'}
//     {/* {t('view_all')} {i18n.language === 'en' ? '>' : '<'} */}
//   </span>
// )}

//           {/* {data.length > 0 && <span className="show-all-link">הצג הכל &gt;</span>} */}
//         </div>
        
//         {data.length > 0 ? (
//           content
//         ) : (
//           <div className="empty-slider-msg" style={{ padding: '20px', color: '#888', textAlign: 'center' }}>
//             {slider.type === 'coming_soon' ? 'תוכן חדש בדרך...' : 'אין תוכן זמין כרגע'}
//           </div>
//         )}
//       </section>
//     );
//   };
//   // בתוך ה-return של Home, לפני ה-div של home-wrapper
//   console.log("Current sliders array:", sliders);

//   return (
//     <div className="home-wrapper">
//       <section className="hero-section">
//         {featuredVideo ? (
//           <video ref={videoRef} className="hero-video" src={featuredVideo.videoUrl} autoPlay muted loop playsInline onCanPlay={handleCanPlay} />
//         ) : (
//           <div className="hero-placeholder" />
//         )}
//         <div className="hero-overlay">
//           <div className="hero-content">
//             <div className="hero-content-inner">
//           <div className="hero-buttons">
//   <button className="hero-play-pill" onClick={() => featuredVideo && handleVideoClick(featuredVideo)}>
//     <span className="hero-play-circle">▶</span>
//     <span className="hero-play-text">מומלץ לצפייה</span>
//   </button>
// </div>
// {featuredVideo && (
//   <h2 className="hero-video-title">
//     {i18n.language === 'en' ? featuredVideo.titleEn : featuredVideo.titleHe}
//   </h2>
// )}
//            </div>
//           </div>
//         </div>
//       </section>

//       <div className="main-content-area">
//         {sliders.map(s => <div key={s.id}>{renderSlider(s)}</div>)}
//       </div>
//       <AllContentModal isOpen={modalOpen} onClose={() => setModalOpen(false)} title={modalTitle} data={modalDataRef.current} onItemClick={modalItemClickRef.current} />

//       {/* <AllContentModal isOpen={modalOpen} onClose={() => setModalOpen(false)} title={modalTitle} data={modalDataRef.current} /> */}
      
//       {videoModalOpen && selectedVideo && (
//         <div className="video-player-modal-container">
//           <div className="video-player-wrapper">
//             <button className="close-video-btn" onClick={() => setVideoModalOpen(false)}>✕</button>
//             <VideoPlayer url={selectedVideo.videoUrl} title={selectedVideo.titleHe} videoId={selectedVideo.id} onClose={() => setVideoModalOpen(false)} />
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// export default Home;


















 import React, { useState, useEffect, useRef } from 'react';
import { getFirestore, collection, query, orderBy, getDocs, doc, getDoc, where, limit } from 'firebase/firestore';
import { useAuth } from "../JS/AuthProvider";
import Slider from "../JS/Slider";
import { PodcastCard, VideoCard, SpecialHorizontalCard, RecentVideoCard} from "./CardComponents";
import AllContentModal from "../JS/AllContentModal";
import "../CSS/home.css";
import VideoPlayer from '../JS/VideoPlayer';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';

function Home() {
  const [sliders, setSliders] = useState(() => JSON.parse(localStorage.getItem('home_sliders_cache')) || []);
  const [rawVideos, setRawVideos] = useState(() => JSON.parse(localStorage.getItem('home_videos_cache')) || []);
  const [subCategories, setSubCategories] = useState(() => JSON.parse(localStorage.getItem('home_subcats_cache')) || []);
  const [recentlyViewed, setRecentlyViewed] = useState([]);

  const [modalOpen, setModalOpen] = useState(false);
  const [modalTitle, setModalTitle] = useState('');
  const modalDataRef = useRef([]);
  const modalItemClickRef = useRef(null);
  const { t, i18n } = useTranslation();
  const { user } = useAuth();
  const db = getFirestore();

  const [videoModalOpen, setVideoModalOpen] = useState(false);
  const [selectedVideo, setSelectedVideo] = useState(null);
  const [selectedVideoId, setSelectedVideoId] = useState(null);
  const [isVideoOpen, setIsVideoOpen] = useState(false);
  const [featuredVideo, setFeaturedVideo] = useState(() =>
    JSON.parse(localStorage.getItem('home_featured_cache')) || null
  );
  const [homeData, setHomeData] = useState(() =>
    JSON.parse(localStorage.getItem('home_settings_cache')) || null
  );
  const isInitialized = useRef(false);
  const videoRef = useRef(null);

  const handleCanPlay = () => {
    if (videoRef.current && !isInitialized.current) {
      videoRef.current.currentTime = 30;
      isInitialized.current = true;
    }
  };

  const handleVideoClick = (video) => {
    setSelectedVideo(video);
    setVideoModalOpen(true);
  };

  // --- 1. שאילתה דחופה ונפרדת: הסרטון המומלץ (Hero) + הגדרות הבית ---
  // רץ ראשון, מיידית, בלי לחכות לכל אוסף ה-videos הכבד
  useEffect(() => {
    window.scrollTo(0, 0);

    const fetchFeaturedAndSettings = async () => {
      try {
        const featuredQuery = query(
          collection(db, 'videos'),
          where('isFeatured', '==', true),
          limit(1)
        );

        const [featuredSnap, homeSnap] = await Promise.all([
          getDocs(featuredQuery),
          getDoc(doc(db, 'settings', 'home'))
        ]);

        if (!featuredSnap.empty) {
          const featuredDoc = { id: featuredSnap.docs[0].id, ...featuredSnap.docs[0].data() };
          setFeaturedVideo(featuredDoc);
          localStorage.setItem('home_featured_cache', JSON.stringify(featuredDoc));
        }

        if (homeSnap.exists()) {
          const data = homeSnap.data();
          setHomeData(data);
          localStorage.setItem('home_settings_cache', JSON.stringify(data));
        }
      } catch (e) {
        console.error("Error fetching featured video / home settings", e);
      }
    };

    fetchFeaturedAndSettings();
  }, [db]);

  // --- 2. שאילתה דחופה ונפרדת: הסליידרים (הכותרות) ---
  // רץ מיידית ובמקביל, כדי שהכותרות יופיעו בלי לחכות ל-videos
  useEffect(() => {
    const fetchSliders = async () => {
      try {
        const slidersSnap = await getDocs(
          query(collection(db, 'home_sliders'), orderBy('sortOrder', 'asc'))
        );
        const slidersData = slidersSnap.docs
          .map(d => ({ id: d.id, ...d.data() }))
          .filter(s => s.isVisible !== false);

        setSliders(slidersData);
        localStorage.setItem('home_sliders_cache', JSON.stringify(slidersData));
      } catch (e) {
        console.error("Error fetching sliders", e);
      }
    };

    fetchSliders();
  }, [db]);

  // --- 3. שאילתה כבדה יותר: כל ה-videos וה-subcategories (לתוכן בתוך הסליידרים) ---
  useEffect(() => {
    const fetchVideosAndSubcats = async () => {
      try {
        const [vidsSnap, subCatsSnap] = await Promise.all([
          getDocs(collection(db, 'videos')),
          getDocs(collection(db, 'subcategories'))
        ]);

        const videos = vidsSnap.docs.map(d => ({ id: d.id, ...d.data() }));
        const subCats = subCatsSnap.docs.map(d => ({ id: d.id, ...d.data() }));

        setRawVideos(videos);
        setSubCategories(subCats);

        localStorage.setItem('home_videos_cache', JSON.stringify(videos));
        localStorage.setItem('home_subcats_cache', JSON.stringify(subCats));

        // גיבוי: אם משום מה לא נמצא featured בשאילתה הממוקדת, ננסה מתוך הרשימה המלאה
        setFeaturedVideo(prev => {
          if (prev) return prev;
          const featured = videos.find(v => v.isFeatured === true);
          if (featured) {
            localStorage.setItem('home_featured_cache', JSON.stringify(featured));
            return featured;
          }
          return prev;
        });
      } catch (e) {
        console.error("Error fetching videos/subcategories", e);
      }
    };

    fetchVideosAndSubcats();
  }, [db]);

  // --- 4. המשך צפייה: שליפה ישירה לפי ID, לא תלוי ב-rawVideos ---
  useEffect(() => {
    if (!user) return;
    const fetchRecent = async () => {
      try {
        const profileId = localStorage.getItem('activeProfileId');
        if (!profileId) return;

        const snap = await getDoc(doc(db, `users/${user.uid}/profiles/${profileId}`));
        if (!snap.exists()) return;

        const ids = (snap.data().recentlyViewed || []).slice(0, 10);
        if (ids.length === 0) {
          setRecentlyViewed([]);
          return;
        }

        const docs = await Promise.all(
          ids.map(id => getDoc(doc(db, 'videos', id)))
        );
        const watched = docs
          .filter(d => d.exists())
          .map(d => ({ id: d.id, ...d.data() }));

        setRecentlyViewed(watched);
      } catch (e) {
        console.error("Error fetching recently viewed", e);
      }
    };
    fetchRecent();
  }, [user, db]);

  const openModal = (title, data, onItemClick = null) => {
    modalDataRef.current = data;
    modalItemClickRef.current = onItemClick;
    setModalTitle(title);
    setModalOpen(true);
  };

  const renderSlider = (slider) => {
    let data = [];
    let content = null;
    const itemsPerView = 6;

    switch (slider.type) {
      case 'episodes_of_week':
        data = (slider.config?.pinnedVideoIds || []).map(id => rawVideos.find(v => v.id === id)).filter(Boolean);
        content = <Slider data={data} perView={5} gap={12} currentLang={i18n.language} renderItem={(item) => (
        // content = <Slider data={data} perView={5} gap={12} renderItem={(item) => (
          <div onClick={() => handleVideoClick(item)} style={{ cursor: 'pointer' }}>
            <SpecialHorizontalCard item={{ ...item, img: item.thumbnailUrl || item.img }} />
          </div>
        )} />;
        break;

      case 'continue_watching':
        data = recentlyViewed;
        // content = <Slider data={data} perView={5} gap={12} renderItem={(item) => (
          content = <Slider data={data} perView={5} gap={12} currentLang={i18n.language} renderItem={(item) => (
          <div onClick={() => handleVideoClick(item)} style={{ cursor: 'pointer' }}>
            <SpecialHorizontalCard item={{ ...item, img: item.thumbnailUrl || item.img }} />
          </div>
        )} />;
        break;

      case 'custom':
        data = (slider.config?.videoIds || []).map(id => rawVideos.find(v => v.id === id)).filter(Boolean);
        content = <Slider data={data} perView={6} gap={12} currentLang={i18n.language} renderItem={(item) => (
        // content = <Slider data={data} perView={6} gap={12} renderItem={(item) => (
          <div onClick={() => handleVideoClick(item)} style={{ cursor: 'pointer' }}>
            <VideoCard item={{ ...item, img: item.thumbnailUrl || item.img }} />
          </div>
        )} />;
        break;

      case 'subcategory_folders':
        const subIds = slider.config?.subcategoryIds || [];
        const mainCatId = slider.config?.mainCategoryId;

        const categoryFiltered = mainCatId
          ? subCategories.filter(cat => cat.categoryId === mainCatId)
          : subCategories;

        data = subIds.length > 0
          ? subIds
              .map(id => categoryFiltered.find(cat => cat.id === id))
              .filter(Boolean)
          : categoryFiltered;

        // content = <Slider data={data} perView={6} gap={12} renderItem={(item) => (
          content = <Slider data={data} perView={6} gap={12} currentLang={i18n.language} renderItem={(item) => (
          <div onClick={() => window.location.href = `/podcast/${item.id}`} style={{ cursor: 'pointer' }}>
            <PodcastCard item={{ ...item, img: item.thumbnailUrl, episodesCount: rawVideos.filter(v => v.subCategoryHe === item.nameHe).length }} />
          </div>
        )} />;
        break;

      case 'coming_soon':
        data = rawVideos.filter(v => v.comingSoon === true);

        // content = <Slider data={data} perView={itemsPerView} gap={12} renderItem={(item) => (
          content = <Slider data={data} perView={itemsPerView} gap={12} currentLang={i18n.language} renderItem={(item) => (
          <div onClick={() => handleVideoClick(item)} style={{ cursor: 'pointer' }}>
            <SpecialHorizontalCard item={{ ...item, img: item.thumbnailUrl || item.img }} />
          </div>
        )} />;
        break;

      default:
        const defaultIds = slider.config?.videoIds || slider.config?.pinnedVideoIds || [];
        data = defaultIds.map(id => rawVideos.find(v => v.id === id)).filter(Boolean);
        content = <Slider data={data} perView={itemsPerView} gap={12} currentLang={i18n.language} renderItem={(item) => (
          <div onClick={() => handleVideoClick(item)} style={{ cursor: 'pointer' }}>
            <SpecialHorizontalCard item={{ ...item, img: item.thumbnailUrl || item.img }} />
          </div>
        )} />;
        break;
    }

    return (
      <section className="slider-section">
        <div className="slider-header-wrapper" onClick={() => openModal(i18n.language === 'en' ? (slider.nameEn || slider.nameHe) : slider.nameHe, data, slider.type !== 'subcategory_folders' ? handleVideoClick : null)}>
        {/* <div className="slider-header-wrapper" onClick={() => openModal(slider.nameHe, data, slider.type !== 'subcategory_folders' ? handleVideoClick : null)}> */}
          <h2 className="slider-title">{i18n.language === 'en' ? (slider.nameEn || slider.nameHe) : slider.nameHe}</h2>
          {data.length > 0 && (
            <span className="show-all-link">
              {t('view_all')} {i18n.language === 'en' ? '>' : '>'}
            </span>
          )}
        </div>

        {data.length > 0 ? (
          content
        ) : (
          <div className="empty-slider-msg" style={{ padding: '20px', color: '#888', textAlign: 'center' }}>
            {slider.type === 'coming_soon' ? t('coming_soon_message') : t('no_content_available')}
            {/* {slider.type === 'coming_soon' ? 'תוכן חדש בדרך...' : 'אין תוכן זמין כרגע'} */}
          </div>
        )}
      </section>
    );
  };

  return (
    <div className="home-wrapper">
      <section className="hero-section">
        {featuredVideo ? (
          <video
            ref={videoRef}
            className="hero-video"
            src={featuredVideo.videoUrl}
            preload="auto"
            fetchpriority="high"
            autoPlay
            muted
            loop
            playsInline
            onCanPlay={handleCanPlay}
          />
        ) : (
          <div className="hero-placeholder" />
        )}
        <div className="hero-overlay">
          <div className="hero-content">
            <div className="hero-content-inner">
              <div className="hero-buttons">
                <button className="hero-play-pill" onClick={() => featuredVideo && handleVideoClick(featuredVideo)}>
                  <span className="hero-play-circle">▶</span>
                  <span className="hero-play-text">
  {i18n.language === 'en'
    ? (homeData?.recommendedBubbleTextEn || 'Watch now')
    : (homeData?.recommendedBubbleTextHe || 'מומלץ לצפייה')}
</span>
                </button>
              </div>
              {featuredVideo && (
                <h2 className="hero-video-title">
                  {i18n.language === 'en' ? featuredVideo.titleEn : featuredVideo.titleHe}
                </h2>
              )}
            </div>
          </div>
        </div>
      </section>

      <div className="main-content-area">
        {sliders.map(s => <div key={s.id}>{renderSlider(s)}</div>)}
      </div>

      <AllContentModal isOpen={modalOpen} onClose={() => setModalOpen(false)} title={modalTitle} data={modalDataRef.current} onItemClick={modalItemClickRef.current} />

      {videoModalOpen && selectedVideo && (
        <div className="video-player-modal-container">
          <div className="video-player-wrapper">
            <button className="close-video-btn" onClick={() => setVideoModalOpen(false)}>✕</button>
            <VideoPlayer url={selectedVideo.videoUrl} title={selectedVideo.titleHe} videoId={selectedVideo.id} onClose={() => setVideoModalOpen(false)} />
          </div>
        </div>
      )}
    </div>
  );
}

export default Home;