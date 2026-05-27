import React from 'react';

// סליידר 1: פרקים חדשים
export const PodcastCard = React.memo(({ item }) => {
  const fullTitle = item.hostNameHe 
    ? `${item.podcastNameHe} | ${item.hostNameHe}` 
    : item.podcastNameHe;

  return (
    <a className="podcast-card-link" href={item.link}>
      <div className="custom-podcast-card">
        <div className="podcast-image-wrapper">
          <img src={item.img} alt={fullTitle} loading="lazy" />
        </div>
        <div className="podcast-card-content">
          <div className="podcast-title-row">
            <div className="podcast-episodes-badge">
              <span>{item.episodesCount} פרקים</span>
              <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 2C6.48 2 2 6.48 2 12v7c0 1.1.9 2 2 2h3v-8H4v-1c0-4.41 3.59-8 8-8s8 3.59 8 8v1h-3v8h3c1.1 0 2-.9 2-2v-7c0-5.52-4.48-10-10-10z"/>
              </svg>
            </div>
            <h3 title={fullTitle}>{fullTitle}</h3>
          </div>
        </div>
      </div>
    </a>
  );
});

// סליידר 2: דוקו
export const VideoCard = React.memo(({ item }) => {
  return (
    <a className="video-card-link" href={item.link}>
      <div className="standard-video-card">
        <div className="video-image-wrapper">
          <img src={item.img} alt={item.videoTitleHe} loading="lazy" />
        </div>
        <div className="video-card-content">
          <h4>{item.videoTitleHe}</h4>
          {item.duration && <span className="video-duration">{item.duration}</span>}
        </div>
      </div>
    </a>
  );
});

// סליידר 3: תכנים נבחרים עם תג שפה דינמי
export const SpecialHorizontalCard = React.memo(({ item }) => {
  return (
    <a className="podcast-card-link" href={item.link}>
      <div className="custom-podcast-card">
        <div className="podcast-image-wrapper">
          <img src={item.img} alt={item.fullTitle} loading="lazy" />
        </div>
        <div className="podcast-card-content">
          <div className="podcast-title-row">
            <div className={`podcast-language-badge ${item.badgeClass}`}>
              <span>{item.languageLabel}</span>
            </div>
            <h3 title={item.fullTitle}>{item.fullTitle}</h3>
          </div>
        </div>
      </div>
    </a>
  );
});