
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