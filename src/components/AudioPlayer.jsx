import { useRef, useState } from "react";
import { Play, Pause } from "lucide-react";

// 83 seconds becomes "1:23"
function formatTime(seconds) {
  if (!Number.isFinite(seconds) || seconds < 0) return "0:00";
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${m}:${String(s).padStart(2, "0")}`;
}

// A custom player: play/pause, a seekable progress bar and the time.
// If there is no file (src is ""), or the file fails to load, the controls switch off.
export default function AudioPlayer({ src }) {
  const audioRef = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [current, setCurrent] = useState(0);
  const [duration, setDuration] = useState(0);
  const [failed, setFailed] = useState(false);

  const unavailable = !src || failed;
  const percent = duration ? (current / duration) * 100 : 0;

  function togglePlay() {
    const audio = audioRef.current;
    if (!audio || unavailable) return;
    if (audio.paused) {
      // play() returns a promise; a broken file is already handled by onError below
      audio.play().catch(() => {});
    } else {
      audio.pause();
    }
  }

  function handleSeek(e) {
    const time = Number(e.target.value);
    if (audioRef.current) audioRef.current.currentTime = time;
    setCurrent(time);
  }

  return (
    <div className={`player ${playing ? "is-playing" : ""}`}>
      {/* The real audio element is invisible; our own controls drive it. */}
      <audio
        ref={audioRef}
        src={src || undefined}
        preload="metadata"
        onLoadedMetadata={(e) => setDuration(e.currentTarget.duration)}
        onTimeUpdate={(e) => setCurrent(e.currentTarget.currentTime)}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onEnded={() => setPlaying(false)}
        onError={() => setFailed(true)}
      />

      <div className="player-controls">
        <button
          className="player-btn"
          onClick={togglePlay}
          disabled={unavailable}
          aria-label={playing ? "Pause" : "Play"}
        >
          {playing ? <Pause size={26} fill="currentColor" /> : <Play size={26} fill="currentColor" />}
        </button>
        <div className="eq" aria-hidden="true"><i /><i /><i /><i /></div>
      </div>

      <input
        type="range"
        className="player-range"
        min="0"
        max={duration || 0}
        step="0.1"
        value={Math.min(current, duration || 0)}
        onChange={handleSeek}
        disabled={unavailable || !duration}
        aria-label="Song progress"
        aria-valuetext={`${formatTime(current)} of ${formatTime(duration)}`}
        style={{ "--pct": `${percent}%` }}
      />
      <div className="player-times mono">
        <span>{formatTime(current)}</span>
        <span>{formatTime(duration)}</span>
      </div>

      {unavailable && <p className="player-note mono small">&gt; song file not added yet</p>}
    </div>
  );
}