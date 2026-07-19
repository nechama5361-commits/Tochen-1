// import React, { useEffect, useState } from "react";
// import { Routes, Route } from "react-router-dom";
// import { collection, getDocs } from "firebase/firestore";
// import { db } from "./firebase";
// import { useAuth } from "./components/AuthProvider";

// import Home from "./components/home";
// import Contact from "./components/Contact";
// import Nav from "./components/Nav";
// import Footer from "./components/Footer";
// import Doku from "./components/Doku";
// import Podcasts from "./components/Podcasts";
// import PodcastsPage from "./components/PodcastsPage";
// import AuthForm from "./components/AuthForm";
// import PodcastPlus from "./components/PodcastPlus";
// import ProfileSelection from "./components/ProfileSelection";
// import MyList from './components/MyList';

// function App() {
//   const { user } = useAuth();
//   const [showLoginModal, setShowLoginModal] = useState(false);

//   useEffect(() => {
//     const timer = setTimeout(() => {
//       setShowLoginModal(true);
//     }, 2000);

//     return () => clearTimeout(timer);
//   }, []);

//   useEffect(() => {
//     const getData = async () => {
//       try {
//         const snapshot = await getDocs(collection(db, "users"));
//         snapshot.forEach((doc) => console.log(doc.id, doc.data()));
//       } catch (err) {
//         console.error(err);
//       }
//     };

//     getData();
//   }, []);
//      // App.js - החלק של ה-return המעודכן

// return (
//   <div style={{ position: "relative", minHeight: "100vh" }}>
    
//     {/* האתר ברקע */}
//     <Nav />
//     <Routes>
//       <Route path="/" element={<Home />} />
//       <Route path="/contact" element={<Contact />} />
//       <Route path="/doku" element={<Doku />} />
//       <Route path="/podcasts" element={<Podcasts />} />
//       <Route path="/podcast/:id" element={<PodcastsPage />} />
//       <Route path="/podcastPlus" element={<PodcastPlus />} />
//       <Route path="/profiles" element={<ProfileSelection />} />
//       <Route path="/my-list" element={<MyList />} />

//     </Routes>

    
//     <Footer />

//     {/* שכבת התחברות - כהה ללא טשטוש */}
//     {showLoginModal && !user && (
//       <div
//         style={{
//           position: "fixed",
//           inset: 0,
//           backgroundColor: "rgba(0, 0, 0, 0.8)", // רקע שחור עם 80% אטימות (כהה וקלאסי)
//           display: "flex",
//           justifyContent: "center",
//           alignItems: "center",
//           zIndex: 99999,
//           padding: "20px"
//         }}
//       >
//         <div style={{ width: "100%", maxWidth: "400px" }}>
//           <AuthForm />
//         </div>
//       </div>
//     )}
//   </div>
// );
//   // return (
//   //   <div style={{ position: "relative" }}>
      
//   //     {/* האתר תמיד קיים */}
//   //     <Routes>
//   //       <Route path="/" element={<Home />} />
//   //       <Route path="/contact" element={<Contact />} />
//   //       <Route path="/doku" element={<Doku />} />
//   //       <Route path="/podcasts" element={<Podcasts />} />
//   //       <Route path="/podcast/:id" element={<PodcastsPage />} />
//   //       <Route path="/podcastPlus" element={<PodcastPlus />} />
//   //       <Route path="/profiles" element={<ProfileSelection />} />
//   //     </Routes>

//   //     <Nav />
//   //     <Footer />

//   //     {/* שכבת התחברות */}
//   //     {showLoginModal && !user && (
//   //       <div
//   //         style={{
//   //           position: "fixed",
//   //           inset: 0,
//   //           background: "rgba(0,0,0,0.6)",
//   //           display: "flex",
//   //           justifyContent: "center",
//   //           alignItems: "center",
//   //           zIndex: 9999
//   //         }}
//   //       >
//   //         <AuthForm />
//   //       </div>
//   //     )}

//   //   </div>
//   // );
// }

// export default App;





import React, { useEffect, useState } from "react";
import { Routes, Route } from "react-router-dom";
// הוספת doc ו-getDoc לייבוא כדי לפתור את שגיאת ה-Undefined
import { collection, getDocs, doc, getDoc } from "firebase/firestore";
import { db } from "./firebase";
import { useAuth } from "./components/JS/AuthProvider";
import Home from "./components/JS/home";
import Contact from "./components/JS/Contact";
import Nav from "./components/JS/Nav";
import Footer from "./components/JS/Footer";
import Doku from "./components/JS/Doku";
import Podcasts from "./components/JS/Podcasts";
import PodcastsPage from "./components/JS/PodcastsPage";
import AuthForm from "./components/JS/AuthForm";
import PodcastPlus from "./components/JS/PodcastPlus";
import ProfileSelection from "./components/JS/ProfileSelection";
import MyList from './components/JS/MyList';
import SingleVideoTestPage from "./components/JS/singleVideoTestPage";
import Kids from "./components/JS/Kids"
import { useTranslation } from 'react-i18next';
import AccessibilityWidget from './components/JS/AccessibilityWidget';
import Privacy from './components/JS/Privacy'; // תתאימי את הנתיב למקום שבו שמרת
import Accessibility from './components/JS/Accessibility';


function App() {
  const { user } = useAuth();
  const [showLoginModal, setShowLoginModal] = useState(false);
  const { i18n } = useTranslation();
  useEffect(() => {
    // קביעת הכיוון לפי השפה הפעילה
    const direction = i18n.language === 'he' ? 'rtl' : 'ltr';
    document.body.dir = direction;
    // אופציונלי: הוספת קלאס ל-body לטובת עיצוב CSS ספציפי
    document.body.className = direction;
  }, [i18n.language]);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowLoginModal(true);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const getData = async () => {
      // בדיקה שהמשתמש מחובר כדי למנוע שגיאת Missing Permissions
      if (user && user.uid) {
        try {
          // שליפת המסמך הספציפי של המשתמש במקום את כל האוסף
          const userRef = doc(db, "users", user.uid);
          const snapshot = await getDoc(userRef);
          
          if (snapshot.exists()) {
            console.log("נתוני משתמש:", snapshot.id, snapshot.data());
          }
        } catch (err) {
          console.error("שגיאת שליפה:", err);
        }
      }
    };

    getData();
  }, [user]); // הוספת user כתלות כדי שהפונקציה תרוץ כשהוא מתחבר

  return (
    <div dir={i18n.language === 'he' ? 'rtl' : 'ltr'} style={{ position: "relative", minHeight: "100vh" }}>
      <Nav onLoginClick={() => setShowLoginModal(true)} />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/doku" element={<Doku />} />
        <Route path="/podcasts" element={<Podcasts />} />
        <Route path="/podcast/:id" element={<PodcastsPage />} />
        <Route path="/podcastPlus" element={<PodcastPlus />} />
        <Route path="/profiles" element={<ProfileSelection />} />
        <Route path="/my-list" element={<MyList />} />
        <Route path="/singleVideoTestPage" element={<SingleVideoTestPage/>} />
        <Route path="/kids" element={<Kids />} />
        <Route path="/privacy" element={<Privacy />} />
  <Route path="/accessibility" element={<Accessibility />} />
       






      </Routes>
      <Footer />
       <AccessibilityWidget />
     {showLoginModal && !user && (
  <div
    style={{
      position: "fixed",
      inset: 0,
      backgroundColor: "rgba(0, 0, 0, 0.8)",
      display: "flex",
      flexDirection: "column",
      justifyContent: "center",
      alignItems: "center",
      zIndex: 99999,
      padding: "20px",
      gap: "20px"
    }}
  >
    <button
      onClick={() => setShowLoginModal(false)}
      style={{
        background: "rgba(0, 0, 0, 0.3)",
        border: "2px solid #D4AF37",
        color: "#D4AF37",
        fontSize: "13px",
        fontWeight: "bold",
        padding: "6px 14px",
        borderRadius: "20px",
        cursor: "pointer",
        transition: "0.3s"
      }}
      onMouseEnter={(e) => {
        e.target.style.backgroundColor = "#D4AF37";
        e.target.style.color = "#1a1a1a";
      }}
      onMouseLeave={(e) => {
        e.target.style.backgroundColor = "rgba(0, 0, 0, 0.3)";
        e.target.style.color = "#D4AF37";
      }}
    >
      דילוג
    </button>

    <div style={{ width: "100%", maxWidth: "400px" }}>
      <AuthForm />
    </div>
  </div>
)}

      {/* {showLoginModal && !user && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            backgroundColor: "rgba(0, 0, 0, 0.8)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            zIndex: 99999,
            padding: "20px"
          }}
        >
          <div style={{ width: "100%", maxWidth: "400px" }}>
            <AuthForm />
          </div>
        </div>
      )} */}
    </div>
  );
}

export default App;