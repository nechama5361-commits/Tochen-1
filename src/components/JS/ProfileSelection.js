

import React, { useEffect, useState, useCallback, useRef } from 'react';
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

  // --- מצב המודאל להוספת פרופיל ---
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newProfileName, setNewProfileName] = useState('');
  const [isSaving, setIsSaving] = useState(false);
  const inputRef = useRef(null);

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

  // מיקוד אוטומטי בשדה הטקסט כשהמודאל נפתח
  useEffect(() => {
    if (isModalOpen && inputRef.current) {
      // טיימאאוט קצר כדי לתת לאנימציית הכניסה להתחיל לפני המיקוד
      const timer = setTimeout(() => inputRef.current?.focus(), 50);
      return () => clearTimeout(timer);
    }
  }, [isModalOpen]);

  const selectProfile = (profileId) => {
    localStorage.setItem('activeProfileId', profileId);
    navigate('/');
  };

  const openAddProfileModal = () => {
    setNewProfileName('');
    setIsModalOpen(true);
  };

  const closeAddProfileModal = () => {
    if (isSaving) return;
    setIsModalOpen(false);
    setNewProfileName('');
  };

  const handleAddProfile = async () => {
    const profileName = newProfileName.trim();
    if (!profileName || !user || isSaving) return;

    setIsSaving(true);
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
      setIsSaving(false);
    }
  };

  const handleModalKeyDown = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleAddProfile();
    } else if (e.key === 'Escape') {
      closeAddProfileModal();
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

        <div className="profile-card add-profile" onClick={openAddProfileModal}>
          <div className="profile-avatar">+</div>
          <p>{t('add_profile')}</p>
          <Link to='2.js' style={{color:'#fff' }}></Link>
        </div>
      </div>

      {/* --- מודאל הוספת פרופיל --- */}
      {isModalOpen && (
        <div className="add-profile-overlay" onClick={closeAddProfileModal}>
          <div
            className="add-profile-modal"
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
          >
            <div className="add-profile-modal-avatar">
              {newProfileName ? newProfileName.trim()[0]?.toUpperCase() : '?'}
            </div>

            <h2>{t('add_profile') || 'הוספת פרופיל'}</h2>
            <p className="add-profile-modal-subtitle">הכנס שם לפרופיל החדש</p>

            <input
              ref={inputRef}
              type="text"
              className="add-profile-input"
              value={newProfileName}
              maxLength={20}
              placeholder="שם הפרופיל"
              onChange={(e) => setNewProfileName(e.target.value)}
              onKeyDown={handleModalKeyDown}
              disabled={isSaving}
            />

            <div className="add-profile-modal-actions">
              <button
                type="button"
                className="add-profile-btn add-profile-btn-cancel"
                onClick={closeAddProfileModal}
                disabled={isSaving}
              >
                ביטול
              </button>
              <button
                type="button"
                className="add-profile-btn add-profile-btn-confirm"
                onClick={handleAddProfile}
                disabled={isSaving || newProfileName.trim() === ''}
              >
                {isSaving ? 'שומר...' : 'צור פרופיל'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default ProfileSelection;