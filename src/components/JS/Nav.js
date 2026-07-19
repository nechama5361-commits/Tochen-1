


import React, { useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { signOut, onAuthStateChanged, getAuth } from 'firebase/auth'; 
import { useTranslation } from 'react-i18next';
import { collection, getDocs } from 'firebase/firestore';
import { db } from '../../firebase'; 
import '../CSS/Navbar.css'; 

import logoImg from '../../images/Logo.png';
import VideoPlayer from '../JS/VideoPlayer';

// --- קבועים: אילו קטגוריות נשארות "בקרוב" (לפי שם, לא לפי מיקום) ---
const COMING_SOON_NAMES = ['פודקאסט פלוס', 'Podcast Plus', 'ילדים', 'Kids'];
const isComingSoon = (cat) =>
  COMING_SOON_NAMES.includes(cat.nameHe) || COMING_SOON_NAMES.includes(cat.nameEn);

// --- מיפוי: קטגוריות שצריכות לנווט לעמוד ייעודי במקום לעמוד קטגוריה גנרי ---
// המפתח הוא ה-Document ID של הקטגוריה ב-Firestore, הערך הוא הנתיב הרצוי
const CATEGORY_ROUTE_OVERRIDES = {
  'of2gAlPDk2pnp7vZespY': '/podcasts', // קטגוריית "פודקאסטים"
};

const getCategoryLink = (cat) => {
  if (isComingSoon(cat)) return '';
  return CATEGORY_ROUTE_OVERRIDES[cat.id] || `/category/${cat.id}`;
};

const CATEGORIES_CACHE_KEY = 'nav_categories_cache_v1';

const Nav = ({ onLoginClick }) => {
    const [isScrolled, setIsScrolled] = useState(false);
  const [user, setUser] = useState(null);
  const [showLogout, setShowLogout] = useState(false);
  const navigate = useNavigate();
  const { t, i18n } = useTranslation();
  const [showPhoneTooltip, setShowPhoneTooltip] = useState(false);
  const [showLangMenu, setShowLangMenu] = useState(false);

  const [items, setItems] = useState([]);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  
  const [selectedVideo, setSelectedVideo] = useState(null);
  const searchRef = useRef(null);
  const auth = getAuth(); 
  const [videoModalOpen, setVideoModalOpen] = useState(false);
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    const fetchItemsForSearch = async () => {
      try {
        const querySnapshot = await getDocs(collection(db, "videos"));
        const fetchedItems = querySnapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        }));
        setItems(fetchedItems);
      } catch (error) {
        console.error("שגיאה בשליפת videos:", error);
      }
    };
    fetchItemsForSearch();
  }, []);

  useEffect(() => {
    // 1. טעינה מיידית מקאש מקומי (אם קיים) - מונע קפיצה/ריקנות בפתיחת העמוד
    try {
      const cached = localStorage.getItem(CATEGORIES_CACHE_KEY);
      if (cached) {
        setCategories(JSON.parse(cached));
      }
    } catch (e) {
      console.error('Error reading categories cache', e);
    }

    // 2. משיכה עדכנית מה-DB ברקע, ועדכון הקאש
    const fetchCategories = async () => {
      try {
        const snap = await getDocs(collection(db, 'categories'));
        const cats = snap.docs
          .map(d => ({ id: d.id, ...d.data() }))
          .sort((a, b) => (a.createdAt?.seconds || 0) - (b.createdAt?.seconds || 0));
        setCategories(cats);
        localStorage.setItem(CATEGORIES_CACHE_KEY, JSON.stringify(cats));
      } catch (e) {
        console.error('Error fetching categories', e);
      }
    };
    fetchCategories();
  }, []);

  const handleSearch = (query) => {
    setSearchQuery(query);
    if (!query.trim()) {
      setSearchResults([]);
      return;
    }

    const lowerCaseQuery = query.toLowerCase().trim();
    const filtered = items.filter(item => {
      if (!item) return false;
      const searchInObject = (obj) => {
        for (let key in obj) {
          if (Object.prototype.hasOwnProperty.call(obj, key)) {
            const value = obj[key];
            if (typeof value === 'string' && value.toLowerCase().includes(lowerCaseQuery)) return true;
            if (typeof value === 'number' && String(value).includes(lowerCaseQuery)) return true;
            if (typeof value === 'object' && value !== null && searchInObject(value)) return true;
          }
        }
        return false;
      };
      return searchInObject(item);
    });
    setSearchResults(filtered);
  };

  const changeLanguage = (lng) => {
    i18n.changeLanguage(lng);
    document.body.dir = i18n.dir();
    setShowLangMenu(false);
  };

  const handleLogout = async () => {
    try {
      await signOut(auth);
      setUser(null);
      setShowLogout(false);
      navigate('/', { replace: true });
    } catch (error) {
      console.error("Error signing out: ", error);
    }
  };
  

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);

    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setIsSearchOpen(false);
        setSelectedVideo(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    const handleClickOutside = (event) => {
      if (searchRef.current && !searchRef.current.contains(event.target) && !event.target.closest('.search-toggle-btn')) {
        setIsSearchOpen(false);
        setSearchQuery('');
        setSearchResults([]);
      }
    };
    window.addEventListener('mousedown', handleClickOutside);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('mousedown', handleClickOutside);
      unsubscribe();
    };
  }, [auth]);

  return (
    <>
    <nav className={`navbar ${isScrolled ? 'scrolled' : 'transparent'}`}>
      {/* <nav className="navbar"> */}
        
        {/* ימין: לוגו */}
        <div className="nav-right">
          <Link to="/" className="nav-logo-link">
            {/* <img src={logoImg} alt="Logo" className="nav-logo-img" /> */}
          </Link>
        </div>

        {/* מרכז: תפריט ניווט */}
        <div className="nav-center">
          <ul className="nav-links">

            <li className="premium-nav-item">
              <Link to="/">{t('home')}</Link>
            </li>

            {categories.map((cat) => {
              const comingSoon = isComingSoon(cat);
              return (
                <li key={cat.id} className={`premium-nav-item ${comingSoon ? 'coming-soon' : ''}`}>
                  <Link to={getCategoryLink(cat)}>
                    {i18n.language === 'en' ? (cat.nameEn || cat.nameHe) : cat.nameHe}
                  </Link>
                </li>
              );
            })}

            <li className="premium-nav-item">
              <Link to="/contact">{t('contact')}</Link>
            </li>

          </ul>
        </div>

        {/* שמאל: כפתורי פעולה */}
        <div className="nav-left">
          
          {/* כפתור חיפוש */}
          <div className="nav-action-wrapper">
            <button className={`search-toggle-btn ${isSearchOpen ? 'active' : ''}`} onClick={() => setIsSearchOpen(!isSearchOpen)} title="חיפוש">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="11" cy="11" r="8"></circle>
                <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
              </svg>
            </button>

            {isSearchOpen && (
              <div className="mini-search-dropdown animated-dropdown" ref={searchRef}>
                <div className="mini-search-header">
                  <input
                    type="text"
                    placeholder={i18n.language === 'he' ? 'חפש סרטון...' : 'Search video...'}
                    value={searchQuery}
                    onChange={(e) => handleSearch(e.target.value)}
                    autoFocus
                    className="mini-search-input"
                  />
                </div>
                <div className="mini-search-results-wrapper custom-scrollbar">
                  {searchResults.length > 0 ? (
                    <ul className="mini-search-results-list">
                      {searchResults.map((item, index) => (
                        <li key={item.id || index} className="mini-search-result-item" onClick={() => { setSelectedVideo(item); setIsSearchOpen(false); setSearchQuery(''); setSearchResults([]); }}>
                          <div className="mini-result-wrapper-btn">
                            <div className="mini-result-title">
                              {i18n.language === 'he' ? item.titleHe || item.titleEn : item.titleEn || item.titleHe}
                            </div>
                          </div>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    searchQuery && <div className="mini-no-results">{i18n.language === 'he' ? 'אין תוצאות' : 'No results'}</div>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* משתמש מחובר / התחברות */}
          <div 
            className="nav-action-wrapper nav-user-container user-avatar-wrapper"
            onMouseEnter={() => setShowLogout(true)}
            onMouseLeave={() => setShowLogout(false)}
          >
            {user ? (
              <button className="user-avatar-btn">
                {(user.displayName || 'מ').trim().charAt(0)}
              </button>
            ) : (
              <button
  className="login-btn"
  onClick={() => (onLoginClick ? onLoginClick() : navigate('/'))}
>
  {t('login')}
</button>
              // <button className="login-btn" onClick={() => navigate('/')}>
              //   {t('login')}
              // </button>
            )}
            
            {user && showLogout && (
              <div className="user-dropdown-menu animated-dropdown">
                <Link to="/my-list" className="dropdown-item">{t('favorites')}</Link>
                <div className="dropdown-divider"></div>
                <Link to="/profiles" className="dropdown-item">{t('who_is_watching')}</Link>
                <div className="dropdown-divider"></div>
                <button onClick={handleLogout} className="dropdown-item logout-item">{t('logout')}</button>
              </div>
            )}
          </div>

          {/* בחירת שפות */}
          <div 
            className="nav-action-wrapper nav-user-container"
            onMouseEnter={() => setShowLangMenu(true)}
            onMouseLeave={() => setShowLangMenu(false)}
          >
            <button className="lang-select-btn">
              {i18n.language === 'he' ? 'He' : 'En'}
            </button>

            {showLangMenu && (
              <div className="user-dropdown-menu animated-dropdown">
                <button onClick={() => changeLanguage('he')} className="dropdown-item">He</button>
                <div className="dropdown-divider"></div>
                <button onClick={() => changeLanguage('en')} className="dropdown-item">En</button>
              </div>
            )}
          </div>

{/*          
          <div 
            className="nav-action-wrapper phone-button-container"
            onMouseEnter={() => setShowPhoneTooltip(true)}
            onMouseLeave={() => setShowPhoneTooltip(false)}
          >
            <a href="tel:023766400" className="phone-icon-link">
              <button className="phone-custom-yellow-btn" aria-label={t('phone')}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
              </button>
            </a>

            {showPhoneTooltip && (
              <div className="phone-number-tooltip animated-dropdown">02-3766400</div>
            )}
          </div> */}

        </div>
      </nav>

      {/* מודאל וידאו */}
      {selectedVideo && (
        <div className="video-modal-overlay animated-fade" onClick={() => setSelectedVideo(null)}>
          <div className="video-modal-content animated-scale" onClick={(e) => e.stopPropagation()}>
            
            {/* <button className="close-video-btn" onClick={() => setSelectedVideo(null)}>✕</button> */}
            
            <VideoPlayer 
  url={selectedVideo.videoUrl} 
  title={i18n.language === 'he' ? selectedVideo.titleHe || selectedVideo.titleEn : selectedVideo.titleEn || selectedVideo.titleHe} 
  videoId={selectedVideo.id} 
  user={user}
  profileId={localStorage.getItem('activeProfileId')}
  onClose={() => setSelectedVideo(null)} 
/>
          </div>
        </div>
      )}
      
    </>
  );
};

export default Nav;