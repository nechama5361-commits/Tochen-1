import React, { useEffect, useRef } from 'react';
import Hls from 'hls.js';

const VideoPlayer = ({ url }) => {
  const videoRef = useRef(null);

  useEffect(() => {
    if (!url || !videoRef.current) return;

    let hls;

    if (Hls.isSupported()) {
      hls = new Hls({
        enableWorker: false,
        // הוסף את השורה הבאה כדי למנוע את חסימת ה-CORS
        xhrSetup: (xhr, url) => {
          xhr.withCredentials = false;
        }
      });

      hls.loadSource(url);
      hls.attachMedia(videoRef.current);

      hls.on(Hls.Events.MANIFEST_PARSED, () => {
        videoRef.current.play().catch((err) => {
          console.error('Play error:', err);
        });
      });

      hls.on(Hls.Events.ERROR, (event, data) => {
        // אם מדובר בשגיאת רשת/CORS, לפעמים כדאי לנסות לבצע התאוששות
        if (data.fatal) {
          switch (data.type) {
            case Hls.ErrorTypes.NETWORK_ERROR:
              console.error('Fatal network error, trying to recover...');
              hls.startLoad();
              break;
            default:
              hls.destroy();
              break;
          }
        }
      });

    } else if (videoRef.current.canPlayType('application/vnd.apple.mpegurl')) {
      videoRef.current.src = url;
    }

    return () => {
      if (hls) {
        hls.destroy();
      }
    };
  }, [url]);

  return (
    
    <video
      ref={videoRef}
      controls
      autoPlay
      playsInline
      style={{
        width: '100%',
        height: '100%',
        backgroundColor: '#000'
      }}
    />
  );
};

export default VideoPlayer;