import { useEffect, useRef, useState } from "react";
import { Play, Pause } from "lucide-react";
import SafeImage from "./SafeImage";
import siteConfig from "../config/siteConfig";

function formatTime(seconds) {
  if (!Number.isFinite(seconds) || seconds < 0) return "0:00";
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${m}:${String(s).padStart(2, "0")}`;
}

// One song, laid out horizontally at the top:
// artwork on the left, title / artist / caption on the right, then the player and the "why this song" note below.
// activeId is the song that is currently playing. When it isn't this song, this one pauses.
export default function SongCard({ track, index, activeId, onPlay }) {
  const audioRef = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [current, setCurrent] = useState(0);
  const [duration, setDuration] = useState(0);
  const [failed, setFailed] = useState(!track.audioFile);
  const unavailable = siteConfig.songs.unavailable || "This song couldn't be loaded right now.";
  const noteLabel = siteConfig.songs.noteLabel || "why this song";
  // Every song shows the shared "snippet" caption, unless it has its own "intro".
  const caption = track.intro ?? siteConfig.songs.snippet;

  // A message can be one string or a list of paragraphs.
  const paragraphs = [].concat(track.message || []);

  // When another song starts, pause this one.
  useEffect(() => {
    if (activeId !== track.id) audioRef.current?.pause();
  }, [activeId, track.id]);

  async function toggle() {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) {
      try {
        await audio.play();
      } catch (err) {
        // AbortError just means she tapped pause quickly, so it isn't a real failure.
        if (err?.name !== "AbortError") setFailed(true);
      }
    } else {
      audio.pause();
    }
  }

  function handleSeek(e) {
    const time = Number(e.target.value);
    if (audioRef.current) audioRef.current.currentTime = time;
    setCurrent(time);
  }

  const percent = duration > 0 ? (current / duration) * 100 : 0;

     return (
    <article className="song-card" style={{ animationDelay: `${150 + index * 150}ms` }}>
      <div className="song-top">
        <div className="song-art-frame">
          <SafeImage src={track.artwork} alt={`${track.title} album artwork`} className="song-art" />
        </div>
        <div className="song-info">
          <h2 className="display song-title">{track.title}</h2>
          <p className="mono song-artist">{track.artist}</p>
          {caption && <p className="song-intro">{caption}</p>}
        </div>
      </div>

      {track.audioFile && (
        <audio
          ref={audioRef}
          src={track.audioFile}
          preload="metadata"
          onLoadedMetadata={(e) => setDuration(e.currentTarget.duration)}
          onDurationChange={(e) => setDuration(e.currentTarget.duration)}
          onTimeUpdate={(e) => setCurrent(e.currentTarget.currentTime)}
          onPlay={() => {
            setPlaying(true);
            onPlay(track.id);
          }}
          onPause={() => setPlaying(false)}
          onEnded={(e) => {
            e.currentTarget.currentTime = 0;
            setPlaying(false);
            setCurrent(0);
          }}
          onError={() => {
            setFailed(true);
            setPlaying(false);
          }}
        />
      )}

      <div className={`player ${playing ? "is-playing" : ""}`}>
        <div className="player-controls">
          <button
            type="button"
            className="player-btn"
            onClick={toggle}
            disabled={failed}
            aria-label={playing ? `Pause ${track.title}` : `Play ${track.title}`}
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
          value={current}
          onChange={handleSeek}
          disabled={failed || !duration}
          style={{ "--pct": `${percent}%` }}
          aria-label={`Seek ${track.title}`}
          aria-valuetext={`${formatTime(current)} of ${formatTime(duration)}`}
        />

        <div className="player-times">
          <span>{formatTime(current)}</span>
          <span>{formatTime(duration)}</span>
        </div>

        {failed && <p className="player-note mono small" role="status">{unavailable}</p>}
      </div>

      <div className="song-note">
        <p className="mono small">&gt; {noteLabel}</p>
        {paragraphs.map((text, i) => (
          <p key={i} className="song-why">{text}</p>
        ))}
      </div>
    </article>
  );
}