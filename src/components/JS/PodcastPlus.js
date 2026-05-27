// import React, { useState, useEffect } from 'react';
// import Slider from "../JS/Slider";
// import AllContentModal from "../JS/AllContentModal";

// import "../CSS/PodcastPlus.css";

// function PodcastPlus() {
//   const [podcastplusModalData, setPodcastplusModalData] = useState({ isOpen: false, title: '', data: [] });

//   useEffect(() => {
//     const handleGlobalScroll = () => {
//       const globalNavbar = document.querySelector('.navbar');
//       if (globalNavbar) {
//         if (window.scrollY > 50) {
//           globalNavbar.classList.add('scrolled');
//         } else {
//           globalNavbar.classList.remove('scrolled');
//         }
//       }
//     };

//     window.addEventListener('scroll', handleGlobalScroll);
//     handleGlobalScroll();

//     return () => window.removeEventListener('scroll', handleGlobalScroll);
//   }, []);

//   const openPodcastPlusModal = (title, data) => {
//     setPodcastplusModalData({ isOpen: true, title, data });
//   };

//   // const podcastPlusSliderOne = [
//   //   { title: "השתוקקות", img: hishtokekut, link: "#" },
//   //   { title: "נדלן", img: hishtokekut, link: "#" },
//   //   { title: "העיתונאים", img: hishtokekut, link: "#" }
//   // ];

//   // const podcastPlusSliderTwo = [
//   //   { title: "הוויכוח", img: hishtokekut, link: "#" },
//   //   { title: "הגלובוס", img: hishtokekut, link: "#" },
//   //   { title: "ביזנעס", img: hishtokekut, link: "#" }
//   // ];

//   // const podcastPlusSliderThree = [
//   //   { title: "דוקו א", img: hishtokekut, link: "#" },
//   //   { title: "דוקו ב", img: hishtokekut, link: "#" }
//   // ];

//   // const podcastPlusSliderFour = [
//   //   { title: "יוסף מינצברג", img: magish },
//   //   { title: "יהודה ברייער", img: magish },
//   //   { title: "אברהם אלבז", img: magish }
//   // ];

//   return (
//     <div className="podcastplus-page-root">
//       {/* אזור ה-Hero */}
//       <div className="podcastplus-hero-banner" style={{ backgroundImage: `url(${homeimage})` }}>
//         <div className="podcastplus-hero-text-area">
//           <h1>פודקאסט פלוס</h1>
//           <p>למנויים בלבד</p>
//           <div className="podcastplus-cta-wrapper">
//             <button className="podcastplus-main-btn">לצפייה ▶</button>
//           </div>
//         </div>
//       </div>

//       {/* אזור התוכן */}
//       <div className="podcastplus-feed-container">
//         <section className="podcastplus-slider-block">
//           <div className="podcastplus-slider-header" onClick={() => openPodcastPlusModal("הפודקאסטים שלנו", podcastPlusSliderOne)}>
//             <h2>הנפש</h2>
//             <span className="podcastplus-more-link">הצג את כל התכנים &gt;</span>
//           </div>
//           <Slider data={podcastPlusSliderOne} perView={5} gap={12} />
//         </section>

//         <section className="podcastplus-slider-block">
//           <div className="podcastplus-slider-header" onClick={() => openPodcastPlusModal("פרקים חדשים", podcastPlusSliderTwo)}>
//             <h2>מאסטר שף</h2>
//             <span className="podcastplus-more-link">הצג את כל התכנים &gt;</span>
//           </div>
//           <Slider data={podcastPlusSliderTwo} perView={5} gap={12} />
//         </section>

       

   
//       </div>

//       <AllContentModal 
//         isOpen={podcastplusModalData.isOpen} 
//         onClose={() => setPodcastplusModalData({ ...podcastplusModalData, isOpen: false })}
//         title={podcastplusModalData.title}
//         data={podcastplusModalData.data}
//       />
//     </div>
//   );
// }

// export default PodcastPlus;