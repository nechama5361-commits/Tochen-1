// import React, { useEffect, useState } from 'react';
// // הוספנו initializeFirestore לייבוא
// import { getFirestore, collection, getDocs, doc, setDoc, initializeFirestore } from 'firebase/firestore'; 
// import { getAuth } from 'firebase/auth';
// import { useNavigate } from 'react-router-dom';
// import { getApp } from 'firebase/app'; // הוספנו כדי שהתיקון יעבוד
// import './ProfileSelection.css';

// function ProfileSelection() {
//   const [profiles, setProfiles] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const navigate = useNavigate();
//   const auth = getAuth();
  
//   // תיקון נטפרי: מגדיר את ה-db עם Long Polling
//   let db;
//   try {
//     db = initializeFirestore(getApp(), { experimentalForceLongPolling: true });
//   } catch (e) {
//     db = getFirestore();
//   }

//   useEffect(() => {
//     const fetchProfiles = async () => {
//       const user = auth.currentUser;
//       if (user) {
//         try {
//           const profilesRef = collection(db, 'users', user.uid, 'profiles');
//           const snapshot = await getDocs(profilesRef);
//           const profilesList = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
//           setProfiles(profilesList);
//         } catch (err) {
//           console.error("שגיאה בטעינת פרופילים:", err);
//         }
//       }
//       setLoading(false);
//     };
//     fetchProfiles();
//   }, [auth.currentUser, db]);

//   const selectProfile = (profileId) => {
//     localStorage.setItem('activeProfileId', profileId);
//     navigate('/');
//   };

//   const handleAddProfile = async () => {
//     const profileName = prompt("הכנס שם לפרופיל החדש:");
    
//     if (profileName && profileName.trim() !== "") {
//       try {
//         const user = auth.currentUser;
//         if (!user) {
//           alert("עליך להיות מחובר כדי להוסיף פרופיל");
//           return;
//         }

//         const newProfileId = Date.now().toString();
//         const profileRef = doc(db, 'users', user.uid, 'profiles', newProfileId);
        
//         const newProfileData = {
//           id: newProfileId,
//           name: profileName,
//           colorValue: Math.floor(Math.random() * 16777215),
//           isMain: false,
//           favorites: [],
//           recentlyViewed: [],
//           videoPositions: {}
//         };

//         // 1. שמירה ב-Firestore
//         await setDoc(profileRef, newProfileData);

//         // 2. עדכון הרשימה במסך (אופציונלי אם אנחנו עוברים עמוד)
//         setProfiles([...profiles, newProfileData]);

//         // --- כאן ההוספה שביקשת ---
//         // 3. שמירת הפרופיל החדש כפרופיל הפעיל ב-LocalStorage
//         localStorage.setItem('activeProfileId', newProfileId);
        
//         // 4. מעבר לעמוד הבית
//         navigate('/');
//         // -------------------------
        
//       } catch (err) {
//         console.error("שגיאה בהוספת פרופיל:", err);
//         alert("אירעה שגיאה בשמירת הפרופיל. אם את בנטפרי, וודאי שהכתובת פתוחה.");
//       }
//     }
//   };

//   if (loading) return <div className="loader">טוען פרופילים...</div>;

//   return (
//     <div className="profile-selection-screen">
//       <h1>מי צופה?</h1>
//       <div className="profiles-container">
//         {profiles.map(profile => (
//           <div key={profile.id} className="profile-card" onClick={() => selectProfile(profile.id)}>
//             <div className="profile-avatar" style={{ 
//               backgroundColor: profile.colorValue ? `#${profile.colorValue.toString(16).padStart(6, '0')}` : '#D4AF37' 
//             }}>
//               {profile.name ? profile.name[0].toUpperCase() : '?'}
//             </div>
//             <p>{profile.name}</p>
//           </div>
//         ))}

//         <div className="profile-card add-profile" onClick={handleAddProfile}>
//           <div className="profile-avatar">+</div>
//           <p>הוסף פרופיל</p>
//         </div>
//       </div>
//     </div>
//   );
// }

// export default ProfileSelection;
import React, { useEffect, useState, useCallback } from 'react';
import { getFirestore, collection, getDocs, doc, setDoc, initializeFirestore } from 'firebase/firestore'; 
import { getAuth } from 'firebase/auth';
import { Link, useNavigate } from 'react-router-dom';
import { getApp } from 'firebase/app';
import '../CSS/ProfileSelection.css';
import { useTranslation } from 'react-i18next';


const getSafeDb = () => {
  try {
    const app = getApp();
    return initializeFirestore(app, { experimentalForceLongPolling: true });
  } catch (e) {
    return getFirestore();
  }
};

const db = getSafeDb();

function ProfileSelection() {
  const auth = getAuth();
  const user = auth.currentUser;
  const navigate = useNavigate();
  const { t, i18n } = useTranslation();
  

  const cacheKey = user ? `user_profiles_cache_${user.uid}` : null;

  const [profiles, setProfiles] = useState(() => {
    if (!cacheKey) return [];
    const saved = localStorage.getItem(cacheKey);
    return saved ? JSON.parse(saved) : [];
  });
  
  const [loading, setLoading] = useState(profiles.length === 0);

  const fetchProfiles = useCallback(async () => {
    if (!user || !cacheKey) return;

    try {
      const profilesRef = collection(db, 'users', user.uid, 'profiles');
      const snapshot = await getDocs(profilesRef);
      const profilesList = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      
      setProfiles(profilesList);
      localStorage.setItem(cacheKey, JSON.stringify(profilesList));
    } catch (err) {
      console.error("Error loading profiles:", err);
    } finally {
      setLoading(false);
    }
  }, [user, cacheKey]);

  useEffect(() => {
    fetchProfiles();
  }, [fetchProfiles]);

  const selectProfile = (profileId) => {
    localStorage.setItem('activeProfileId', profileId);
    navigate('/');
  };

  const handleAddProfile = async () => {
    const profileName = prompt("הכנס שם לפרופיל החדש:");
    if (!profileName || profileName.trim() === "" || !user) return;

    try {
      const newProfileId = Date.now().toString();
      const profileRef = doc(db, 'users', user.uid, 'profiles', newProfileId);
      
      const newProfileData = {
        id: newProfileId,
        name: profileName,
        colorValue: Math.floor(Math.random() * 16777215),
        isMain: false,
        favorites: [],
        recentlyViewed: [],
        videoPositions: {}
      };

      await setDoc(profileRef, newProfileData);

      const updatedProfiles = [...profiles, newProfileData];
      setProfiles(updatedProfiles);
      if (cacheKey) {
        localStorage.setItem(cacheKey, JSON.stringify(updatedProfiles));
      }

      localStorage.setItem('activeProfileId', newProfileId);
      navigate('/');
    } catch (err) {
      console.error("Error adding profile:", err);
    }
  };

  // תצוגת טעינה עם אייקון מסתובב
  if (loading && profiles.length === 0) {
    return (
      <div className="loading-state">
        <div className="loading-spinner"></div>
      </div>
    );
  }

  return (
    <div className="profile-selection-screen">
      <h1>{t('who_is_watching')}</h1>
      <div className="profiles-container">
        {profiles.map(profile => (
          <div key={profile.id} className="profile-card" onClick={() => selectProfile(profile.id)}>
            <div className="profile-avatar" style={{ 
              backgroundColor: profile.colorValue ? `#${profile.colorValue.toString(16).padStart(6, '0')}` : '#D4AF37' 
            }}>
              {profile.name ? profile.name[0].toUpperCase() : '?'}
            </div>
            <p>{profile.name}</p>
          </div>
        ))}

        <div className="profile-card add-profile" onClick={handleAddProfile}>
          <div className="profile-avatar">+</div>
          <p>{t('add_profile')}</p>
          <Link to='2.js' style={{color:'#fff' }}></Link>
        </div>
      </div>
    </div>
  );
}

export default ProfileSelection;