// import React, { useState, useEffect } from 'react';
// import Slider from "../JS/Slider";
// import { SpecialHorizontalCard } from "./CardComponents"; 
// import { db } from '../../firebase';
// import { collection, getDocs, query, orderBy } from 'firebase/firestore';
// import { motion } from 'framer-motion';

// // במקום לייבא תמונה, אם אין לך נתיב זמין כרגע, אפשר להשתמש באימוג'י או ב-SVG
// // החלף את ה-src בנתיב הלוגו שלך אם קיים
// const logoUrl = '../'; 

// function Kids() {
//   const [kidsPodcasts, setKidsPodcasts] = useState([]);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     const fetchKidsContent = async () => {
//       try {
//         const snapshot = await getDocs(query(collection(db, 'videos'), orderBy('createdAt', 'desc')));
//         const list = [];
//         snapshot.forEach((doc) => {
//           const data = doc.data();
//           if (data.mainCategoryEn && data.mainCategoryEn.trim().toUpperCase() === 'KIDS') {
//             list.push({ id: doc.id, ...data });
//           }
//         });
//         setKidsPodcasts(list);
//       } catch (err) { console.error(err); } 
//       finally { setLoading(false); }
//     };
//     fetchKidsContent();
//   }, []);

//   return (
//     <div style={{ backgroundColor: '#2B2B2B', minHeight: '100vh', width: '100%', margin: 0, padding: 0 }}>
//       {loading ? (
//         <div style={styles.centerContainer}><p style={{color: '#D4AF37'}}>טוען...</p></div>
//       ) : kidsPodcasts.length > 0 ? (
//         <div style={{ paddingTop: '100px' }}>
//           <section style={{ paddingInlineStart: '30px', marginBottom: '25px' }}>
//             <h2 style={{ color: '#D4AF37', fontSize: '28px' }}>Kids Content</h2>
//             <Slider 
//                 data={kidsPodcasts} 
//                 perView={5} 
//                 gap={12} 
//                 renderItem={(item) => <SpecialHorizontalCard item={item} />} 
//             />
//           </section>
//         </div>
//       ) : (
//         <div style={styles.centerContainer}>
          
//           <div style={{ color: '#D4AF37', fontFamily: 'Arial, sans-serif' }}>
//             <h3 style={{ fontSize: '32px', margin: '0 0 10px 0' }}>אופס!</h3>
//             <p style={{ fontSize: '18px', lineHeight: '1.5' }}>כרגע אין כאן תוכן זמין.<br /></p>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// const styles = {
//   centerContainer: {
//     display: 'flex',
//     flexDirection: 'column',
//     alignItems: 'center',
//     justifyContent: 'center',
//     minHeight: '100vh',
//     textAlign: 'center',
//   }
// };

// export default Kids;







// import React from "react";
// import kids from "../CSS/kids.css"

// const categories = [
//   {
//     id: 1,
//     title: "סדרות",
//     image: "https://picsum.photos/800/450?random=1",
//     badge: "מרתק",
//   },
//   {
//     id: 2,
//     title: "סיפורים",
//     image: "https://picsum.photos/800/450?random=2",
//     badge: "פופולרי",
//   },
//   {
//     id: 3,
//     title: "יצירות",
//     image: "https://picsum.photos/800/450?random=3",
//     badge: "מומלץ",
//   },
//   {
//     id: 4,
//     title: "משחקים",
//     image: "https://picsum.photos/800/450?random=3",
//     badge: "חדש",
//   },
// ];

// export default function CategoryPage() {
//   return (
//     <div className="kids-page">

//       <section className="hero">
//         <div className="hero-overlay">
//             <img src="../../images/image.png" alt="לוגו" class="hero-logo"></img>
//           {/* <h1>עולם הילדים</h1>

//           <p>
//             סדרות, סיפורים, יצירות ותכנים איכותיים לילדים
//           </p>

//           <button>בואו נתחיל</button> */}
//         </div>
//       </section>

//       <section className="categories-section">

//         <h2>קטגוריות</h2>

//         <div className="categories-grid">

//           {categories.map((item) => (
//             <div
//               key={item.id}
//               className="category-card"
//             >
//               <div className="card-image">

//                 <img
//                   src={item.image}
//                   alt={item.title}
//                 />

//                 <span className="badge">
//                   {item.badge}
//                 </span>

//               </div>

//               <div className="card-content">

//                 <h3>{item.title}</h3>

//                 <button>
//                   כניסה לקטגוריה
//                 </button>

//               </div>
//             </div>
//           ))}

//         </div>

//       </section>

//       <section className="slider-section">

//         <h2>חדשים השבוע</h2>

//         <div className="slider-row">

//           {[1, 2, 3, 4, 5, 6].map((item) => (
//             <div
//               key={item}
//               className="slider-card"
//             >
//               <img
//                 src={`https://picsum.photos/500/300?random=${item}`}
//                 alt=""
//               />

//               <div className="slider-title">
//                 תוכן חדש {item}
//               </div>
//             </div>
//           ))}

//         </div>

//       </section>

//     </div>
//   );
// }







// import React from "react";
// import "../CSS/kids.css"; 
// import image from '../../images/image.png'

// const categories = [
//   { id: 1, title: "סדרות", badge: "מרתק" },
//   { id: 2, title: "סיפורים", badge: "פופולרי" },
//   { id: 3, title: "יצירות", badge: "מומלץ" },
//   { id: 4, title: "משחקים", badge: "חדש" },
// ];

// export default function CategoryPage() {
//   return (
//     <div className="kids-page">
//         <div className="logo-top">
//         <img src="../../images/image.png" alt="לוגו" />
//       </div>
       

     

//       <section className="categories-section">
//         <h2>קטגוריות</h2>
//         <div className="categories-grid">
//           {categories.map((item) => (
//             <div key={item.id} className="category-card">
//               <div className="card-image">
//                 <img src={`https://picsum.photos/800/450?random=${item.id}`} alt={item.title} />
//                 <span className="badge">{item.badge}</span>
//               </div>
//               <div className="card-content">
//                 <h3>{item.title}</h3>
//                 <button>כניסה לקטגוריה</button>
//               </div>
//             </div>
//           ))}
//         </div>
//       </section>

//       <section className="slider-section">
//         <h2>חדשים השבוע</h2>
//         <div className="slider-row">
//           {[1, 2, 3, 4, 5, 6].map((i) => (
//             <div key={i} className="slider-card">
//               <img src={`https://picsum.photos/500/300?random=${i}`} alt="תוכן" />
//               <div className="slider-title">תוכן חדש {i}</div>
//             </div>
//           ))}
//         </div>
//       </section>
//     </div>
//   );
// }



import React, { useEffect } from "react";
import image from "../../images/image.png"; // ייבוא התמונה
import "../CSS/kids.css"; // ודא שקובץ ה-CSS קיים
import pic1 from "../../images/pic1.png";
import pic2 from "../../images/pic2.png";
import pic3 from "../../images/pic3.png";
import pic4 from "../../images/pic4.png";
// const categories = [
//   { id: 1, title: "סדרות", badge: "מרתק" },
//   { id: 2, title: "סיפורים", badge: "פופולרי" },
//   { id: 3, title: "יצירות", badge: "מומלץ" },
//   { id: 4, title: "משחקים", badge: "חדש" },
// ];
const categories = [
  {
    id: 1,
    title: "סדרות",
    badge: "מרתק",
    image: pic1,
  },
  {
    id: 2,
    title: "סיפורים",
    badge: "פופולרי",
    image: pic2,
  },
  {
    id: 3,
    title: "יצירות",
    badge: "מומלץ",
    image: pic3,
  },
  {
    id: 4,
    title: "משחקים",
    badge: "חדש",
    image: pic4,
  },
];
const sliderItems = [
  {
    title: "פודקאסטים",
    image: pic1,
  },
  {
    title: "סיפורים",
    image: pic2,
  },
  {
    title: "יצירות",
    image: pic3,
  },
  {
    title: "משחקים",
    image: pic4,
  },
];

export default function Kids() {
   useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="kids-page">
    <div className="logo-top">
      <img src={image} alt="לוגו" className="header-image" />
    </div>
          <section className="categories-section">
        <h2>קטגוריות</h2>
        <div className="categories-grid">
          {categories.map((item) => (
            <div key={item.id} className="category-card">
              <div className="card-image">
                <img
  src={item.image}
  alt={item.title}
/>
                <span className="badge">{item.badge}</span>
              </div>
              <div className="card-content">
                <h3>{item.title}</h3>
                <button>כניסה</button>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="slider2-section">
  <h2>חדשים השבוע</h2>

  <div className="slider2-row">
    {sliderItems.map((item, index) => (
      <div key={index} className="slider2-card">
        <img src={item.image} alt={item.title} />

        <div className="slider2-title">
          {item.title}
        </div>
      </div>
    ))}
  </div>
</section>
      </div>
  );
}