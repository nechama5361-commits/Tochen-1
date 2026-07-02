import React, { useState, useEffect, useRef } from 'react';
import '../CSS/AccessibilityWidget.css';

/**
 * כפתור נגישות צף - עומד בדרישות תקנות שוויון זכויות לאנשים עם מוגבלות
 * (התאמות נגישות לשירות), תשע"ג-2013.
 *
 * שימוש: להוסיף <AccessibilityWidget /> פעם אחת בקומפוננטת App / Layout הראשית,
 * כך שהוא יופיע בכל דפי האתר.
 */

const FONT_STEP = 0.1;   // 10% בכל לחיצה
const MAX_FONT_SCALE = 1.5;
const MIN_FONT_SCALE = 1;

const defaultSettings = {
  fontScale: 1,
  highContrast: false,
  grayscale: false,
  underlineLinks: false,
  stopAnimations: false,
  readableFont: false,
};

const AccessibilityWidget = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [settings, setSettings] = useState(defaultSettings);
  const panelRef = useRef(null);

  // טעינת הגדרות שמורות מה-localStorage בעת עליית הרכיב
  useEffect(() => {
    try {
      const saved = localStorage.getItem('accessibility-settings');
      if (saved) {
        setSettings(JSON.parse(saved));
      }
    } catch (e) {
      console.error('שגיאה בטעינת הגדרות נגישות:', e);
    }
  }, []);

  // החלת ההגדרות על ה-body בכל שינוי
  useEffect(() => {
    const body = document.body;

    document.documentElement.style.setProperty('--a11y-font-scale', settings.fontScale);
    body.classList.toggle('a11y-high-contrast', settings.highContrast);
    body.classList.toggle('a11y-grayscale', settings.grayscale);
    body.classList.toggle('a11y-underline-links', settings.underlineLinks);
    body.classList.toggle('a11y-stop-animations', settings.stopAnimations);
    body.classList.toggle('a11y-readable-font', settings.readableFont);

    try {
      localStorage.setItem('accessibility-settings', JSON.stringify(settings));
    } catch (e) {
      console.error('שגיאה בשמירת הגדרות נגישות:', e);
    }
  }, [settings]);

  // סגירה בלחיצה מחוץ לפאנל
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        panelRef.current &&
        !panelRef.current.contains(event.target) &&
        !event.target.closest('.a11y-toggle-btn')
      ) {
        setIsOpen(false);
      }
    };
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    window.addEventListener('mousedown', handleClickOutside);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('mousedown', handleClickOutside);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const increaseFont = () => {
    setSettings((prev) => ({
      ...prev,
      fontScale: Math.min(MAX_FONT_SCALE, +(prev.fontScale + FONT_STEP).toFixed(2)),
    }));
  };

  const decreaseFont = () => {
    setSettings((prev) => ({
      ...prev,
      fontScale: Math.max(MIN_FONT_SCALE, +(prev.fontScale - FONT_STEP).toFixed(2)),
    }));
  };

  const toggle = (key) => {
    setSettings((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const resetAll = () => {
    setSettings(defaultSettings);
  };

  return (
    <>
      <button
        className="a11y-toggle-btn"
        onClick={() => setIsOpen((v) => !v)}
        aria-label="פתיחת תפריט נגישות"
        aria-expanded={isOpen}
        title="נגישות"
      >
        <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="4" r="2" />
          <path d="M19 7c-2.5 1-5 1.5-7 1.5S7.5 8 5 7" />
          <path d="M12 8.5v5" />
          <path d="M8 21l2-7.5" />
          <path d="M16 21l-2-7.5" />
          <path d="M8 12h8" />
        </svg>
      </button>

      {isOpen && (
        <div className="a11y-panel" ref={panelRef} role="dialog" aria-label="אפשרויות נגישות">
          <div className="a11y-panel-header">
            <span>תפריט נגישות</span>
            <button className="a11y-close-btn" onClick={() => setIsOpen(false)} aria-label="סגירה">✕</button>
          </div>

          <div className="a11y-panel-body">
            <div className="a11y-font-row">
              <span className="a11y-item-label">גודל טקסט</span>
              <div className="a11y-font-controls">
                <button onClick={decreaseFont} aria-label="הקטנת טקסט">א-</button>
                <button onClick={increaseFont} aria-label="הגדלת טקסט">א+</button>
              </div>
            </div>

            <button
              className={`a11y-option-btn ${settings.highContrast ? 'active' : ''}`}
              onClick={() => toggle('highContrast')}
            >
              ניגודיות גבוהה
            </button>

            <button
              className={`a11y-option-btn ${settings.grayscale ? 'active' : ''}`}
              onClick={() => toggle('grayscale')}
            >
              גווני אפור
            </button>

            <button
              className={`a11y-option-btn ${settings.underlineLinks ? 'active' : ''}`}
              onClick={() => toggle('underlineLinks')}
            >
              הדגשת קישורים
            </button>

            <button
              className={`a11y-option-btn ${settings.readableFont ? 'active' : ''}`}
              onClick={() => toggle('readableFont')}
            >
              גופן קריא
            </button>

            <button
              className={`a11y-option-btn ${settings.stopAnimations ? 'active' : ''}`}
              onClick={() => toggle('stopAnimations')}
            >
              עצירת אנימציות
            </button>

            <button className="a11y-reset-btn" onClick={resetAll}>
              איפוס הגדרות
            </button>
          </div>

          <div className="a11y-panel-footer">
            <a href="/accessibility">הצהרת נגישות מלאה</a>
          </div>
        </div>
      )}
    </>
  );
};

export default AccessibilityWidget;