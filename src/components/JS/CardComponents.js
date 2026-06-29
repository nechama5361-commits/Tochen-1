// import React from 'react';

// // סליידר 1: פרקים חדשים
// // export const PodcastCard = React.memo(({ item }) => {
// //   const fullTitle = item.hostNameHe 
// //     ? `${item.podcastNameHe} | ${item.hostNameHe}` 
// //     : item.podcastNameHe;
//     export const PodcastCard = React.memo(({ item }) => {
//   // נשתמש בנתונים שהעברנו מה-Home.js
//   const podcastName = item.nameHe || item.podcastNameHe; 
//   const fullTitle = item.hostNameHe ? `${podcastName} | ${item.hostNameHe}` : podcastName;

//   return (
//     <a className="podcast-card-link" href={item.link}>
//       <div className="custom-podcast-card">
//         <div className="podcast-image-wrapper">
//           <img src={item.img} alt={podcastName} loading="lazy" />
//         </div>
//         <div className="podcast-card-content">
//           <div className="podcast-title-row">
//             {/* התגית מציגה עכשיו גם את כמות הפרקים וגם את שם הפודקאסט */}
//             <div className="podcast-episodes-badge">
//               <span>{item.episodesCount} פרקים</span>
//             </div>
//             {/* הכותרת המלאה מתחת */}
//             <h3 title={fullTitle}>{fullTitle}</h3>
//           </div>
//         </div>
//       </div>
//     </a>
//   );
// });
// //     <a className="podcast-card-link" href={item.link}>
// //       <div className="custom-podcast-card">
// //         <div className="podcast-image-wrapper">
// //           <img src={item.img} alt={fullTitle} loading="lazy" />
// //         </div>
// //         <div className="podcast-card-content">
// //           <div className="podcast-title-row">
// //             <div className="podcast-episodes-badge">
// //               <span>{item.episodesCount} פרקים</span>
              
// //             </div>
// //             <h3 title={fullTitle}>{fullTitle}</h3>
// //           </div>
// //         </div>
// //       </div>
// //     </a>
// //   );
// // });

// // סליידר 2: דוקו
// // export const VideoCard = React.memo(({ item }) => {
// //   return (
// //     <a className="video-card-link" href={item.link}>
// //       <div className="standard-video-card">
// //         <div className="video-image-wrapper">
// //           <img src={item.img} alt={item.videoTitleHe} loading="lazy" />
// //         </div>
// //         <div className="video-card-content">
// //           <h4>{item.videoTitleHe}</h4>
// //           {item.duration && <span className="video-duration">{item.duration}</span>}
// //         </div>
// //       </div>
// //     </a>
// //   );
// // });
// export const VideoCard = React.memo(({ item }) => {
//   return (
//     <a className="podcast-card-link" href={item.link}>
//       <div className="custom-podcast-card">
//         <div className="podcast-image-wrapper">
//           <img src={item.img} alt={item.videoTitleHe} loading="lazy" />
//         </div>
//       </div>
//     </a>
//   );
// });

// export const RecentVideoCard = React.memo(({ item }) => {
//   return (
//     // הסרתי את custom-podcast-card
//     <div className="recent-watch-card">
//       <div className="podcast-image-wrapper">
//         <img src={item.img} alt={item.videoTitleHe} loading="lazy" />
//       </div>
//       <div className="podcast-card-content">
//         <h4 className="recent-title">{item.videoTitleHe}</h4>
//       </div>
//     </div>
//   );
// });

// // סליידר 3: תכנים נבחרים עם תג שפה דינמי
// export const SpecialHorizontalCard = React.memo(({ item }) => {
//   return (
//     <div className="custom-podcast-card">
//       <div className="podcast-image-wrapper">
//         <img src={item.img} alt={item.fullTitle} loading="lazy" />
//       </div>
//       <div className="podcast-card-content">
//         <div className="podcast-title-row">
//           {/* תגית שפה */}
//           {item.languageLabel && (
//             <div className={`podcast-language-badge ${item.badgeClass}`}>
//               <span>{item.languageLabel}</span>
//             </div>
//           )}
          
//           <h3 title={item.fullTitle}>{item.fullTitle}</h3>
          
//           {/* שם האורח - מוסיפים כאן את העיצוב בתוך ה-style */}
//           {item.guestNameHe && (
//             <div 
//               title={item.guestNameHe}
//               style={{
//                 fontSize: '13px',
//                 color: '#fff', // הצבע של הזהב שלכם
//                 marginTop: '4px',
//                 whiteSpace: 'nowrap',
//                 overflow: 'hidden',
//                 textOverflow: 'ellipsis', 
//                 fontWeight: 'bold',// זה מה שיוצר את ה-3 נקודות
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

// עזר למניעת שגיאת src ריק
const getValidImg = (img) => img || "https://via.placeholder.com/150";

export const PodcastCard = React.memo(({ item }) => {
  const podcastName = item.nameHe || item.podcastNameHe; 
  const fullTitle = item.hostNameHe ? `${podcastName} | ${item.hostNameHe}` : podcastName;

  return (
    // הורדנו את ה-<a> מכאן! הניווט יתבצע ב-Home.js
    <div className="custom-podcast-card">
      <div className="podcast-image-wrapper">
        <img src={getValidImg(item.img)} alt={podcastName} loading="lazy" />
      </div>
      <div className="podcast-card-content">
        <div className="podcast-title-row">
          <div className="podcast-episodes-badge">
            <span>{item.episodesCount} פרקים</span>
          </div>
          <h3 title={fullTitle}>{fullTitle}</h3>
        </div>
      </div>
    </div>
  );
});

export const VideoCard = React.memo(({ item }) => {
  return (
    // הורדנו את ה-<a> מכאן!
    <div className="custom-podcast-card">
      <div className="podcast-image-wrapper">
        <img src={getValidImg(item.img)} alt={item.videoTitleHe} loading="lazy" />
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
  return (
    <div className="custom-podcast-card">
      <div className="podcast-image-wrapper">
        <img src={getValidImg(item.img)} alt={item.fullTitle} loading="lazy" />
      </div>
      <div className="podcast-card-content">
        <div className="podcast-title-row">
          {item.languageLabel && (
            <div className={`podcast-language-badge ${item.badgeClass}`}>
              <span>{item.languageLabel}</span>
            </div>
          )}
          
          <h3 title={item.fullTitle}>{item.fullTitle}</h3>
          
          {item.guestNameHe && (
            <div 
              title={item.guestNameHe}
              style={{
                fontSize: '13px',
                color: '#fff',
                marginTop: '4px',
                whiteSpace: 'nowrap',
                overflow: 'hidden',
                textOverflow: 'ellipsis', 
                fontWeight: 'bold',
                maxWidth: '100%',
                direction: 'rtl'
              }}
            >
              עם {item.guestNameHe}
            </div>
          )}
        </div>
      </div>
    </div>
  );
});