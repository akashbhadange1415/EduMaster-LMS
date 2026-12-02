import { useEffect, useRef, useState } from 'react';
import {
  FaCompress,
  FaExpand,
  FaPause,
  FaPlay,
  FaVolumeMute,
  FaVolumeUp,
} from 'react-icons/fa';
import { useLearning } from '../hooks/useLearning';
import './VideoPlayer.css';

const SPEED_OPTIONS = [0.5, 1, 1.25, 1.5, 2];

function parseDurationToSeconds(durationText) {
  if (!durationText || typeof durationText !== 'string') return 480;
  const parts = durationText.split(':').map((part) => Number(part));
  if (parts.length === 2 && parts.every((num) => !Number.isNaN(num))) {
    return parts[0] * 60 + parts[1];
  }
  return 480;
}

function formatSeconds(totalSeconds) {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

/**
 * Responsive HTML5-backed demo video player with custom playback controls.
 * Should be keyed by lessonId so time and playback state reset cleanly per lesson.
 */
function VideoPlayer({ lesson, courseImage, isCompleted }) {
  const { learningPreferences } = useLearning();
  const containerRef = useRef(null);
  const videoRef = useRef(null);

  const totalSeconds = parseDurationToSeconds(lesson?.duration);
  const [isPlaying, setIsPlaying] = useState(() => Boolean(learningPreferences?.videoAutoplay));
  const [currentTime, setCurrentTime] = useState(0);
  const [volume, setVolume] = useState(0.8);
  const [isMuted, setIsMuted] = useState(false);
  const [playbackSpeed, setPlaybackSpeed] = useState(() => {
    const preferred = Number(learningPreferences?.playbackSpeed);
    return SPEED_OPTIONS.includes(preferred) ? preferred : 1;
  });
  const [isFullscreen, setIsFullscreen] = useState(false);

  useEffect(() => {
    if (!isPlaying) return undefined;

    const timerId = setInterval(() => {
      setCurrentTime((prev) => {
        const next = prev + playbackSpeed;
        if (next >= totalSeconds) {
          setIsPlaying(false);
          return totalSeconds;
        }
        return next;
      });
    }, 1000);

    return () => clearInterval(timerId);
  }, [isPlaying, playbackSpeed, totalSeconds]);

  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };

    document.addEventListener('fullscreenchange', handleFullscreenChange);
    return () => {
      document.removeEventListener('fullscreenchange', handleFullscreenChange);
    };
  }, []);

  const handleTogglePlay = () => {
    if (currentTime >= totalSeconds) {
      setCurrentTime(0);
    }
    setIsPlaying((prev) => !prev);
  };

  const handleSeek = (event) => {
    const nextTime = Number(event.target.value);
    setCurrentTime(nextTime);
  };

  const handleToggleMute = () => {
    setIsMuted((prev) => !prev);
  };

  const handleVolumeChange = (event) => {
    const nextVolume = Number(event.target.value);
    setVolume(nextVolume);
    if (nextVolume > 0 && isMuted) {
      setIsMuted(false);
    }
  };

  const handleToggleFullscreen = () => {
    const target = containerRef.current;
    if (!target) return;
    if (!document.fullscreenElement) {
      target.requestFullscreen?.().catch(() => {});
    } else {
      document.exitFullscreen?.().catch(() => {});
    }
  };

  const progressPercent = totalSeconds > 0
    ? Math.min(100, Math.round((currentTime / totalSeconds) * 100))
    : 0;

  return (
    <div ref={containerRef} className="em-player-wrapper">
      <div className="em-player-stage">
        <video
          ref={videoRef}
          className="em-player-video"
          poster={courseImage}
          playsInline
          muted={isMuted}
          aria-label={lesson?.title || 'Lesson video player'}
        />

        <div className="em-player-overlay d-flex flex-column justify-content-between p-3 p-md-4">
          <div className="d-flex flex-wrap align-items-center justify-content-between gap-2">
            <span className="em-player-demo-badge">
              Demo Video Player &bull; Frontend Preview
            </span>
            {isCompleted && (
              <span className="badge text-bg-success">Lesson Completed</span>
            )}
          </div>

          <div className="text-center my-auto py-3">
            <button
              type="button"
              className="em-player-center-btn mb-3"
              aria-label={isPlaying ? 'Pause lesson video' : 'Play lesson video'}
              onClick={handleTogglePlay}
            >
              {isPlaying ? (
                <FaPause size={24} aria-hidden="true" />
              ) : (
                <FaPlay size={24} className="ms-1" aria-hidden="true" />
              )}
            </button>

            <h2 className="h5 fw-bold text-white mb-1 em-player-lesson-title">
              {lesson?.title}
            </h2>
            <p className="small text-light opacity-75 mb-0">
              {isPlaying
                ? `Playing demo preview at ${playbackSpeed}x speed`
                : currentTime >= totalSeconds
                  ? 'Demo preview finished — mark lesson completed or replay'
                  : 'Click Play to preview lesson playback'}
            </p>
          </div>

          <div className="em-player-status-pill align-self-center d-none d-sm-inline-block">
            {lesson?.sectionTitle}
          </div>
        </div>
      </div>

      <div className="em-player-controls px-3 py-2">
        <div className="d-flex align-items-center gap-2 mb-2">
          <input
            type="range"
            min="0"
            max={totalSeconds}
            step="1"
            value={Math.min(currentTime, totalSeconds)}
            onChange={handleSeek}
            className="form-range em-player-scrubber flex-grow-1 m-0"
            aria-label="Video progress"
          />
        </div>

        <div className="d-flex flex-wrap align-items-center justify-content-between gap-2">
          <div className="d-flex align-items-center gap-2 gap-sm-3">
            <button
              type="button"
              className="btn btn-sm em-ctrl-btn"
              aria-label={isPlaying ? 'Pause' : 'Play'}
              onClick={handleTogglePlay}
            >
              {isPlaying ? (
                <FaPause size={14} aria-hidden="true" />
              ) : (
                <FaPlay size={14} aria-hidden="true" />
              )}
            </button>

            <span className="em-player-time small">
              {formatSeconds(currentTime)} / {formatSeconds(totalSeconds)}
            </span>

            <span className="small text-light opacity-75 d-none d-md-inline">
              ({progressPercent}%)
            </span>
          </div>

          <div className="d-flex align-items-center gap-2 gap-sm-3">
            <div className="d-flex align-items-center gap-2">
              <button
                type="button"
                className="btn btn-sm em-ctrl-btn"
                aria-label={isMuted || volume === 0 ? 'Unmute' : 'Mute'}
                onClick={handleToggleMute}
              >
                {isMuted || volume === 0 ? (
                  <FaVolumeMute size={15} aria-hidden="true" />
                ) : (
                  <FaVolumeUp size={15} aria-hidden="true" />
                )}
              </button>
              <input
                type="range"
                min="0"
                max="1"
                step="0.1"
                value={isMuted ? 0 : volume}
                onChange={handleVolumeChange}
                className="form-range em-volume-slider d-none d-sm-block m-0"
                aria-label="Volume"
              />
            </div>

            <select
              className="form-select form-select-sm em-speed-select"
              aria-label="Playback speed"
              value={playbackSpeed}
              onChange={(e) => setPlaybackSpeed(Number(e.target.value))}
            >
              {SPEED_OPTIONS.map((speed) => (
                <option key={speed} value={speed}>
                  {speed}x
                </option>
              ))}
            </select>

            <button
              type="button"
              className="btn btn-sm em-ctrl-btn"
              aria-label={isFullscreen ? 'Exit fullscreen' : 'Enter fullscreen'}
              onClick={handleToggleFullscreen}
            >
              {isFullscreen ? (
                <FaCompress size={14} aria-hidden="true" />
              ) : (
                <FaExpand size={14} aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default VideoPlayer;
