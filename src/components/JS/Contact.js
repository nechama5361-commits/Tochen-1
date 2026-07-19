import React, { useRef, useState } from 'react';
import '../CSS/Contact.css';
import { useTranslation } from 'react-i18next';
import emailjs from '@emailjs/browser';

const Contact = () => {
  const { t, i18n } = useTranslation();
const form = useRef();
const [isSending, setIsSending] = useState(false);
  const socialLinks = [
    { name: 'Instagram', class: 'instagram', icon: 'fa-instagram', url: 'https://www.instagram.com/tochenechad/' },
    { name: 'Telegram', class: 'telegram', icon: 'fa-telegram', url: 'https://t.me/tochenehlchad' },
    { name: 'WhatsApp', class: 'whatsapp', icon: 'fa-whatsapp', url: '#' },
    { name: 'TikTok', class: 'tiktok', icon: 'fa-tiktok', url: 'https://www.tiktok.com/@tochenechad' },
    { name: 'YouTube', class: 'youtube', icon: 'fa-youtube', url: 'https://www.youtube.com/@%D7%AA%D7%95%D7%9B%D7%9F_%D7%90%D7%97%D7%93' },
    { name: 'Facebook', class: 'facebook', icon: 'fa-facebook-f', url: 'https://www.facebook.com/profile.php?id=61577051746332' }
  ];
  // ---------------
  
  // בדיקה האם השפה הנוכחית היא עברית
  const isRtl = i18n.language === 'he';
  const handleSubmit = (e) => {
  e.preventDefault();
  setIsSending(true);

  emailjs.sendForm('service_2biviuk', 'template_17kowjq', form.current, '24s3HKyBk7bbYTamY')
    .then(() => {
      alert('ההודעה נשלחה בהצלחה!');
      form.current.reset();
    })
    .catch((error) => {
      console.log('שגיאה בשליחה:', error);
      alert('שגיאה בשליחה, נסה שוב.');
    })
    .finally(() => {
      setIsSending(false);
    });
};
//   const handleSubmit = (e) => {
//   e.preventDefault();

//   emailjs.sendForm('service_2biviuk', 'template_17kowjq', form.current, '24s3HKyBk7bbYTamY')
//     .then(() => {
//       alert('ההודעה נשלחה בהצלחה!');
//       form.current.reset();
//     })
//     .catch((error) => {
//       console.log('שגיאה בשליחה:', error);
//       alert('שגיאה בשליחה, נסה שוב.');
//     });
// };
  return (
    // הוספת הקלאס rtl או ltr באופן דינמי
    <div className={`contact-page ${isRtl ? 'rtl' : 'ltr'}`}>
      
      {/* Header Section */}
      <div className="contact-top">
        <div className="icon-main-wrapper">
          <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#ffc107" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
          </svg>
        </div>
        <h1>{t('contact_page.main_heading')}</h1>
        <p className="subtitle">{t('contact_page.welcome_subtext')}</p>
      </div>

      {/* Info Cards Row */}
      <div className="info-cards-container">
        {/* כרטיס תמיכה */}
        {/* <div className="info-card">
          <div className="card-icon-box purple">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M3 18v-6a9 9 0 0 1 18 0v6"></path>
              <path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z"></path>
            </svg>
          </div>
          <h3>{t('contact_page.support_card_title')}</h3>
          <p className="card-number" style={{ direction: 'ltr' }}>02-3131401</p>
          <p className="card-subtext">{t('contact_page.support_card_note')}</p>
        </div> */}

        {/* כרטיס אימייל */}
        <div className="info-card">
          <div className="card-icon-box cyan">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
              <polyline points="22,6 12,13 2,6"></polyline>
            </svg>
          </div>
          <h3>{t('contact_page.email_card_title')}</h3>
          <p className="card-link-text">t023131400@gmail.com
</p>
          <p className="card-subtext">{t('contact_page.email_card_note')}</p>
        </div>

        {/* כרטיס קו התוכן */}
        <div className="info-card">
          <div className="card-icon-box yellow">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="black" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
            </svg>
          </div>
          <h3>{t('contact_page.content_line_title')}</h3>
          <p className="card-number" style={{ direction: 'ltr' }}>02-3766400</p>
          <p className="card-subtext">{t('contact_page.content_line_note')}</p>
        </div>
      </div>

      {/* Main Grid */}
      <div className="contact-main-grid">
        
        {/* Form Container */}
        <form ref={form} onSubmit={handleSubmit}>
    <div className="input-group">
        <div className="field">
            <label>{t('contact_page.input_name_placeholder')}</label>
            <input type="text" name="name" placeholder={t('contact_page.input_name_placeholder')} required />
        </div>
        <div className="field">
            <label>{t('contact_page.input_phone_placeholder')}</label>
            <input type="text" name="phone" placeholder="050-000000" />
        </div>
    </div>

    <label>{t('contact_page.input_email_placeholder')}</label>
    <input type="email" name="email" placeholder="your@gmail.com" required />

    <label>{t('contact_page.input_message_placeholder')}</label>
    <textarea name="message" placeholder={t('contact_page.input_message_placeholder')} required></textarea>
    <button type="submit" className="form-submit-btn" disabled={isSending}>
  {isSending ? '...' : t('contact_page.submit_form_button')}
</button>

    {/* <button type="submit" className="form-submit-btn">{t('contact_page.submit_form_button')}</button> */}
</form>
        {/* <div className="form-container">
          <h2>{t('contact_page.form_header_text')}</h2>
          <form onSubmit={handleSubmit}>
           
            <div className="input-group">
              <div className="field">
                <label>{t('contact_page.input_name_placeholder')}</label>
                <input type="text" placeholder={t('contact_page.input_name_placeholder')} />
              </div>
              <div className="field">
                <label>{t('contact_page.input_phone_placeholder')}</label>
                <input type="text" placeholder="050-000000" />
              </div>
            </div>

            <label>{t('contact_page.input_email_placeholder')}</label>
            <input type="email" placeholder="your@gmail.com" />

            <label>{t('contact_page.input_message_placeholder')}</label>
            <textarea placeholder={t('contact_page.input_message_placeholder')}></textarea>

            <button type="submit" className="form-submit-btn">{t('contact_page.submit_form_button')}</button>
          </form>
        </div> */}

        {/* Side Panels */}
        <div className="side-panels">
          {/* <div className="side-panel">
            <h3>{t('contact_page.about_section_title')}</h3>
            <p>{t('contact_page.about_section_body')}</p>
            <div className="stat-row">
              <div className="stat-item">
                <span className="stat-value">24/7</span>
                <span className="stat-label">{t('contact_page.hotline_description')}</span>
              </div>
              <div className="stat-item">
                <span className="stat-value">24h</span>
                <span className="stat-label">{t('contact_page.response_duration_info')}</span>
              </div>
            </div>
          </div> */}

          <div className="side-panel">
            <h3>{t('contact_page.activity_hours_title')}</h3>
            <ul className="hours-list">
              <li><span>{t('contact_page.week_days.work_days')}</span> <span>09:00-22:00</span></li>
              <li><span>{t('contact_page.week_days.friday_short')}</span> <span>09:00-13:00</span></li>
              <li><span>{t('contact_page.week_days.saturday_exit')}</span> <span>20:00-23:00</span></li>
            </ul>
          </div>

          <div className="side-panel">
            <h3 className="social-title">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#ffc107" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={isRtl ? {marginLeft: '8px'} : {marginRight: '8px'}}>
                <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
                <circle cx="9" cy="7" r="4"></circle>
                <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
                <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
              </svg>
              {t('contact_page.social_media_follow')}
            </h3>
            <div className="social-grid">
  {socialLinks.map(link => (
    <a 
      key={link.name} 
      href={link.url} 
      target="_blank" 
      rel="noreferrer" 
      className={`social-card ${link.class}`}
    >
      {/* <i className={`fa-brands ${link.icon}`}></i> */}
      <div className="label">{link.name}</div>
    </a>
  ))}
</div>
            {/* <div className="social-grid">
              {['WhatsApp', 'Telegram', 'Instagram', 'Facebook', 'YouTube', 'TikTok'].map(plat => (
                <div key={plat} className={`social-btn ${plat.toLowerCase()}`}>{plat}</div>
              ))}
            </div> */}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;