// import React, { useState, useEffect } from 'react';
// import Slider from "../JS/Slider";
// import AllContentModal from "../JS/AllContentModal";

// import "../CSS/Doku.css";

// function Doku() {
//   const [dokuModalData, setDokuModalData] = useState({ isOpen: false, title: '', data: [] });

//   useEffect(() => {
//     // מאזין הגלילה הגלובלי (כמו בשאר האתר)
//     const handleGlobalScroll = () => {
//       const globalNavbar = document.querySelector('.navbar'); // ה-Navbar הגלובלי של האתר
//       if (globalNavbar) {
//         if (window.scrollY > 50) {
//           globalNavbar.classList.add('scrolled');
//         } else {
//           globalNavbar.classList.remove('scrolled');
//         }
//       }
//     };

//     window.addEventListener('scroll', handleGlobalScroll);
//     handleGlobalScroll(); // קריאה ראשונית לבדיקת המצב

//     return () => window.removeEventListener('scroll', handleGlobalScroll);
//   }, []);
// ש
//   const openDokuModal = (title, data) => {
//     setDokuModalData({ isOpen: true, title, data });
//   };

//   // const dokuSliderOne = [
//   //   { title: "השתוקקות", img: hishtokekut, link: "#" },
//   //   { title: "נדלן", img: hishtokekut, link: "#" },
//   //   { title: "העיתונאים", img: hishtokekut, link: "#" }
//   // ];

//   // const dokuSliderTwo = [
//   //   { title: "הוויכוח", img: hishtokekut, link: "#" },
//   //   { title: "הגלובוס", img: hishtokekut, link: "#" },
//   //   { title: "ביזנעס", img: hishtokekut, link: "#" }
//   // ];

//   // const dokuSliderThree = [
//   //   { title: "דוקו א", img: hishtokekut, link: "#" },
//   //   { title: "דוקו ב", img: hishtokekut, link: "#" }
//   // ];

//   // const dokuSliderFour = [
//   //   { title: "יוסף מינצברג", img: magish },
//   //   { title: "יהודה ברייער", img: magish },
//   //   { title: "אברהם אלבז", img: magish }
//   // ];

//   return (
//     <div className="doku-page-root">
//       {/* אזור ה-Hero */}
//       {/* <div className="doku-hero-banner" style={{ backgroundImage: `url(${homeimage})` }}>
//         <div className="doku-hero-text-area">
//           <h1>דוקו</h1>
//           <p>הסיפורים שמאחורי הקלעים</p>
//           <div className="doku-cta-wrapper">
//             <button className="doku-main-btn">לצפייה ▶</button>
//           </div>
//         </div>
//       </div> */}

//       {/* אזור התוכן */}
//       <div className="doku-feed-container">
//         <section className="doku-slider-block">
//           {/* <div className="doku-slider-header" onClick={() => openDokuModal("הפודקאסטים שלנו", dokuSliderOne)}>
//             <h2>מסעות הצלה</h2>
//             <span className="doku-more-link">הצג את כל התכנים &gt;</span>
//           </div> */}
//           {/* <Slider data={dokuSliderOne} perView={5} gap={12} /> */}
//         </section>

//         <section className="doku-slider-block">
//           {/* <div className="doku-slider-header" onClick={() => openDokuModal("פרקים חדשים", dokuSliderTwo)}>
//             <h2>סיורים מצולמים</h2>
//             <span className="doku-more-link">הצג את כל התכנים &gt;</span>
//           </div> */}
//           {/* <Slider data={dokuSliderTwo} perView={5} gap={12} /> */}
//         </section>

//         <section className="doku-slider-block">
//           {/* <div className="doku-slider-header" onClick={() => openDokuModal("סרטים דוקומנטריים", dokuSliderThree)}>
//             <h2>רבנים</h2>
//             <span className="doku-more-link">הצג את כל התכנים &gt;</span>
//           </div> */}
//           {/* <Slider data={dokuSliderThree} perView={5} gap={12} /> */}
//         </section>

//         <section className="doku-slider-block">
//           {/* <div className="doku-slider-header" onClick={() => openDokuModal("המגישים שלנו", dokuSliderFour)}>
//             <h2>ישיבות</h2>
//             <span className="doku-more-link">הצג את כל התכנים &gt;</span>
//           </div> */}
//           {/* <Slider data={dokuSliderFour} perView={5} gap={12} /> */}
//         </section>
//       </div>

//       {/* פוטר */}
      

//       <AllContentModal 
//         isOpen={dokuModalData.isOpen} 
//         onClose={() => setDokuModalData({ ...dokuModalData, isOpen: false })}
//         title={dokuModalData.title}
//         data={dokuModalData.data}
//       />
//     </div>
//   );
// }

// export default Doku;