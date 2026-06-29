


// import React, { useState, useEffect, useRef } from 'react';
// import { getFirestore, collection, query, orderBy, getDocs, doc, getDoc, where, limit } from 'firebase/firestore';
// // import { getFirestore, collection, query, orderBy, getDocs, doc, getDoc } from 'firebase/firestore';
// import { useAuth } from "../JS/AuthProvider";
// import Slider from "../JS/Slider";
// import { PodcastCard, VideoCard, SpecialHorizontalCard } from "./CardComponents";
// import AllContentModal from "../JS/AllContentModal";
// import "../CSS/home.css";
// import VideoPlayer from '../JS/VideoPlayer';
// import { useTranslation } from 'react-i18next';
// import { Link } from 'react-router-dom'; // וודא שזה מיובא למעלה

// function Home() {
//   const [sliders, setSliders] = useState(() => JSON.parse(localStorage.getItem('home_sliders_cache')) || []);
//   const [rawVideos, setRawVideos] = useState(() => JSON.parse(localStorage.getItem('home_videos_cache')) || []);
//   const [subCategories, setSubCategories] = useState(() => JSON.parse(localStorage.getItem('home_subcats_cache')) || []);
//   const [recentlyViewed, setRecentlyViewed] = useState([]);
  
//   const [modalOpen, setModalOpen] = useState(false);
//   const [modalTitle, setModalTitle] = useState('');
//   const modalDataRef = useRef([]);
//   const { t, i18n } = useTranslation();
//   const currentLang = i18n.language;
//   const { user } = useAuth();
//   const db = getFirestore();
//   // הוסף למעלה ליד שאר ה-useState
// const [videoModalOpen, setVideoModalOpen] = useState(false);
// const [selectedVideo, setSelectedVideo] = useState(null);
// const [selectedVideoId, setSelectedVideoId] = useState(null);
//   const [isVideoOpen, setIsVideoOpen] = useState(false);
//   const [featuredVideo, setFeaturedVideo] = useState(null);
//   // הוסף useRef חדש למעלה בתוך הקומפוננטה
// const isInitialized = useRef(false);
// const videoRef = useRef(null);

// const handleCanPlay = () => {
//   if (videoRef.current && !isInitialized.current) {
//     videoRef.current.currentTime = 30;
//     isInitialized.current = true; // מבטיח שזה יקרה רק פעם אחת
//   }
// };
// //   const videoRef = useRef(null);

// // // פונקציה שנקראת ברגע שהווידאו מסיים להיטען
// // const handleMetadataLoaded = () => {
// //   if (videoRef.current) {
// //     videoRef.current.currentTime = 30; // כאן אתה קובע את השנייה
// //   }
// // };

// // פונקציית עזר לפתיחת הווידאו
// const handleVideoClick = (video) => {
//   setSelectedVideo(video);
//   setVideoModalOpen(true);
// };

// //   useEffect(() => {
// //     window.scrollTo(0, 0);
// //     // בתוך ה-useEffect
// // const fetchAllData = async () => {
// //   try {
// //     // 1. שאילתה נפרדת לסרטון ה-Featured (רק מה שצריך)
// //     const featuredQuery = query(collection(db, 'videos'), where('isFeatured', '==', true), limit(1));
// //     const featuredSnap = await getDocs(featuredQuery);
    
// //     // 2. שאילתה לשאר הסרטונים (בלי הסינון)
// //     const vidsSnap = await getDocs(collection(db, 'videos'));
// //     const subCatsSnap = await getDocs(collection(db, 'subcategories'));
// //     const slidersSnap = await getDocs(query(collection(db, 'home_sliders'), orderBy('sortOrder', 'asc')));

// //     // עיבוד הנתונים
// //     const videos = vidsSnap.docs.map(d => ({ id: d.id, ...d.data() }));
    
// //     // שליפת הנתון מהשאילתה הממוקדת
// //     if (!featuredSnap.empty) {
// //         setFeaturedVideo({ id: featuredSnap.docs[0].id, ...featuredSnap.docs[0].data() });
// //     }

// //     // ... המשך שמירה ל-localStorage ו-setStates כפי שעשית
// //   } catch (e) { 
// //     console.error("Error fetching data", e); 
// //   }
// // };

// // //     const fetchAllData = async () => {
// // //       try {
// // //         const [vidsSnap, subCatsSnap, slidersSnap] = await Promise.all([
// // //           getDocs(collection(db, 'videos')),
// // //           getDocs(collection(db, 'subcategories')),
// // //           getDocs(query(collection(db, 'home_sliders'), orderBy('sortOrder', 'asc')))
// // //         ]);

// // //         const videos = vidsSnap.docs.map(d => ({ id: d.id, ...d.data() }));
// // //         const subCats = subCatsSnap.docs.map(d => ({ id: d.id, ...d.data() }));
// // //         const slidersData = slidersSnap.docs.map(d => ({ id: d.id, ...d.data() })).filter(s => s.isVisible);
        

// // //         localStorage.setItem('home_videos_cache', JSON.stringify(videos));
// // //         localStorage.setItem('home_subcats_cache', JSON.stringify(subCats));
// // //         localStorage.setItem('home_sliders_cache', JSON.stringify(slidersData));

// // //         setRawVideos(videos);
// // //         setSubCategories(subCats);
// // //         setSliders(slidersData);
// // //         // אחרי setRawVideos(videos);
// // // const featured = videos.find(v => v.isFeatured === true);
// // // setFeaturedVideo(featured);
// // //       } catch (e) { console.error("Error fetching data", e); }
// // //     };
// //     fetchAllData();
// //   }, [db]);
// useEffect(() => {
//     window.scrollTo(0, 0);

//     const fetchAllData = async () => {
//       try {
//         const [vidsSnap, subCatsSnap, slidersSnap] = await Promise.all([
//           getDocs(collection(db, 'videos')),
//           getDocs(collection(db, 'subcategories')),
//           getDocs(query(collection(db, 'home_sliders'), orderBy('sortOrder', 'asc')))
//         ]);

//         const videos = vidsSnap.docs.map(d => ({ id: d.id, ...d.data() }));
//         const subCats = subCatsSnap.docs.map(d => ({ id: d.id, ...d.data() }));
//         // סינון סליידרים גלויים בלבד
//         const slidersData = slidersSnap.docs.map(d => ({ id: d.id, ...d.data() })).filter(s => s.isVisible !== false);

//         // עדכון כל הסטייטים
//         setRawVideos(videos);
//         setSubCategories(subCats);
//         setSliders(slidersData);

//         // עדכון ה-Featured בנפרד
//         const featured = videos.find(v => v.isFeatured === true);
//         if (featured) setFeaturedVideo(featured);

//         // שמירה ל-Cache
//         localStorage.setItem('home_videos_cache', JSON.stringify(videos));
//         localStorage.setItem('home_subcats_cache', JSON.stringify(subCats));
//         localStorage.setItem('home_sliders_cache', JSON.stringify(slidersData));

//         console.log("Data fetched successfully. Sliders count:", slidersData.length);
//       } catch (e) { 
//         console.error("Error fetching data from Firebase:", e); 
//       }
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

//   const openModal = (title, data) => {
//     modalDataRef.current = data;
//     setModalTitle(title);
//     setModalOpen(true);
//   };
//   const handleVideoCardClick = (e, item) => {
//     e.preventDefault();
//     e.stopPropagation(); 
//     if (item.videoUrl) {
//       setSelectedVideoId(item.id); // 👈 כאן מוסיפים
//       setSelectedVideo(item.videoUrl);
//       setIsVideoOpen(true);
//     }
//   };

//   // const renderSlider = (slider) => {
//   //   let data = [];
//   //   let content;
//   //   let itemsPerView;

//   //   switch (slider.type) {
//   //     case 'episodes_of_week':
//   // itemsPerView = 6;
//   // data = (slider.config?.pinnedVideoIds || []).map(id => rawVideos.find(v => v.id === id)).filter(Boolean);
//   // content = <Slider data={data} perView={itemsPerView} gap={12} renderItem={(item) => (
//   //   <div onClick={() => handleVideoClick(item)} style={{ cursor: 'pointer' }}>
//   //     {/* כאן העברנו את האייטם כפי שהוא, עם השדות הרלוונטיים */}
//   //     <SpecialHorizontalCard item={{ ...item, img: item.thumbnailUrl || item.img }} />
//   //   </div>
//   // )} />;
//   // break;

//   //     case 'continue_watching':
//   //       itemsPerView = 6;
//   //       data = recentlyViewed;
//   //       content = <Slider data={data} perView={itemsPerView} gap={12} renderItem={(item) => (
//   //         <div onClick={() => handleVideoClick(item)} style={{ cursor: 'pointer' }}>
//   //           <VideoCard item={{ ...item, img: item.thumbnailUrl || item.img }} />
//   //         </div>
//   //       )} />;
//   //       break;

//   //     case 'custom':
//   //       itemsPerView = 8;
//   //       data = (slider.config?.videoIds || []).map(id => rawVideos.find(v => v.id === id)).filter(Boolean);
//   //       content = <Slider data={data} perView={itemsPerView} gap={12} renderItem={(item) => (
//   //         <div onClick={() => handleVideoClick(item)} style={{ cursor: 'pointer' }}>
//   //           <VideoCard item={{ ...item, img: item.thumbnailUrl || item.img }} />
//   //         </div>
//   //       )} />;
//   //       break;

//   //     case 'subcategory_folders':
//   //       itemsPerView = 8;
//   //       const ids = slider.config?.subcategoryIds || [];
//   //       data = ids.length > 0 ? subCategories.filter(cat => ids.includes(cat.id)) : subCategories;
//   //       content = <Slider data={data} perView={itemsPerView} gap={12} renderItem={(item) => (
         
//   //         <a href={`/podcast/${item.id}`} style={{ textDecoration: 'none' }}>
//   //         {/* // <a href={`/podcast/${encodeURIComponent(item.nameHe)}`} style={{ textDecoration: 'none' }}> */}
//   //           <PodcastCard item={{ ...item, img: item.thumbnailUrl, episodesCount: rawVideos.filter(v => v.subCategoryHe === item.nameHe).length }} />
//   //         </a>
//   //       )} />;
//   //       break;
      
//   //     default: return null;
//   //   }

//   //   return data.length > 0 ? (
//   //     <section className="slider-section">
//   //       <div className="slider-header-wrapper" onClick={() => openModal(slider.nameHe, data)}>
//   //         <h2 className="slider-title">{slider.nameHe}</h2>
//   //         <span className="show-all-link">הצג הכל &gt;</span>
//   //       </div>
//   //       {content}
//   //     </section>
//   //   ) : null;
//   // };
//   const renderSlider = (slider) => {
//     let data = [];
//     let content = null;
//     let itemsPerView = 6;

//     console.log("Rendering slider:", slider.nameHe, "Type:", slider.type);

//     switch (slider.type) {
//       case 'episodes_of_week':
//         itemsPerView = 6;
//         data = (slider.config?.pinnedVideoIds || []).map(id => rawVideos.find(v => v.id === id)).filter(Boolean);
//         content = <Slider data={data} perView={itemsPerView} gap={12} renderItem={(item) => (
//           <div onClick={() => handleVideoClick(item)} style={{ cursor: 'pointer' }}>
//             <SpecialHorizontalCard item={{ ...item, img: item.thumbnailUrl || item.img }} />
//           </div>
//         )} />;
//         break;

//       case 'continue_watching':
//         itemsPerView = 6;
//         data = recentlyViewed;
//         content = <Slider data={data} perView={itemsPerView} gap={12} renderItem={(item) => (
//           <div onClick={() => handleVideoClick(item)} style={{ cursor: 'pointer' }}>
//             <VideoCard item={{ ...item, img: item.thumbnailUrl || item.img }} />
//           </div>
//         )} />;
//         break;

//       case 'custom':
//         itemsPerView = 8;
//         data = (slider.config?.videoIds || []).map(id => rawVideos.find(v => v.id === id)).filter(Boolean);
//         content = <Slider data={data} perView={itemsPerView} gap={12} renderItem={(item) => (
//           <div onClick={() => handleVideoClick(item)} style={{ cursor: 'pointer' }}>
//             <VideoCard item={{ ...item, img: item.thumbnailUrl || item.img }} />
//           </div>
//         )} />;
//         break;

//       case 'subcategory_folders':
//         itemsPerView = 8;
//         const ids = slider.config?.subcategoryIds || [];
//         data = ids.length > 0 ? subCategories.filter(cat => ids.includes(cat.id)) : subCategories;
//         content = <Slider data={data} perView={itemsPerView} gap={12} renderItem={(item) => (
//           <a href={`/podcast/${item.id}`} style={{ textDecoration: 'none' }}>
//             <PodcastCard item={{ ...item, img: item.thumbnailUrl, episodesCount: rawVideos.filter(v => v.subCategoryHe === item.nameHe).length }} />
//           </a>
//         )} />;
//         break;
      
//       default:
//         // כאן אנחנו מטפלים בסליידרים חדשים
//         itemsPerView = 6;
//         const idsDefault = slider.config?.videoIds || slider.config?.pinnedVideoIds || [];
//         data = idsDefault.map(id => rawVideos.find(v => v.id === id)).filter(Boolean);
//         content = <Slider data={data} perView={itemsPerView} gap={12} renderItem={(item) => (
//           <div onClick={() => handleVideoClick(item)} style={{ cursor: 'pointer' }}>
//             <SpecialHorizontalCard item={{ ...item, img: item.thumbnailUrl || item.img }} />
//           </div>
//         )} />;
//         break;
//     }

//     if (!data || data.length === 0) {
//         console.log("No data for slider:", slider.nameHe);
//         return null;
//     }

//     return (
//       <section className="slider-section">
//         <div className="slider-header-wrapper" onClick={() => openModal(slider.nameHe, data)}>
//           <h2 className="slider-title">{slider.nameHe}</h2>
//           <span className="show-all-link">הצג הכל &gt;</span>
//         </div>
//         {content}
//       </section>
//     );
//   };
  
//   return (
//     <div className="home-wrapper">
//       <section className="hero-section">
//         {featuredVideo ? (
//           <video 
//   ref={videoRef} // וודא שחיברת את ה-ref
//   className="hero-video"
//   src={featuredVideo.videoUrl} 
//   autoPlay 
//   muted 
//   loop 
//   playsInline
//   onCanPlay={handleCanPlay} // החלפה ל-onCanPlay
// />
          
//     // <video 
//     //   className="hero-video"
//     //   src={featuredVideo.videoUrl} 
//     //   autoPlay muted loop playsInline
//     //   onLoadedMetadata={handleMetadataLoaded} // כאן אנחנו תופסים את רגע הטעינה
//     // />
//   ) : (
//     // תמונה או וידאו ברירת מחדל אם אין סרטון Featured
//     <div className="hero-placeholder" />
//   )}
//         {/* <video 
//           className="hero-video"
//           src="https://vz-a6794448-29d.b-cdn.net/16d6be8d-ef05-4b4d-a5bf-ea82ac9028bc/playlist.m3u8#t=20"
//           autoPlay muted loop playsInline
//         /> */}
//         <div className="hero-overlay">
//           <div className="hero-content">
//             <div className="hero-content-inner">
//             <h1>{t('hachef_title')}</h1>
//             <p className='p'>{t('hachef_des')}</p>
//             <div className="hero-buttons">
//              <button 
//   className="hero-button-grow" 
//   style={{ cursor: 'pointer' }} 
//   onClick={() => handleVideoClick({ 
//     id: '77c1e38b-bd46-4707-a633-5e555877f49f', 
//     videoUrl: featuredVideo.videoUrl, // ✅ תשתמש במשתנה! ,
//     titleHe: 'הוויכוח'
//   })}
// >
//   {t('view_now')}
// </button>
//            </div>
//           </div>
//             {/* תוכן ה-Hero כאן */}
//           </div>
//         </div>
//       </section>

//       <div className="main-content-area">
//         {sliders.map(s => <div key={s.id}>{renderSlider(s)}</div>)}
//       </div>

//       {/* מודל להצגת כל הפריטים */}
//       <AllContentModal 
//         isOpen={modalOpen} 
//         onClose={() => setModalOpen(false)} 
//         title={modalTitle} 
//         data={modalDataRef.current} 
//       />

//      {/* מודל להצגת וידאו בודד */}
//      {/* מודל להצגת וידאו בודד */}
// {videoModalOpen && selectedVideo && (
//   <div className="video-player-modal-container">
//     <div className="video-player-wrapper">
//       <button className="close-video-btn" onClick={() => setVideoModalOpen(false)}>✕</button>
//       <VideoPlayer 
//         url={selectedVideo.videoUrl} 
//         title={selectedVideo.titleHe}
//         videoId={selectedVideo.id}
//         onClose={() => setVideoModalOpen(false)} 
//       />
//     </div>
//   </div>
// )}
      
//     </div>
//   );

//   // return (
//   //   <div className="home-wrapper">
//   //     <section className="hero-section">
//   //       <video 
//   //         className="hero-video"
//   //         src="https://vz-a6794448-29d.b-cdn.net/77c1e38b-bd46-4707-a633-5e555877f49f/playlist.m3u8#t=55"
//   //         autoPlay muted loop playsInline
//   //       />
//   //       <div className="hero-overlay">
//   //         <div className="hero-content">
//   //           {/* <h1>עתיקות</h1>
//   //           <p>תיאור קצר ומזמין על הסרטון המוצג כאן</p>
//   //           <button className="hero-button">צפה עכשיו</button> */}
//   //         </div>
//   //       </div>
//   //     </section>

//   //     <div className="main-content-area">
//   //       {sliders.map(s => <div key={s.id}>{renderSlider(s)}</div>)}
//   //     </div>

//   //     <AllContentModal isOpen={modalOpen} onClose={() => setModalOpen(false)} title={modalTitle} data={modalDataRef.current} />
//   //   </div>
//   // );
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
  const { t, i18n } = useTranslation();
  const { user } = useAuth();
  const db = getFirestore();
  
  const [videoModalOpen, setVideoModalOpen] = useState(false);
  const [selectedVideo, setSelectedVideo] = useState(null);
  const [selectedVideoId, setSelectedVideoId] = useState(null);
  const [isVideoOpen, setIsVideoOpen] = useState(false);
  const [featuredVideo, setFeaturedVideo] = useState(null);
  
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

  useEffect(() => {
    window.scrollTo(0, 0);
    const fetchAllData = async () => {
      try {
        const [vidsSnap, subCatsSnap, slidersSnap] = await Promise.all([
          getDocs(collection(db, 'videos')),
          getDocs(collection(db, 'subcategories')),
          getDocs(query(collection(db, 'home_sliders'), orderBy('sortOrder', 'asc')))
        ]);

        const videos = vidsSnap.docs.map(d => ({ id: d.id, ...d.data() }));
        const subCats = subCatsSnap.docs.map(d => ({ id: d.id, ...d.data() }));
        const slidersData = slidersSnap.docs.map(d => ({ id: d.id, ...d.data() })).filter(s => s.isVisible !== false);
        
        setRawVideos(videos);
        console.log("דגימת מבנה סרטון:", videos[0]); // זה ידפיס לנו את כל השדות בקונסול
        setSubCategories(subCats);
        setSliders(slidersData);

        localStorage.setItem('home_videos_cache', JSON.stringify(videos));
        localStorage.setItem('home_subcats_cache', JSON.stringify(subCats));
        localStorage.setItem('home_sliders_cache', JSON.stringify(slidersData));

        const featured = videos.find(v => v.isFeatured === true);
        if(featured) setFeaturedVideo(featured);
      } catch (e) { console.error("Error fetching data", e); }
    };
    fetchAllData();
  }, [db]);

  useEffect(() => {
    if (!user) return;
    const fetchRecent = async () => {
      const profileId = localStorage.getItem('activeProfileId');
      if (profileId) {
        const snap = await getDoc(doc(db, `users/${user.uid}/profiles/${profileId}`));
        if (snap.exists()) {
          const ids = snap.data().recentlyViewed || [];
          const watched = ids.map(id => rawVideos.find(v => v.id === id)).filter(Boolean);
          setRecentlyViewed(watched);
        }
      }
    };
    fetchRecent();
  }, [user, db, rawVideos]);

  const openModal = (title, data) => {
    modalDataRef.current = data;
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
        content = <Slider data={data} perView={itemsPerView} gap={12} renderItem={(item) => (
          <div onClick={() => handleVideoClick(item)} style={{ cursor: 'pointer' }}>
            <SpecialHorizontalCard item={{ ...item, img: item.thumbnailUrl || item.img }} />
          </div>
        )} />;
        break;

      case 'continue_watching':
        data = recentlyViewed;
        content = <Slider data={data} perView={itemsPerView} gap={12} renderItem={(item) => (
          <div onClick={() => handleVideoClick(item)} style={{ cursor: 'pointer' }}>
            <VideoCard item={{ ...item, img: item.thumbnailUrl || item.img }} />
          </div>
        )} />;
        break;

      case 'custom':
        data = (slider.config?.videoIds || []).map(id => rawVideos.find(v => v.id === id)).filter(Boolean);
        content = <Slider data={data} perView={8} gap={12} renderItem={(item) => (
          <div onClick={() => handleVideoClick(item)} style={{ cursor: 'pointer' }}>
            <VideoCard item={{ ...item, img: item.thumbnailUrl || item.img }} />
          </div>
        )} />;
        break;

      case 'subcategory_folders':
        const subIds = slider.config?.subcategoryIds || [];
        data = subIds.length > 0 ? subCategories.filter(cat => subIds.includes(cat.id)) : subCategories;
        content = <Slider data={data} perView={8} gap={12} renderItem={(item) => (
          <div onClick={() => window.location.href = `/podcast/${item.id}`} style={{ cursor: 'pointer' }}>
            <PodcastCard item={{ ...item, img: item.thumbnailUrl, episodesCount: rawVideos.filter(v => v.subCategoryHe === item.nameHe).length }} />
          </div>
        )} />;
        break;
      
     case 'coming_soon':
        // כאן הקסם: אנחנו מסננים את כל הוידאו שקיימים אצלנו (rawVideos) 
        // ומחפשים רק את אלו שהשדה comingSoon שלהם הוא true
        data = rawVideos.filter(v => v.comingSoon === true);
        
        content = <Slider data={data} perView={itemsPerView} gap={12} renderItem={(item) => (
          <div onClick={() => handleVideoClick(item)} style={{ cursor: 'pointer' }}>
            <SpecialHorizontalCard item={{ ...item, img: item.thumbnailUrl || item.img }} />
          </div>
        )} />;
        break;

      default:
        // ברירת מחדל חכמה: אם יש לו IDs, נציג אותם. 
        const defaultIds = slider.config?.videoIds || slider.config?.pinnedVideoIds || [];
        data = defaultIds.map(id => rawVideos.find(v => v.id === id)).filter(Boolean);
        content = <Slider data={data} perView={itemsPerView} gap={12} renderItem={(item) => (
          <div onClick={() => handleVideoClick(item)} style={{ cursor: 'pointer' }}>
            <SpecialHorizontalCard item={{ ...item, img: item.thumbnailUrl || item.img }} />
          </div>
        )} />;
        break;
    }

    // לוגיקה סופית: אם יש נתונים - מציגים. אם אין - לא מציגים (מונע שגיאות).
    // אם את רוצה לראות את הכותרת גם כשהוא ריק, תורידי את ה-&& data.length > 0
    return (
      <section className="slider-section">
        <div className="slider-header-wrapper" onClick={() => openModal(slider.nameHe, data)}>
          <h2 className="slider-title">{slider.nameHe}</h2>
          {data.length > 0 && <span className="show-all-link">הצג הכל &gt;</span>}
        </div>
        
        {data.length > 0 ? (
          content
        ) : (
          <div className="empty-slider-msg" style={{ padding: '20px', color: '#888', textAlign: 'center' }}>
            {slider.type === 'coming_soon' ? 'תוכן חדש בדרך...' : 'אין תוכן זמין כרגע'}
          </div>
        )}
      </section>
    );
  };
  // בתוך ה-return של Home, לפני ה-div של home-wrapper
  console.log("Current sliders array:", sliders);

  return (
    <div className="home-wrapper">
      <section className="hero-section">
        {featuredVideo ? (
          <video ref={videoRef} className="hero-video" src={featuredVideo.videoUrl} autoPlay muted loop playsInline onCanPlay={handleCanPlay} />
        ) : (
          <div className="hero-placeholder" />
        )}
        <div className="hero-overlay">
          <div className="hero-content">
            <div className="hero-content-inner">
            <h1>{t('hachef_title')}</h1>
            <p className='p'>{t('hachef_des')}</p>
            <div className="hero-buttons">
             <button className="hero-button-grow" style={{ cursor: 'pointer' }} onClick={() => featuredVideo && handleVideoClick(featuredVideo)}>
               {t('view_now')}
             </button>
           </div>
           </div>
          </div>
        </div>
      </section>

      <div className="main-content-area">
        {sliders.map(s => <div key={s.id}>{renderSlider(s)}</div>)}
      </div>

      <AllContentModal isOpen={modalOpen} onClose={() => setModalOpen(false)} title={modalTitle} data={modalDataRef.current} />
      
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