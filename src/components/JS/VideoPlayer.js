




// import React, { useEffect, useRef, useState } from 'react';
// import Hls from 'hls.js';
// import { doc, updateDoc, arrayUnion } from 'firebase/firestore';
// import { db } from '../../firebase';
// import { FaPlay, FaPause, FaVolumeUp, FaExpand, FaCompress } from 'react-icons/fa';
// import { MdForward10, MdReplay10 } from 'react-icons/md';

// const VideoPlayer = ({ url, title, videoId, user, profileId }) => {
//   const videoRef = useRef(null);
//   const containerRef = useRef(null);
//   const volumeSliderRef = useRef(null);
//   const [isPlaying, setIsPlaying] = useState(false);
//   const [showVolume, setShowVolume] = useState(false);
//   const [showSpeed, setShowSpeed] = useState(false);
//   const [playbackRate, setPlaybackRate] = useState(1);
//   const [progress, setProgress] = useState(0);
//   const [volume, setVolume] = useState(1);
//   const [isFullscreen, setIsFullscreen] = useState(false);

//   useEffect(() => {
//     if (!user?.uid || !profileId || !videoId) return;
//     const saveView = async () => {
//       try {
//         const profileRef = doc(db, "users", user.uid, "profiles", profileId);
//         await updateDoc(profileRef, { recentlyViewed: arrayUnion(videoId) });
//       } catch (err) { console.error("failed saving recently viewed:", err); }
//     };
//     saveView();
//   }, [videoId, user, profileId]);

//   useEffect(() => {
//     let hls;
//     const video = videoRef.current;
//     if (!video || !url) return;
//     if (Hls.isSupported()) {
//       hls = new Hls();
//       hls.loadSource(url);
//       hls.attachMedia(video);
//       hls.on(Hls.Events.MANIFEST_PARSED, () => {
//         video.play().catch(() => {});
//         setIsPlaying(true);
//       });
//     }
//     const updateProgress = () => {
//       if (video.duration) setProgress((video.currentTime / video.duration) * 100);
//     };
//     video.addEventListener('timeupdate', updateProgress);
//     return () => { hls?.destroy(); video.removeEventListener('timeupdate', updateProgress); };
//   }, [url]);

//   const skip = (seconds) => { if (videoRef.current) videoRef.current.currentTime += seconds; };

//   const updateVolume = (clientX) => {
//     if (!volumeSliderRef.current) return;
//     const rect = volumeSliderRef.current.getBoundingClientRect();
//     let v = (clientX - rect.left) / rect.width;
//     v = Math.max(0, Math.min(1, v));
//     setVolume(v);
//     if (videoRef.current) videoRef.current.volume = v;
//   };

//   return (
//     <div ref={containerRef} style={{ width: '100%', maxWidth: '1100px', background: '#000', borderRadius: '16px', overflow: 'hidden', position: 'relative', margin: 'auto', aspectRatio: '16/9' }}>
//       <video ref={videoRef} playsInline style={{ width: '100%', height: '100%' }} />
//       <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: '20px', background: 'linear-gradient(transparent, rgba(0,0,0,0.8))', zIndex: 100 }}>
        
//         <div onClick={(e) => {
//             const rect = e.currentTarget.getBoundingClientRect();
//             const percent = ((e.clientX - rect.left) / rect.width) * 100;
//             if (videoRef.current) videoRef.current.currentTime = (percent / 100) * videoRef.current.duration;
//         }} style={{ height: '4px', background: '#555', marginBottom: '20px', cursor: 'pointer', borderRadius: '2px', position: 'relative' }}>
//           <div style={{ height: '100%', width: `${progress}%`, background: '#FFD700', borderRadius: '2px' }} />
//           <div style={{ position: 'absolute', top: '-6px', left: `${progress}%`, width: '14px', height: '14px', background: '#FFD700', borderRadius: '50%', transform: 'translateX(-50%)' }} />
//         </div>

//         <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', color: '#fff', fontSize: '22px' }}>
//           <button onClick={() => { !document.fullscreenElement ? containerRef.current.requestFullscreen() : document.exitFullscreen(); setIsFullscreen(!isFullscreen); }} style={{ all: 'unset', cursor: 'pointer' }}>{isFullscreen ? <FaCompress /> : <FaExpand />}</button>

//           <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
//             <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
//               {showVolume && (
//                 <div 
//                   ref={volumeSliderRef}
//                   onMouseDown={(e) => {
//                     updateVolume(e.clientX);
//                     const onMouseMove = (moveE) => updateVolume(moveE.clientX);
//                     const onMouseUp = () => {
//                       window.removeEventListener('mousemove', onMouseMove);
//                       window.removeEventListener('mouseup', onMouseUp);
//                     };
//                     window.addEventListener('mousemove', onMouseMove);
//                     window.addEventListener('mouseup', onMouseUp);
//                   }}
//                   style={{ width: '80px', height: '4px', background: '#555', borderRadius: '2px', position: 'relative', cursor: 'pointer' }}
//                 >
//                   <div style={{ height: '100%', width: `${volume * 100}%`, background: '#FFD700', borderRadius: '2px' }} />
//                   <div style={{ position: 'absolute', top: '-5px', left: `${volume * 100}%`, width: '12px', height: '12px', background: '#FFD700', borderRadius: '50%', transform: 'translateX(-50%)', pointerEvents: 'none' }} />
//                 </div>
//               )}
//               <button onClick={() => setShowVolume(!showVolume)} style={{ all: 'unset', cursor: 'pointer', display: 'flex' }}><FaVolumeUp /></button>
//             </div>
            
//             <button onClick={() => skip(-10)} style={{ all: 'unset', cursor: 'pointer', fontSize: '32px' }}><MdReplay10 /></button>
//             <button onClick={() => skip(10)} style={{ all: 'unset', cursor: 'pointer', fontSize: '32px' }}><MdForward10 /></button>
//             <button onClick={() => { videoRef.current.paused ? videoRef.current.play() : videoRef.current.pause(); setIsPlaying(!isPlaying); }} style={{ all: 'unset', cursor: 'pointer' }}>{isPlaying ? <FaPause /> : <FaPlay />}</button>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default VideoPlayer; // <--- זה השורה שחסרה לך







import React, { useEffect, useRef, useState, useCallback } from 'react';
import Hls from 'hls.js';
import { doc, updateDoc, arrayUnion } from 'firebase/firestore';
import { db } from '../../firebase';
import { FaPlay, FaPause, FaVolumeUp, FaExpand, FaCompress } from 'react-icons/fa';
import { MdForward10, MdReplay10 } from 'react-icons/md';
import { FaCog } from 'react-icons/fa';

const VideoPlayer = ({ url, title, videoId, user, profileId }) => {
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
    let hls;
    const video = videoRef.current;
    if (!video || !url) return;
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

    video.addEventListener('timeupdate', updateProgress);
    video.addEventListener('loadedmetadata', () => setDuration(video.duration));
    return () => { hls?.destroy(); video.removeEventListener('timeupdate', updateProgress); };
  }, [url]);

  const handleTimelineChange = (clientX) => {
    if (!timelineRef.current || !videoRef.current) return;
    const rect = timelineRef.current.getBoundingClientRect();
    const percent = Math.max(0, Math.min(100, ((clientX - rect.left) / rect.width) * 100));
    videoRef.current.currentTime = (percent / 100) * videoRef.current.duration;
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
    <div ref={containerRef} style={{ width: '100%', maxWidth: '1100px', background: '#000', borderRadius: '16px', overflow: 'hidden', position: 'relative', margin: 'auto', aspectRatio: '16/9' }}>
      <video ref={videoRef} playsInline style={{ width: '100%', height: '100%', cursor: 'pointer' }} onClick={togglePlay} />
      
      <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: '20px', background: 'linear-gradient(transparent, rgba(0,0,0,0.8))', zIndex: 100 }}>
        
        {/* פס התקדמות צהוב ודק */}
        <div ref={timelineRef} 
             onMouseDown={(e) => { setIsDragging(true); handleTimelineChange(e.clientX); }} 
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
    transition: 'opacity .2s'
    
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
        fontSize: '17px',
        fontFamily: 'monospace',
        marginTop: '10'
        
        
      }}
    >
      {formatTime(currentTime)} / {formatTime(duration)}
    </span>

</div>
          {/* צד שמאל: פליי, 10 שניות, ווליום */}
          <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <button onClick={() => setShowVolume(!showVolume)} style={{ all: 'unset', cursor: 'pointer', display: 'flex' }}><FaVolumeUp /></button>
              {showVolume && (
                <div ref={volumeSliderRef} onMouseDown={(e) => {
                    const update = (x) => {
                        const rect = volumeSliderRef.current.getBoundingClientRect();
                        const v = Math.max(0, Math.min(1, (x - rect.left) / rect.width));
                        setVolume(v); videoRef.current.volume = v;
                    };
                    update(e.clientX);
                    const move = (e) => update(e.clientX);
                    const up = () => { window.removeEventListener('mousemove', move); window.removeEventListener('mouseup', up); };
                    window.addEventListener('mousemove', move); window.addEventListener('mouseup', up);
                }} style={{ width: '80px', height: '4px', background: '#555', borderRadius: '2px', position: 'relative', cursor: 'pointer' }}>
                  <div style={{ height: '100%', width: `${volume * 100}%`, background: '#FFD700', borderRadius: '2px' }} />
                  <div style={{ position: 'absolute', top: '-4px', left: `${volume * 100}%`, width: '12px', height: '12px', background: '#FFD700', borderRadius: '50%', transform: 'translateX(-50%)', pointerEvents: 'none' }} />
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