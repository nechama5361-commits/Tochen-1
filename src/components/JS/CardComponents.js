// import React from 'react';
// import { useTranslation } from 'react-i18next';

// // עזר למניעת שגיאת src ריק
// const getValidImg = (img) => img || "https://via.placeholder.com/150";


// export const PodcastCard = React.memo(({ item }) => {
//   const { t } = useTranslation();

//   const podcastName = item.nameHe || item.podcastNameHe; 
//   const fullTitle = item.hostNameHe ? `${podcastName} | ${item.hostNameHe}` : podcastName;

//   return (
//     // הורדנו את ה-<a> מכאן! הניווט יתבצע ב-Home.js
//     <div className="custom-podcast-card">
//       <div className="podcast-image-wrapper">
//         <img src={getValidImg(item.img)} alt={podcastName} loading="lazy" />
//       </div>
//       <div className="podcast-card-content">
//         <div className="podcast-title-row">
//           <div className="podcast-episodes-badge">
//             <span>{item.episodesCount} {t('episodes_count')}</span>
//             {/* <span>{t('episodes_count', { count: item.episodesCount })}</span> */}
//             {/* <span>{item.episodesCount} פרקים</span> */}
//           </div>
//           <h3 title={fullTitle}>{fullTitle}</h3>
//         </div>
//       </div>
//     </div>
//   );
// });

// export const VideoCard = React.memo(({ item }) => {
//   return (
//     // הורדנו את ה-<a> מכאן!
//     <div className="custom-podcast-card">
//       <div className="podcast-image-wrapper">
//         <img src={getValidImg(item.img)} alt={item.videoTitleHe} loading="lazy" />
//       </div>
//     </div>
//   );
// });

// export const RecentVideoCard = React.memo(({ item }) => {
//   return (
//     <div className="recent-watch-card">
//       <div className="podcast-image-wrapper">
//         <img src={getValidImg(item.img)} alt={item.videoTitleHe} loading="lazy" />
//       </div>
//       <div className="podcast-card-content">
//         <h4 className="recent-title">{item.videoTitleHe}</h4>
//       </div>
//     </div>
//   );
// });

// export const SpecialHorizontalCard = React.memo(({ item }) => {
  
//   return (
//     <div className="custom-podcast-card">
//       <div className="podcast-image-wrapper">
//         <img src={getValidImg(item.img)} alt={item.fullTitle} loading="lazy" />
//       </div>
//       <div className="podcast-card-content">
//         <div className="podcast-title-row">
//           {item.languageLabel && (
//             <div className={`podcast-language-badge ${item.badgeClass}`}>
//               <span>{item.languageLabel}</span>
//             </div>
//           )}
          
//           <h3 title={item.fullTitle}>{item.fullTitle}</h3>
          
//           {item.guestNameHe && (
//             <div 
//               title={item.guestNameHe}
//               style={{
//                 fontSize: '13px',
//                 color: '#fff',
//                 marginTop: '4px',
//                 whiteSpace: 'nowrap',
//                 overflow: 'hidden',
//                 textOverflow: 'ellipsis', 
//                 fontWeight: 'bold',
//                 maxWidth: '100%',
//                 direction: 'rtl'
//               }}
//             >
//               עם {item.guestNameHe}
//             </div>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// });









import React from 'react';
import { useTranslation } from 'react-i18next';

// עזר למניעת שגיאת src ריק
const getValidImg = (img) => img || "https://via.placeholder.com/150";

// ===== פונקציות עזר משותפות =====
const LANGUAGE_KEY_MAP = {
  'עברית': 'lang_hebrew',
  'אנגלית': 'lang_english',
  'אידיש': 'lang_yiddish',
  'hebrew': 'lang_hebrew',
  'english': 'lang_english',
  'yiddish': 'lang_yiddish',
};

const getLanguageLabel = (videoLanguage, t) => {
  if (!videoLanguage) return null;
  const key = LANGUAGE_KEY_MAP[videoLanguage.toLowerCase()] || LANGUAGE_KEY_MAP[videoLanguage];
  return key ? t(key) : videoLanguage;
};

const formatViews = (views) => {
  if (views === undefined || views === null) return null;
  if (views >= 1000000) return (views / 1000000).toFixed(1).replace('.0', '') + 'M';
  if (views >= 1000) return (views / 1000).toFixed(1).replace('.0', '') + 'K';
  return views.toString();
};

// בוחר כותרת לפי שפת האתר
const getLocalizedTitle = (item, i18n) => {
  return i18n.language === 'en'
    ? (item.titleEn || item.titleHe)
    : (item.titleHe || item.titleEn);
};
// ================================================================

// export const PodcastCard = React.memo(({ item }) => {
//   const { t } = useTranslation();

//   const podcastName = item.nameHe || item.podcastNameHe; 
//   const fullTitle = item.hostNameHe ? `${podcastName} | ${item.hostNameHe}` : podcastName;

//   return (
//     <div className="custom-podcast-card">
//       <div className="podcast-image-wrapper">
//         <img src={getValidImg(item.img)} alt={podcastName} loading="lazy" />
//       </div>
//       <div className="podcast-card-content">
//         <div className="podcast-title-row">
//           <div className="podcast-episodes-badge">
//             <span>{item.episodesCount} {t('episodes_count')}</span>
//           </div>
//           <h3 title={fullTitle}>{fullTitle}</h3>
//         </div>
//       </div>
//     </div>
//   );
// });
// export const PodcastCard = React.memo(({ item }) => {
//   const { t } = useTranslation();
//   const podcastName = item.nameHe || item.podcastNameHe; 
//   const fullTitle = item.hostNameHe ? `${podcastName} | ${item.hostNameHe}` : podcastName;

//   return (
//     <div className="custom-podcast-card">
//       <div className="podcast-image-wrapper podcast-image-wrapper--square">
//         <img src={getValidImg(item.img)} alt={podcastName} loading="lazy" />
//       </div>
//       <div className="podcast-card-content">
//         <div className="podcast-title-row">
//           <div className="podcast-episodes-badge">
//             <span>{item.episodesCount} {t('episodes_count')}</span>
//           </div>
//           <h3 title={fullTitle}>{fullTitle}</h3>
//         </div>
//       </div>
//     </div>
//   );
// });
// export const PodcastCard = React.memo(({ item }) => {
//   const { t, i18n } = useTranslation();
//   const podcastName = i18n.language === 'en'
//     ? (item.nameEn || item.nameHe || item.podcastNameHe)
//     : (item.nameHe || item.podcastNameHe);
//   const hostName = i18n.language === 'en'
//     ? (item.hostNameEn || item.hostNameHe)
//     : item.hostNameHe;
//   const fullTitle = hostName ? `${podcastName} | ${hostName}` : podcastName;

//   return (
//     <div className="custom-podcast-card">
//       <div className="podcast-image-wrapper podcast-image-wrapper--square">
//         <img src={getValidImg(item.img)} alt={podcastName} loading="lazy" />
//       </div>
//       <div className="podcast-card-content">
//         <div className="podcast-title-row">
//           <div className="podcast-episodes-badge">
//             <span>{item.episodesCount} {t('episodes_count')}</span>
//           </div>
//           <h3 title={fullTitle}>{fullTitle}</h3>
//         </div>
//       </div>
//     </div>
//   );
// });
export const PodcastCard = React.memo(({ item }) => {
  const { t, i18n } = useTranslation();
  const podcastName = i18n.language === 'en'
    ? (item.nameEn || item.nameHe || item.podcastNameHe)
    : (item.nameHe || item.podcastNameHe);

  return (
    <div className="custom-podcast-card">
      <div className="podcast-image-wrapper podcast-image-wrapper--square">
        <img src={getValidImg(item.img)} alt={podcastName} loading="lazy" />
      </div>
      <div className="podcast-card-content">
        <div className="podcast-title-row">
          <div className="podcast-episodes-badge">
            <span>{item.episodesCount} {t('episodes_count')}</span>
          </div>
          <h3 title={podcastName}>{podcastName}</h3>
        </div>
      </div>
    </div>
  );
});
export const VideoCard = React.memo(({ item }) => {
  const { t } = useTranslation();
  const languageLabel = getLanguageLabel(item.videoLanguage, t);
  const viewsLabel = formatViews(item.views);

  return (
    <div className="custom-podcast-card">
      <div className="podcast-image-wrapper">
        <img src={getValidImg(item.img)} alt={item.videoTitleHe} loading="lazy" />
      </div>
      <div className="podcast-card-content">
        <div className="podcast-meta-row">
          {languageLabel && <span className="meta-language">{languageLabel}</span>}
          {viewsLabel && <span className="meta-views">{viewsLabel}</span>}
        </div>
      </div>
    </div>
  );
});

export const RecentVideoCard = React.memo(({ item }) => {
  return (
    <div className="recent-watch-card">
      <div className="podcast-image-wrapper">
        <img src={getValidImg(item.img)} alt={item.videoTitleHe} loading="lazy" />
      </div>
      <div className="podcast-card-content">
        <h4 className="recent-title">{item.videoTitleHe}</h4>
      </div>
    </div>
  );
});

export const SpecialHorizontalCard = React.memo(({ item }) => {
  const { t, i18n } = useTranslation();
  const languageLabel = getLanguageLabel(item.videoLanguage, t);
  const viewsLabel = formatViews(item.views);
  const title = getLocalizedTitle(item, i18n);

  return (
    <div className="custom-podcast-card">
      <div className="podcast-image-wrapper">
        {item.episodeNumber && (
          <div className="episode-number-badge">{item.episodeNumber}</div>
        )}
        {item.duration && (
          <div className="episode-duration-badge">{item.duration}</div>
        )}
        <img src={getValidImg(item.img)} alt={title} loading="lazy" />
      </div>
      <div className="podcast-card-content">
        <div className="title-language-row">
          <h3 title={title}>{title}</h3>
          {languageLabel && <span className="meta-language-pill">{languageLabel}</span>}
        </div>

    

        {viewsLabel && (
          <div className="meta-views">{viewsLabel}</div>
        )}
      </div>
    </div>
  );
});