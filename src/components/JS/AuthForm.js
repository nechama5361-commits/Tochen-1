// import React, { useState, useEffect } from 'react';
// import { 
//   getAuth, signInWithEmailAndPassword, createUserWithEmailAndPassword, 
//   sendPasswordResetEmail, updateProfile, signInWithPopup, GoogleAuthProvider, onAuthStateChanged 
// } from 'firebase/auth';
// // הוספנו כאן את getDoc ו-getFirestore ו-serverTimestamp בצורה מסודרת
// import { getFirestore, doc, setDoc, getDoc, serverTimestamp } from 'firebase/firestore';
// import { initializeApp, getApps, getApp } from 'firebase/app';
// import { useNavigate } from 'react-router-dom';
// import '../CSS/AuthForm.css';
// import { useTranslation } from 'react-i18next';


// const firebaseConfig = {
//   apiKey: "AIzaSyADVhr4uYZIAUvIHDzTlfOBO9xDgKcwgFY",
//   authDomain: "tochen-one-1.firebaseapp.com",
//   projectId: "tochen-one-1",
//   messagingSenderId: "197262309341",
//   appId: "1:197262309341:web:636b6f5a5d98b0977fa834"
// };

// const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
// const auth = getAuth(app);
// const db = getFirestore(app);
// const googleProvider = new GoogleAuthProvider();


// function AuthForm() {
//   const [isLogin, setIsLogin] = useState(true);
//   const [firstName, setFirstName] = useState('');
//   const [lastName, setLastName] = useState('');
//   const [email, setEmail] = useState('');
//   const [password, setPassword] = useState('');
//   const [error, setError] = useState('');
//   const [success, setSuccess] = useState('');
//   const [isRedirecting, setIsRedirecting] = useState(false);
//   const navigate = useNavigate();
//   const { t, i18n } = useTranslation();


//   useEffect(() => {
//     const unsubscribe = onAuthStateChanged(auth, (user) => {
//       if (user && !isRedirecting) {
//         setIsRedirecting(true);
//         navigate('/profiles', { replace: true });
//       }
//     });
//     return () => unsubscribe();
//   }, [navigate, isRedirecting]);

//   if (auth.currentUser || isRedirecting) {
//     return <div style={{ height: '100vh', background: '#111' }}></div>;
//   }

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setError('');
//     try {
//       if (isLogin) {
//         await signInWithEmailAndPassword(auth, email, password);
//       } else {
//         const { user } = await createUserWithEmailAndPassword(auth, email, password);
//         await updateProfile(user, { displayName: firstName });
        
//         await setDoc(doc(db, 'users', user.uid), {
//           firstName, 
//           lastName, 
//           email, 
//           createdAt: serverTimestamp(),
//         });
//       }
//     } catch (err) {
//       if (err.code === 'auth/email-already-in-use') setError('המשתמש כבר קיים במערכת.');
//       else setError('פרטי התחברות שגויים.');
//     }
//   };

//   const handleGoogleLogin = async () => {
//     try {
//       const result = await signInWithPopup(auth, googleProvider);
//       const user = result.user;
      
//       const userRef = doc(db, 'users', user.uid);
      
//       // בדיקה אם המשתמש קיים לפני כתיבה
//       const docSnap = await getDoc(userRef);

//       if (!docSnap.exists()) {
//         // רישום ראשוני בלבד
//         await setDoc(userRef, {
//           firstName: user.displayName?.split(' ')[0] || '',
//           lastName: user.displayName?.split(' ')[1] || '',
//           email: user.email,
//           createdAt: serverTimestamp(),
//           authMethod: 'google'
//         });
//       } else {
//         // עדכון כניסה אחרונה למשתמש קיים
//         await setDoc(userRef, { lastLogin: serverTimestamp() }, { merge: true });
//       }

//       setIsRedirecting(true);
//       navigate('/profiles', { replace: true });

//     } catch (err) {
//       console.error("Google Login Error:", err);
//       setError('שגיאה בתהליך ההתחברות עם גוגל.');
//     }
//   };

//   return (
//     <div className="auth-container" style={{ minHeight: '80vh' }}>
//       <form onSubmit={handleSubmit} className="auth-form">
//         <h2>{isLogin ? t('login_title') : t('signup_title')}</h2>
//         {error && <div className="error-message" style={{ color: '#ff4d4d', textAlign: 'center', marginBottom: '10px' }}>{error}</div>}
//         {success && <div className="success-message" style={{ color: '#2ecc71', textAlign: 'center', marginBottom: '10px' }}>{success}</div>}

//         {!isLogin && (
//           <div style={{ display: 'flex', gap: '10px' }}>
//             <div className="form-group"><label>{t('first_name')}</label><input type="text" value={firstName} onChange={(e) => setFirstName(e.target.value)} required /></div>
//             <div className="form-group"><label>{t('last_name')}</label><input type="text" value={lastName} onChange={(e) => setLastName(e.target.value)} required /></div>
//           </div>
//         )}

//         <div className="form-group"><label>{t('email_label')}</label><input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required /></div>
//         <div className="form-group"><label>{t('password_label')}</label><input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required /></div>

//         <button type="submit" className="submit-btn">{isLogin ? t('login_button') : t('signup_button')}</button>
//         <button type="button" onClick={handleGoogleLogin} className="google-btn">{t('continue_with_google')}</button>

//         {isLogin && (
//           <p onClick={async () => { 
//               if(!email) return setError(t('enter_email_error')); 
//               try {
//                 await sendPasswordResetEmail(auth, email); 
//                 setSuccess(t('reset_email_sent'));
//               } catch {
//                 setError(t('error_reset_email'));
//               }
//             }} 
//             style={{ color: '#D4AF37', cursor: 'pointer', textAlign: 'center', fontSize: '13px', marginTop: '10px' }}>
//            {t('forgot_password')}
//           </p>
//         )}

//         <p className="toggle-text" onClick={() => setIsLogin(!isLogin)} style={{ cursor: 'pointer', marginTop: '10px', textAlign: 'center' }}>
//           {isLogin ? t('no_account_signup') : t('have_account_login')}
//         </p>
//       </form>
//     </div>
//   );
// }

// export default AuthForm;





import React, { useState, useEffect } from 'react';
import { 
  getAuth, signInWithEmailAndPassword, createUserWithEmailAndPassword, 
  sendPasswordResetEmail, updateProfile, signInWithPopup, GoogleAuthProvider, onAuthStateChanged 
} from 'firebase/auth';
import { getFirestore, doc, setDoc, getDoc, serverTimestamp } from 'firebase/firestore';
import { initializeApp, getApps, getApp } from 'firebase/app';
import { useNavigate } from 'react-router-dom';
import '../CSS/AuthForm.css';
import { useTranslation } from 'react-i18next';

const firebaseConfig = {
  apiKey: "AIzaSyADVhr4uYZIAUvIHDzTlfOBO9xDgKcwgFY",
  authDomain: "tochen-one-1.firebaseapp.com",
  projectId: "tochen-one-1",
  messagingSenderId: "197262309341",
  appId: "1:197262309341:web:636b6f5a5d98b0977fa834"
};

const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const auth = getAuth(app);
const db = getFirestore(app);
const googleProvider = new GoogleAuthProvider();

function AuthForm() {
  const [isLogin, setIsLogin] = useState(true);
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [isRedirecting, setIsRedirecting] = useState(false);
  const navigate = useNavigate();
  const { t, i18n } = useTranslation();

  // מונע את עיוות העמוד ומקבע כיוון ימין-שמאל (RTL) במידה והשפה שנבחרה היא עברית
  useEffect(() => {
    document.documentElement.dir = i18n.language === 'he' ? 'rtl' : 'ltr';
  }, [i18n.language]);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user && !isRedirecting) {
        setIsRedirecting(true);
        navigate('/profiles', { replace: true });
      }
    });
    return () => unsubscribe();
  }, [navigate, isRedirecting]);

  if (auth.currentUser || isRedirecting) {
    return <div style={{ height: '100vh', background: '#111' }}></div>;
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      if (isLogin) {
        await signInWithEmailAndPassword(auth, email, password);
      } else {
        const { user } = await createUserWithEmailAndPassword(auth, email, password);
        await updateProfile(user, { displayName: firstName });
        
        await setDoc(doc(db, 'users', user.uid), {
          firstName, 
          lastName, 
          email, 
          createdAt: serverTimestamp(),
        });
      }
    } catch (err) {
      // שימוש ב-t() כדי שיתאים לשפת האתר שנבחרה בדפדפן
      if (err.code === 'auth/email-already-in-use') {
        setError(t('email_already_in_use_error') || 'המשתמש כבר קיים במערכת.');
      } else {
        setError(t('wrong_credentials_error') || 'פרטי התחברות שגויים.');
      }
    }
  };

  const handleGoogleLogin = async () => {
    try {
      const result = await signInWithPopup(auth, googleProvider);
      const user = result.user;
      
      const userRef = doc(db, 'users', user.uid);
      const docSnap = await getDoc(userRef);

      if (!docSnap.exists()) {
        await setDoc(userRef, {
          firstName: user.displayName?.split(' ')[0] || '',
          lastName: user.displayName?.split(' ')[1] || '',
          email: user.email,
          createdAt: serverTimestamp(),
          authMethod: 'google'
        });
      } else {
        await setDoc(userRef, { lastLogin: serverTimestamp() }, { merge: true });
      }

      setIsRedirecting(true);
      navigate('/profiles', { replace: true });

    } catch (err) {
      console.error("Google Login Error:", err);
      setError(t('google_login_error') || 'שגיאה בתהליך ההתחברות עם גוגל.');
    }
  };

  return (
    <div className="auth-container" style={{ minHeight: '80vh' }}>
      <form onSubmit={handleSubmit} className="auth-form">
        <h2>{isLogin ? t('login_title') : t('signup_title')}</h2>
        {error && <div className="error-message" style={{ color: '#ff4d4d', textAlign: 'center', marginBottom: '10px' }}>{error}</div>}
        {success && <div className="success-message" style={{ color: '#2ecc71', textAlign: 'center', marginBottom: '10px' }}>{success}</div>}

        {!isLogin && (
          <div style={{ display: 'flex', gap: '10px' }}>
            <div className="form-group"><label>{t('first_name')}</label><input type="text" value={firstName} onChange={(e) => setFirstName(e.target.value)} required /></div>
            <div className="form-group"><label>{t('last_name')}</label><input type="text" value={lastName} onChange={(e) => setLastName(e.target.value)} required /></div>
          </div>
        )}

        <div className="form-group"><label>{t('email_label')}</label><input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required /></div>
        <div className="form-group"><label>{t('password_label')}</label><input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required /></div>

        <button type="submit" className="submit-btn">{isLogin ? t('login_button') : t('signup_button')}</button>
        <button type="button" onClick={handleGoogleLogin} className="google-btn">{t('continue_with_google')}</button>

        {isLogin && (
          <p onClick={async () => { 
              if(!email) return setError(t('enter_email_error')); 
              try {
                await sendPasswordResetEmail(auth, email); 
                setSuccess(t('reset_email_sent'));
              } catch {
                setError(t('error_reset_email'));
              }
            }} 
            style={{ color: '#D4AF37', cursor: 'pointer', textAlign: 'center', fontSize: '13px', marginTop: '10px' }}>
            {t('forgot_password')}
          </p>
        )}

        <p className="toggle-text" onClick={() => setIsLogin(!isLogin)} style={{ cursor: 'pointer', marginTop: '10px', textAlign: 'center' }}>
          {isLogin ? t('no_account_signup') : t('have_account_login')}
        </p>
      </form>
    </div>
  );

  
}

export default AuthForm;