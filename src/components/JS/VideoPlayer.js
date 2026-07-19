










import React, { useEffect, useRef, useState, useCallback } from 'react';
import Hls from 'hls.js';
import { doc, updateDoc, arrayUnion, getDoc, increment } from 'firebase/firestore';import { db } from '../../firebase';
import { FaPlay, FaPause, FaVolumeUp, FaExpand, FaCompress } from 'react-icons/fa';
import { MdForward10, MdReplay10 } from 'react-icons/md';
import { FaCog } from 'react-icons/fa';

const VideoPlayer = ({ url, title, videoId, user, profileId, onClose }) => {
  const videoRef = useRef(null);
  const containerRef = useRef(null);
  const volumeSliderRef = useRef(null);
  const timelineRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [showVolume, setShowVolume] = useState(false);
  const [progress, setProgress] = useState(0);
  const [volume, setVolume] = useState(1);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [showSpeed, setShowSpeed] = useState(false);
const [playbackRate, setPlaybackRate] = useState(1);
const [isLoading, setIsLoading] = useState(true);

  const togglePlay = useCallback(() => {
    if (videoRef.current) {
      if (videoRef.current.paused) {
        videoRef.current.play();
        setIsPlaying(true);
      } else {
        videoRef.current.pause();
        setIsPlaying(false);
      }
    }
  }, []);
  useEffect(() => {
  if (!videoId) return;

  const incrementViews = async () => {
    try {
      const videoDocRef = doc(db, 'videos', videoId);
      await updateDoc(videoDocRef, {
        views: increment(1)   // <-- שינוי מ-viewsCount ל-views
      });
    } catch (e) {
      console.error("Error incrementing views count", e);
    }
  };

  incrementViews();
}, [videoId]);
  useEffect(() => {
  if (!user || !profileId || !videoId) return;

  const updateRecentlyViewed = async () => {
    try {
      const profileRef = doc(db, `users/${user.uid}/profiles/${profileId}`);
      const snap = await getDoc(profileRef);
      if (!snap.exists()) return;

      let ids = snap.data().recentlyViewed || [];

      // מסירים כפילות אם כבר קיים, כדי שהוא יעלה לראש הרשימה
      ids = ids.filter(id => id !== videoId);

      // מוסיפים בהתחלה, שומרים רק 20 אחרונים
      ids = [videoId, ...ids].slice(0, 20);

      await updateDoc(profileRef, { recentlyViewed: ids });
    } catch (e) {
      console.error("Error updating recently viewed", e);
    }
  };

  updateRecentlyViewed();
}, [videoId, user, profileId]);

  useEffect(() => {
    let hls;
    const video = videoRef.current;
    if (!video || !url) return;
    setIsLoading(true);
    if (Hls.isSupported()) {
      hls = new Hls();
      hls.loadSource(url);
      hls.attachMedia(video);
      hls.on(Hls.Events.MANIFEST_PARSED, () => {
        video.play().catch(() => {});
        setIsPlaying(true);
      });
    }

    const updateProgress = () => {
      if (video.duration) {
        setCurrentTime(video.currentTime);
        setDuration(video.duration);
        setProgress((video.currentTime / video.duration) * 100);
      }
    };

    const handleWaiting = () => setIsLoading(true);
    const handleCanPlay = () => setIsLoading(false);
    const handlePlaying = () => setIsLoading(false);
    const handleLoadedData = () => setIsLoading(false);

    video.addEventListener('timeupdate', updateProgress);
    video.addEventListener('loadedmetadata', () => setDuration(video.duration));
    video.addEventListener('waiting', handleWaiting);
    video.addEventListener('canplay', handleCanPlay);
    video.addEventListener('playing', handlePlaying);
    video.addEventListener('loadeddata', handleLoadedData);
    return () => {
      hls?.destroy();
      video.removeEventListener('timeupdate', updateProgress);
      video.removeEventListener('waiting', handleWaiting);
      video.removeEventListener('canplay', handleCanPlay);
      video.removeEventListener('playing', handlePlaying);
      video.removeEventListener('loadeddata', handleLoadedData);
    };
  }, [url]);

  // const handleTimelineChange = (clientX) => {
  //   if (!timelineRef.current || !videoRef.current) return;
  //   const rect = timelineRef.current.getBoundingClientRect();
  //   const percent = Math.max(0, Math.min(100, ((clientX - rect.left) / rect.width) * 100));
  //   videoRef.current.currentTime = (percent / 100) * videoRef.current.duration;
  // };
  const handleTimelineChange = (clientX) => {
  if (!timelineRef.current || !videoRef.current || !videoRef.current.duration) return;
  const rect = timelineRef.current.getBoundingClientRect();
  const percent = Math.max(0, Math.min(100, ((clientX - rect.left) / rect.width) * 100));
  const newTime = (percent / 100) * videoRef.current.duration;

  // עדכון מיידי של ה-UI, לא מחכים ל-timeupdate
  setProgress(percent);
  setCurrentTime(newTime);

  videoRef.current.currentTime = newTime;
};
  const changeSpeed = (speed) => {
  if (videoRef.current) {
    videoRef.current.playbackRate = speed;
  }
  setPlaybackRate(speed);
  setShowSpeed(false);
};

  const formatTime = (seconds) => {
    const hrs = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = Math.floor(seconds % 60);
    const pad = (num) => num.toString().padStart(2, '0');
    return hrs > 0 ? `${hrs}:${pad(mins)}:${pad(secs)}` : `${mins}:${pad(secs)}`;
  };

  return (
    <div ref={containerRef} style={{ width: '100%', height: '100%', background: '#000', borderRadius: '16px', overflow: 'hidden', position: 'relative' }}>
    {/* <div ref={containerRef} style={{ width: '100%', height: '100%', background: '#000', overflow: 'hidden', position: 'relative' }}> */}
     {/* <div ref={containerRef} style={{ width: '100%', maxWidth: '1300px', background: '#000', borderRadius: '16px', overflow: 'hidden', position: 'relative', margin: 'auto', aspectRatio: '16/9' }}> */}
     {/* <div ref={containerRef} style={{ width: '100%', maxWidth: '1100px', background: '#000', borderRadius: '16px', overflow: 'hidden', position: 'relative', margin: 'auto', aspectRatio: '16/9' }}> */}
      <style>{`
        @keyframes vp-spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
      `}</style>
      <video ref={videoRef} playsInline style={{ width: '100%', height: '100%', cursor: 'pointer', objectFit: 'cover' }} onClick={togglePlay} />
      {/* <video ref={videoRef} playsInline style={{ width: '100%', height: '100%', cursor: 'pointer' }} onClick={togglePlay} /> */}

      {/* כפתור סגירה - חי בתוך ה-VideoPlayer עצמו, כך שהוא תמיד יושב בדיוק בפינה של הסרטון, בלי קשר לגודל של המודל החיצוני */}
      {onClose && (
        <button
  className="vp-close-btn"
  onClick={(e) => { e.stopPropagation(); onClose(); }}
  style={{
    position: 'absolute',
    top: '4px',
    right: '4px',
    background: 'transparent',
    border: 'none',
    color: 'white',
    fontSize: '22px',
    width: '36px',
    height: '36px',
    borderRadius: '50%',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 300,
    lineHeight: 1,
    padding: 0,
  }}
>
  ✕
</button>
      )}

      {isLoading && (
        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 200, pointerEvents: 'none' }}>
          <div style={{
            width: '56px',
            height: '56px',
            borderRadius: '50%',
            border: '5px solid rgba(255,255,255,0.25)',
            borderTopColor: '#FFD700',
            animation: 'vp-spin 0.9s linear infinite'
          }} />
        </div>
      )}

      <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: '20px', background: 'linear-gradient(transparent, rgba(0,0,0,0.8))', zIndex: 100 }}>
        
        {/* פס התקדמות צהוב ודק */}
        <div ref={timelineRef} 
        onMouseDown={(e) => {
  setIsDragging(true);
  handleTimelineChange(e.clientX);
  const move = (e) => handleTimelineChange(e.clientX);
  const up = () => {
    setIsDragging(false);
    window.removeEventListener('mousemove', move);
    window.removeEventListener('mouseup', up);
  };
  window.addEventListener('mousemove', move);
  window.addEventListener('mouseup', up);
}}
            //  onMouseDown={(e) => { setIsDragging(true); handleTimelineChange(e.clientX); }} 
             onMouseMove={(e) => isDragging && handleTimelineChange(e.clientX)} 
             onMouseUp={() => setIsDragging(false)}
             onMouseLeave={() => setIsDragging(false)} 
             style={{ height: '4px', background: '#555', marginBottom: '20px', cursor: 'pointer', borderRadius: '2px', position: 'relative', direction: 'ltr' }}>
          <div style={{ height: '100%', width: `${progress}%`, background: '#FFD700', borderRadius: '2px' }} />
          <div style={{ position: 'absolute', top: '-6px', left: `${progress}%`, width: '14px', height: '14px', background: '#FFD700', borderRadius: '50%', transform: 'translateX(-50%)', pointerEvents: 'none' }} />
        </div>

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', color: '#fff', fontSize: '22px' }}>
         {/* צד ימין: מסך מלא וזמנים */}
          {/* <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
              <button onClick={() => { !document.fullscreenElement ? containerRef.current.requestFullscreen() : document.exitFullscreen(); setIsFullscreen(!isFullscreen); }} style={{ all: 'unset', cursor: 'pointer' }}>{isFullscreen ? <FaCompress /> : <FaExpand />}</button>
              <span style={{ fontSize: '14px', fontFamily: 'monospace' }}>{formatTime(currentTime)} / {formatTime(duration)}</span>
          </div> */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '15px', position: 'relative' }}>

    <button
      onClick={() => {
        !document.fullscreenElement
          ? containerRef.current.requestFullscreen()
          : document.exitFullscreen();
        setIsFullscreen(!isFullscreen);
      }}
      style={{
        all: 'unset',
        cursor: 'pointer',
        display: 'flex',
        alignItems: 'center'
      }}
    >
      {isFullscreen ? <FaCompress /> : <FaExpand />}
    </button>

    <div style={{ position: 'relative' }}>
      <button
  onClick={() => setShowSpeed(!showSpeed)}
  style={{
    all: 'unset',
    cursor: 'pointer',
    color: '#fff',
    fontSize: '14px',
    fontWeight: '500',
    fontFamily: 'inherit',
    minWidth: '32px',
    textAlign: 'center',
    opacity: 0.9,
    lineHeight: '1',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  }}
>
  {playbackRate}x
</button>

      {showSpeed && (
  <div
    style={{
      position: 'absolute',
      bottom: '42px',
      left: '50%',
      transform: 'translateX(-50%)',
      background: 'rgba(28,28,28,0.98)',
      borderRadius: '6px',
      overflow: 'hidden',
      minWidth: '110px',
      boxShadow: '0 8px 24px rgba(0,0,0,.45)',
      zIndex: 999
    }}
  >
    {[0.5, 0.75, 1, 1.25, 1.5, 1.75, 2].map((speed) => (
      <div
        key={speed}
        onClick={() => changeSpeed(speed)}
        style={{
          padding: '12px 16px',
          cursor: 'pointer',
          fontSize: '14px',
          color: speed === playbackRate ? '#fff' : '#d2d2d2',
          background:
            speed === playbackRate
              ? 'rgba(255,255,255,.12)'
              : 'transparent',
          textAlign: 'center',
          transition: 'background .15s'
        }}
      >
        {speed}x
      </div>
    ))}
  </div>
)}
    </div>

    <span
  style={{
    fontSize: '14px',
    fontFamily: 'inherit',
    fontWeight: '500',
    color: '#fff',
    opacity: 0.9,
    lineHeight: '1',
    display: 'flex',
    alignItems: 'center',
  }}
>
  {formatTime(currentTime)} / {formatTime(duration)}
</span>

</div>
          {/* צד שמאל: פליי, 10 שניות, ווליום */}
          <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', position: 'relative' }}>
  <button
    onClick={() => setShowVolume(!showVolume)}
    style={{ all: 'unset', cursor: 'pointer', display: 'flex' }}
  >
    <FaVolumeUp />
  </button>

  {showVolume && (
    <div
      ref={volumeSliderRef}
      onMouseDown={(e) => {
        const update = (x) => {
          const rect = volumeSliderRef.current.getBoundingClientRect();
          const v = Math.max(0, Math.min(1, (x - rect.left) / rect.width));
          setVolume(v);
          videoRef.current.volume = v;
        };
        update(e.clientX);
        const move = (e) => update(e.clientX);
        const up = () => {
          window.removeEventListener('mousemove', move);
          window.removeEventListener('mouseup', up);
        };
        window.addEventListener('mousemove', move);
        window.addEventListener('mouseup', up);
      }}
      style={{
        position: 'absolute',
        left: '28px',
        top: '50%',
        transform: 'translateY(-50%)',
        width: '80px',
        height: '4px',
        background: '#555',
        borderRadius: '2px',
        cursor: 'pointer',
        direction: 'ltr',
      }}
    >
      <div style={{ height: '100%', width: `${volume * 100}%`, background: '#FFD700', borderRadius: '2px' }} />
      <div
        style={{
          position: 'absolute',
          top: '-4px',
          left: `${volume * 100}%`,
          width: '12px',
          height: '12px',
          background: '#FFD700',
          borderRadius: '50%',
          transform: 'translateX(-50%)',
          pointerEvents: 'none',
        }}
      />
    </div>
  )}
</div>
            <button onClick={() => videoRef.current.currentTime -= 10} style={{ all: 'unset', cursor: 'pointer', fontSize: '32px' }}><MdReplay10 /></button>
            <button onClick={() => videoRef.current.currentTime += 10} style={{ all: 'unset', cursor: 'pointer', fontSize: '32px' }}><MdForward10 /></button>
            <button onClick={togglePlay} style={{ all: 'unset', cursor: 'pointer' }}>{isPlaying ? <FaPause /> : <FaPlay />}</button>
            
          </div>

         
        </div>
      </div>
    </div>
  );
};

export default VideoPlayer;