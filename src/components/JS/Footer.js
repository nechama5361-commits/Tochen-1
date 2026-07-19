import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import '../CSS/Footer.css';
import { useTranslation } from 'react-i18next';
import logo from '../../images/Vonelo.png';


const Footer = () => {
  const currentYear = new Date().getFullYear();
  const [email, setEmail] = useState('');
  const [statusMessage, setStatusMessage] = useState('');
  const { t, i18n } = useTranslation();

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!email) return;

    // יוצר iframe מוסתר לשליחת הנתונים ל-vp4 מאחורי הקלעים
    const iframe = document.createElement('iframe');
    iframe.width = "1";
    iframe.height = "1";
    iframe.style.display = "none";
    iframe.src = `https://embed.vp4.me/LandingPage,bfdd631e-96d1-42d9-af4f-d98be88724f1,584047.aspx?r=1009&email=${encodeURIComponent(email)}`;

    // מוסיף ומנקה את ה-iframe מתוך ה-DOM
    document.body.appendChild(iframe);
    setTimeout(() => {
      document.body.removeChild(iframe);
    }, 5000);

    setStatusMessage('המייל נוסף בהצלחה לרשימת התפוצה!');
    setEmail('');

    // מאפס את ההודעה לאחר 4 שניות
    setTimeout(() => {
      setStatusMessage(''); // תיקון קטן: היה חסר ה-set לפני הסטייט
    }, 4000);
  };

  return (
    <footer className="main-footer">
      {/* אזור הניוזלטר - עיצוב כהה ויוקרתי משלנו */}
      {/* <div className="newsletter-wrapper">
        <span className="newsletter-title">{t('newsletter_join')}</span>
        <form onSubmit={handleSubmit} className="newsletter-form">
          <input 
            type="email" 
            placeholder={t('email_label')}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="newsletter-input"
            required 
          />
          <button type="submit" className="newsletter-button">
           {t('subscribe_button')}
          </button>
        </form>
        {statusMessage && <p className="newsletter-status">{statusMessage}</p>}
      </div> */}

      <div className="footer-container">
        {/* צד ימין - קישורים */}
        <div className="footer-links">
          <Link to="/Contact">{t('contact_us')}</Link>
          <Link to="/accessibility">{t('accessibility')}</Link>
          <a href="/privacy-policy/">{t('privacy_policy')}</a>
          {/* <Link to="/privacy">{t('privacy_policy')}</Link> */}
          <Link to="/posts">{t('posts')}</Link>
          <Link to="/terms">{t('terms_of_service')}</Link>
        </div>

        {/* מרכז - נבנה ע"י ותמונה עם קישור חיצוני תקין */}
        <div className="footer-credits">
          <span>{t('built_by') || 'נבנה ע"י'}</span>
          <a href="https://voneloSoft.com" target="_blank" rel="noopener noreferrer" className="credits-link">
            {/* שימוש במשתנה המיובא בתוך סוגריים מסולסלים */}
            <img src={logo} alt="Vonelo Logo" className="credits-logo" />
          </a>
        </div>

        {/* צד שמאל - זכויות יוצרים */}
        <div className="footer-copyright">
          © {currentYear} {t('all_rights_reserved')}
        </div>
      </div>
    </footer>
  );
};

export default Footer;