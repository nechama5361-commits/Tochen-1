


import React, { createContext, useContext, useEffect, useState, useRef } from "react";
import { getAuth, onAuthStateChanged } from "firebase/auth";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [showLogin, setShowLogin] = useState(false);
  const [ready, setReady] = useState(false);
  const loginTimerRef = useRef(null);

  useEffect(() => {
    const auth = getAuth();

    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setReady(true);

      // מנקים טיימר קודם אם היה, כדי למנוע race condition
      if (loginTimerRef.current) {
        clearTimeout(loginTimerRef.current);
        loginTimerRef.current = null;
      }

      if (!currentUser) {
        loginTimerRef.current = setTimeout(() => {
          setShowLogin(true);
        }, 2500); // זמן לראות אתר לפני התחברות
      } else {
        setShowLogin(false);
      }
    });

    return () => {
      unsubscribe();
      if (loginTimerRef.current) {
        clearTimeout(loginTimerRef.current);
      }
    };
  }, []);

  return (
    <AuthContext.Provider value={{ user, showLogin }}>
      {ready && children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}