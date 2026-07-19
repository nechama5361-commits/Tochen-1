import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

const resources = {
  he: {
    translation: {
      "home":"עמוד הבית",
      "coming_soon_message": "תוכן חדש בדרך...",
  "no_content_available": "אין תוכן זמין כרגע",
      "Click_for_details":"לחץ לפרטים",
      "views_label":"צופים",
      "lang_hebrew": "עברית",
  "lang_english": "אנגלית",
  "lang_yiddish": "אידיש",
      "episodes_count":"פרקים",
      "kids":"ילדים",
      "coming_soon":"עולה בקרוב",
      "built_by":"נבנה באמצעות",
      "home": "עמוד הבית",
      "podcasts": "פודקאסטים",
      "doku": "דוקו",
      "plus": "פודקאסט פלוס",
      "contact": "צור קשר",
      "greeting": "שלום",
      "login": "התחברות",
      "phone": "להאזנה טלפונית",
      "hachef_title": "הוויכוח",
    
      "view_now": "לצפייה",
      "our_espides":"הפודקאסטים שלנו",
      "new_episodes": "פרקי השבוע",
  "newsletter_join": "הצטרפו לניוזלטר שלנו",
  "email_label": "מייל",
  "subscribe_button": "הרשמה",
  "view_all": "הצג הכל",
  "podcasts_hebrew": "פודקאסטים בעברית",
  "podcasts_english": "פודקאסטים באנגלית",
  "podcasts_yiddish": "פודקאסטים באידיש",
  "contact_us": "צור קשר",
  "accessibility": "נגישות",
  "privacy_policy": "מדיניות פרטיות",
  "posts": "פוסטים",
  "terms_of_service": "תנאי שירות",
  "all_rights_reserved": " תוכן אחד. כל הזכויות שמורות.",
  "favorites": "מועדפים",
  "who_is_watching": "מי צופה?",
  "logout": "התנתק",
  "loading_content": "טוען תכנים...",
  "my_list_empty": "הרשימה שלך ריקה. הוסף תוכן כדי לראות אותו כאן!",
  "favorites": "מועדפים",
  "add_profile": "הוסף פרופיל",
  "login_title": "התחברות",
  "signup_title": "הרשמה",
  "email_label": "אימייל",
  "password_label": "סיסמה",
  "first_name": "שם פרטי",
  "last_name": "שם משפחה",
  "login_button": "התחבר",
  "signup_button": "הירשם",
  "continue_with_google": "המשך עם Google",
  "forgot_password": "שכחת סיסמה?",
  "no_account_signup": "אין חשבון? הירשם כאן",
  "have_account_login": "יש חשבון? התחבר כאן",
  "enter_email_error": "הזן אימייל",
  "reset_email_sent": "מייל שחזור נשלח",
  "error_email_exists": "המשתמש כבר קיים במערכת.",
  "error_invalid_credentials": "פרטי התחברות שגויים.",
  "error_google_login": "שגיאה בתהליך ההתחברות עם גוגל.",
  "error_reset_email": "שגיאה בשליחת מייל שחזור",
  "back_to_home":"חזרה לדף הבית",
  "hachef_des":"יודל הירש מארח את אלחנן ווסרמן",
  "contact_page": {
    "main_heading": "נשמח לשמוע מכם",
    "welcome_subtext": "יש לכם שאלה, הצעה או משוב? אנחנו כאן בשבילכם",
    "support_card_title": "תמיכה טכנית",
    "support_card_note": "לבעיות טכניות בצפייה",
    "email_card_title": "אימייל",
    "email_card_note": "נחזור אליכם תוך 24 שעות",
    "content_line_title": "קו התוכן",
    "content_line_note": "זמינים בכל שעות היממה",
    "form_header_text": "שלחו לנו הודעה",
    "inquiry_subject_label": "נושא הפנייה",
    "inquiry_options": {
      "sub_question": "שאלה על מנוי",
      "content_idea": "הצעת תוכן",
      "tech_problem": "בעיה טכנית",
      "general_feedback": "משוב כללי",
      "business_collab": "שיתוף פעולה",
      "other_reason": "אחר"
    },
    "input_name_placeholder": "שם מלא",
    "input_phone_placeholder": "טלפון",
    "input_email_placeholder": "אימייל",
    "input_message_placeholder": "תוכן ההודעה",
    "submit_form_button": "שליחת הודעה",
    "about_section_title": "למה אנחנו כאן?",
    "about_section_body": "אנחנו מאמינים שכל שאלה חשובה וכל משוב מקדם אותנו. הצוות שלנו עובד קשה כדי להביא לכם את התוכן הטוב ביותר.",
    "hotline_description": "קו חם וזמין",
    "response_duration_info": "זמן מענה",
    "activity_hours_title": "שעות פעילות",
    "week_days": {
      "work_days": "ראשון - חמישי",
      "friday_short": "שישי",
      "saturday_exit": "מוצ\"ש"
    },
    "social_media_follow": "עקבו אחרינו"
  }
  

    }
  },
  en: {
    translation: {
      "home":"home",
       "coming_soon_message": "New content coming soon...",
  "no_content_available": "No content available right now",
      "Click_for_details":"Click for details",
      "views_label":"views",
      "lang_hebrew": "Hebrew",
  "lang_english": "English",
  "lang_yiddish": "yiddish",
      "episodes_count":"episodes",
      "kids":"kids",
      "coming_soon":"Coming soon",
      "built_by":"built by",
      "home": "Home",
      "podcasts": "Podcasts",
      "doku": "Docu",
      "plus": "Podcast Plus",
      "contact": "Contact Us",
      "greeting": "Hello",
      "login": "Login",
      "phone": "Listen by Phone",
      "hachef_title": "Nadlan",
      "shmily_ungar_title": "The Shmily Ungar You Never Knew",
      "view_now": "Watch Now",
      "our_espides":"Our Espides",
      "new_episodes": "New Episodes",
  "newsletter_join": "Join Our Newsletter",
  "email_label": "Email",
  "subscribe_button": "Subscribe",
  "view_all": "View All",
  "podcasts_hebrew": "Hebrew Podcasts",
  "podcasts_english": "English Podcasts",
  "podcasts_yiddish": "Yiddish Podcasts",
  "contact_us": "Contact Us",
  "accessibility": "Accessibility",
  "privacy_policy": "Privacy Policy",
  "posts": "Posts",
  "terms_of_service": "Terms of Service",
  "all_rights_reserved": " Tochen1. All rights reserved.",
  "favorites": "Favorites",
  "who_is_watching": "Who's watching?",
  "logout": "Logout",
  "loading_content": "Loading content...",
  "my_list_empty": "Your list is empty. Add content to see it here!",
  "favorites": "Favorites",
  "add_profile": "Add Profile",
  "login_title": "Login",
  "signup_title": "Sign Up",
  "email_label": "Email",
  "password_label": "Password",
  "first_name": "First Name",
  "last_name": "Last Name",
  "login_button": "Login",
  "signup_button": "Sign Up",
  "continue_with_google": "Continue with Google",
  "forgot_password": "Forgot password?",
  "no_account_signup": "Don't have an account? Sign up here",
  "have_account_login": "Have an account? Login here",
  "enter_email_error": "Please enter email",
  "reset_email_sent": "Reset email sent",
  "error_email_exists": "User already exists.",
  "error_invalid_credentials": "Invalid credentials.",
  "error_google_login": "Error logging in with Google.",
  "error_reset_email": "Error sending reset email",
  "back_to_home":"Back to home",
  "hachef_des":"With Nathan Rosenblatt | The Secrets of the Haredi Realtor",
  
  "contact_page": {
    "main_heading": "We'd love to hear from you",
    "welcome_subtext": "Have a question, suggestion, or feedback? We are here for you",
    "support_card_title": "Technical Support",
    "support_card_note": "For technical issues with viewing",
    "email_card_title": "Email",
    "email_card_note": "We will get back to you within 24 hours",
    "content_line_title": "Content Line",
    "content_line_note": "Available 24 hours a day",
    "form_header_text": "Send us a message",
    "inquiry_subject_label": "Subject of inquiry",
    "inquiry_options": {
      "sub_question": "Subscription inquiry",
      "content_idea": "Content suggestion",
      "tech_problem": "Technical issue",
      "general_feedback": "General feedback",
      "business_collab": "Collaboration",
      "other_reason": "Other"
    },
    "input_name_placeholder": "Full Name",
    "input_phone_placeholder": "Phone",
    "input_email_placeholder": "Email",
    "input_message_placeholder": "Message content",
    "submit_form_button": "Send Message",
    "about_section_title": "Why are we here?",
    "about_section_body": "We believe every question is important and every feedback moves us forward. Our team works hard to bring you the best content.",
    "hotline_description": "Hotline available",
    "response_duration_info": "Response time",
    "activity_hours_title": "Operating Hours",
    "week_days": {
      "work_days": "Sunday - Thursday",
      "friday_short": "Friday",
      "saturday_exit": "Saturday Night"
    },
    "social_media_follow": "Follow us"
  }

  
    }
  }
};

// i18n
//   .use(LanguageDetector)
//   .use(initReactI18next)
//   .init({
//     resources,
//     fallbackLng: 'he',
//     interpolation: { escapeValue: false }
//   });

// export default i18n;
i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    // שפת ברירת המחדל למשתמשים חדשים
    lng: localStorage.getItem('i18nextLng') || 'he', 
    fallbackLng: 'he',
    
    detection: {
      // אומרים לו לחפש קודם כל בזיכרון המקומי. אם אין, הוא יעצור ולא יילך לשפת הדפדפן
      order: ['localStorage', 'htmlTag'],
      caches: ['localStorage'],
    },
    interpolation: { 
      escapeValue: false 
    }
  });

// תיקון מהיר: מוודא שרכיב ה-HTML בדפדפן מקבל את הכיוון הנכון (RTL/LTR) מיד בהרצה הראשונה
const currentLang = i18n.language || 'he';
document.documentElement.dir = currentLang === 'he' ? 'rtl' : 'ltr';
document.documentElement.lang = currentLang;

export default i18n;