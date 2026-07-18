import { memo, useEffect, useRef, useState } from 'react';
import { FaExpand, FaPause, FaPlay, FaTimes, FaVolumeMute, FaVolumeUp } from 'react-icons/fa';

import './VideoPlayer.css';

function VideoPlayer({ movie, isOpen, onClose }) {
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(false);

  const videoRef = useRef(null);

  useEffect(() => {
    if (!isOpen) {
      return undefined;
    }

    const handleEscape = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    document.addEventListener('keydown', handleEscape);
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = '';
    };
  }, [isOpen, onClose]);

  if (!isOpen || !movie) {
    return null;
  }

  const handlePlayPause = () => {
    const video = videoRef.current;

    if (!video) {
      return;
    }

    if (video.paused) {
      video.play().catch(() => {});
      setIsPlaying(true);
      return;
    }

    video.pause();
    setIsPlaying(false);
  };

  const handleMute = () => {
    const video = videoRef.current;

    if (!video) {
      return;
    }

    const nextMutedState = !video.muted;

    video.muted = nextMutedState;
    setIsMuted(nextMutedState);
  };

  const handleFullscreen = () => {
    const video = videoRef.current;

    if (!video) {
      return;
    }

    if (video.requestFullscreen) {
      video.requestFullscreen();
      return;
    }

    if (video.webkitRequestFullscreen) {
      video.webkitRequestFullscreen();
    }
  };

  return (
    <div className="video-player-modal">
      <div className="video-player-modal__overlay" onClick={onClose} />

      <div className="video-player-container">
        <button
          type="button"
          className="video-player-modal__close"
          onClick={onClose}
          title="Close (Esc)"
          aria-label="Close video player"
        >
          <FaTimes />
        </button>

        <div className="video-player">
          <video
            ref={videoRef}
            className="video-player__video"
            autoPlay
            muted={isMuted}
            controls={false}
            poster={movie.poster}
          >
            <source src="https://www.w3schools.com/html/mov_bbb.mp4" type="video/mp4" />
            Your browser does not support the video tag.
          </video>

          <div className="video-player__controls">
            <div className="video-player__progress">
              <div className="video-player__progress-bar" />
            </div>

            <div className="video-player__buttons">
              <button
                type="button"
                className="video-player__button"
                onClick={handlePlayPause}
                title={isPlaying ? 'Pause (Space)' : 'Play (Space)'}
                aria-label={isPlaying ? 'Pause video' : 'Play video'}
              >
                {isPlaying ? <FaPause /> : <FaPlay />}
              </button>

              <button
                type="button"
                className="video-player__button"
                onClick={handleMute}
                title={isMuted ? 'Unmute (M)' : 'Mute (M)'}
                aria-label={isMuted ? 'Unmute video' : 'Mute video'}
              >
                {isMuted ? <FaVolumeMute /> : <FaVolumeUp />}
              </button>

              <div className="video-player__spacer" />

              <button
                type="button"
                className="video-player__button"
                onClick={handleFullscreen}
                title="Fullscreen (F)"
                aria-label="Enter fullscreen"
              >
                <FaExpand />
              </button>

              <button
                type="button"
                className="video-player__button video-player__button--close"
                onClick={onClose}
                title="Close (Esc)"
                aria-label="Close video player"
              >
                <FaTimes />
              </button>
            </div>
          </div>
        </div>

        <div className="video-player-modal__info">
          <h2>{movie.title}</h2>

          <p>{movie.description}</p>

          <div className="video-player-modal__meta">
            <span>⭐ {movie.rating}</span>
            <span>📅 {movie.year}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default memo(VideoPlayer);
