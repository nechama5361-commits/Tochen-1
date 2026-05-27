import React, { useRef, useState, useEffect } from 'react';
import '../CSS/VideoControls.css';

function VideoControls({ videoUrl }) {
  const videoRef = useRef(null);
  const progressBarRef = useRef(null);
  
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [playbackRate, setPlaybackRate] = useState(1);
  const [volume, setVolume] = useState(1);
  
  const [showVolumeSlider, setShowVolumeSlider] = useState(false);
  const [showSpeedMenu, setShowSpeedMenu] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const updateTime = () => {
      setCurrentTime(video.currentTime);
      if (progressBarRef.current && video.duration) {
        const percent = (video.currentTime / video.duration) * 100;
        progressBarRef.current.style.setProperty('--progress-percent', `${percent}%`);
      }
    };
    
    const updateDuration = () => {
      setDuration(video.duration);
    };

    video.addEventListener('timeupdate', updateTime);
    video.addEventListener('loadedmetadata', updateDuration);
    video.addEventListener('play', () => setIsPlaying(true));
    video.addEventListener('pause', () => setIsPlaying(false));

    return () => {
      video.removeEventListener('timeupdate', updateTime);
      video.removeEventListener('loadedmetadata', updateDuration);
      video.removeEventListener('play', () => setIsPlaying(true));
      video.removeEventListener('pause', () => setIsPlaying(false));
    };
  }, []);

  const handlePlayPause = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      video.play().catch(() => {});
    } else {
      video.pause();
    }
  };

  const handleSkip = (delta) => {
    const video = videoRef.current;
    if (!video) return;
    video.currentTime = Math.max(0, Math.min(video.duration || Infinity, video.currentTime + delta));
  };

  const handleVolumeChange = (e) => {
    const vol = parseFloat(e.target.value);
    setVolume(vol);
    if (videoRef.current) {
      videoRef.current.volume = vol;
      videoRef.current.muted = vol === 0;
    }
  };

  const handleSpeedChange = (speed) => {
    setPlaybackRate(speed);
    if (videoRef.current) {
      videoRef.current.playbackRate = speed;
    }
    setShowSpeedMenu(false);
  };

  const handleFullscreen = () => {
    const wrapper = videoRef.current?.parentElement;
    if (!wrapper) return;
    
    if (document.fullscreenElement) {
      document.exitFullscreen?.();
    } else {
      wrapper.requestFullscreen?.().catch(() => {});
    }
  };

  return (
    <div className="video-player-wrapper">
      <video
        ref={videoRef}
        src={videoUrl || 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4'}
        className="main-video"
        onClick={handlePlayPause}
        controls={false}
        playsInline
      />

      <div className="custom-controls-bar">
        {/* פס התקדמות דק עם עיגול */}
        <div className="vc-progress-container">
          <input
            ref={progressBarRef}
            type="range"
            className="vc-progress-bar"
            min="0"
            max="100"
            step="0.1"
            value={duration ? (currentTime / duration) * 100 : 0}
            onChange={(e) => {
              if (videoRef.current && videoRef.current.duration) {
                videoRef.current.currentTime = (e.target.value / 100) * videoRef.current.duration;
              }
            }}
            aria-label="התקדמות וידאו"
          />
        </div>

        <div className="controls-buttons-row">
          {/* צד ימין: מהירות ומסך מלא */}
          <div className="vc-right-group">
            <div className={`vc-speed-wrapper ${showSpeedMenu ? 'open' : ''}`}>
              <button
                className="vc-plain-btn vc-speed-btn"
                onClick={() => setShowSpeedMenu(!showSpeedMenu)}
                aria-label="מהירות השמעה"
              >
                <svg viewBox="0 0 24 24">
                  <circle cx="12" cy="12" r="9"/>
                  <path d="M12 8v5l3 2"/>
                </svg>
              </button>

              <div className="vc-speed-menu">
                {[0.5, 0.75, 1, 1.25, 1.5, 2].map(speed => (
                  <button 
                    key={speed} 
                    onClick={() => handleSpeedChange(speed)}
                    style={playbackRate === speed ? {color: '#D4AF37', fontWeight: 'bold'} : {}}
                  >
                    {speed === 1 ? 'רגילה' : `${speed}×`}
                  </button>
                ))}
              </div>
            </div>

            <button className="vc-plain-btn" onClick={handleFullscreen} aria-label="מסך מלא">
              <svg viewBox="0 0 24 24">
                <path d="M7 3H3v4"/><path d="M17 3h4v4"/>
                <path d="M21 17v4h-4"/><path d="M3 17v4h4"/>
              </svg>
            </button>
          </div>

          {/* צד שמאל: פליי, קדימה/אחורה, ווליום */}
          <div className="vc-left-group">
            <div className={`vc-volume-wrapper ${showVolumeSlider ? 'open' : ''}`}>
              <button
                className="vc-plain-btn vc-volume-btn"
                onClick={() => setShowVolumeSlider(!showVolumeSlider)}
                aria-label="ווליום"
              >
                <svg viewBox="0 0 24 24">
                  <path d="M11 5L6 9H3v6h3l5 4Z"/>
                  {volume > 0 && <path d="M15.5 8.5a4 4 0 0 1 0 7"/>}
                  {volume > 0.5 && <path d="M17.5 6.5a7 7 0 0 1 0 11"/>}
                  {volume === 0 && <path d="M22 9l-6 6M16 9l6 6" strokeWidth="2.5"/>}
                </svg>
              </button>
              
              <input
                className="vc-volume-slider"
                type="range"
                min="0"
                max="1"
                step="0.05"
                value={volume}
                onChange={handleVolumeChange}
                aria-label="עוצמת שמע"
              />
            </div>

            <button className="vc-plain-btn vc-skip-btn" onClick={() => handleSkip(-10)} aria-label="10 שניות אחורה">
              <svg viewBox="0 0 24 24">
                <path d="M12 4a8 8 0 1 1-5.5 2.5"/>
                <path d="M6.5 5.5L4 5.5L4 8"/>
              </svg>
              <span className="skip-label">10</span>
            </button>

            <button className="vc-plain-btn vc-skip-btn" onClick={() => handleSkip(10)} aria-label="10 שניות קדימה">
              <svg viewBox="0 0 24 24">
                <path d="M12 4a8 8 0 1 0 5.5 2.5"/>
                <path d="M17.5 5.5L20 5.5L20 8"/>
              </svg>
              <span className="skip-label">10</span>
            </button>

            <button className="vc-plain-btn" onClick={handlePlayPause} aria-label={isPlaying ? "השהה" : "נגן"}>
              {!isPlaying ? (
                <svg className="ico-play" viewBox="0 0 24 24">
                  <polygon points="8,5 8,19 18,12"/>
                </svg>
              ) : (
                <svg className="ico-pause" viewBox="0 0 24 24">
                  <rect x="7" y="6" width="3.5" height="12" rx="1"/>
                  <rect x="13.5" y="6" width="3.5" height="12" rx="1"/>
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default VideoControls;