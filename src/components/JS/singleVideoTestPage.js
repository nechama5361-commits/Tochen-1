import React from 'react';
import ReactPlayer from 'react-player';

const SingleVideoTestPage = () => {
  // הכתובת הישירה של הסטרים מתוך BunnyCDN
  const testVideoUrl = "https://vz-a6794448-29d.b-cdn.net/f071201e-d1a9-466a-ad38-3cccbea1632e/playlist.m3u8";

  return (
    <div style={styles.pageWrapper}>
      <div style={styles.videoContainer}>
        <ReactPlayer
          url={testVideoUrl}
          controls={true}
          playing={true}
          width="100%"
          height="100%"
          config={{
            file: {
              forceHLS: true, // מאלץ שימוש בפרוטוקול HLS עבור קובץ ה-m3u8
              hlsOptions: {
                enableWorker: false,
                // פותר בעיות אימות מול שרתי BunnyCDN שעלולות לגרום לחסימת הוידאו
                xhrSetup: function (xhr) {
                  xhr.withCredentials = false;
                }
              },
              attributes: {
                // מאפשר גישה מאובטחת בין שרתים ומניעת שגיאות CORS בדפדפן
                crossOrigin: 'anonymous',
              }
            }
          }}
          onError={(e) => {
            console.error("שגיאה בהפעלת הסטרים:", e);
          }}
        />
      </div>
    </div>
  );
};

// הגדרות עיצוב למרכוז הנגן ומניעת קריסת גובה האלמנט
const styles = {
  pageWrapper: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    minHeight: '100vh',
    backgroundColor: '#000000', // רקע כהה לעמוד
    margin: 0,
    padding: '20px',
    boxSizing: 'border-box'
  },
  videoContainer: {
    width: '100%',
    maxWidth: '1024px',
    aspectRatio: '16/9', // שמירה על פרופורציות שידור תקינות
    backgroundColor: '#1a1a1a',
    borderRadius: '4px',
    overflow: 'hidden'
  }
};

export default SingleVideoTestPage;