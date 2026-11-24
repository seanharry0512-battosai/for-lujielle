import SafeImage from "./SafeImage";
import AudioPlayer from "./AudioPlayer";
import BackButton from "./BackButton";
import siteConfig from "../config/siteConfig";

// Reads everything from siteConfig.song: title, artist, artwork, audioFile and explanation.
export default function SongScreen({ onBack }) {
  const { title, artist, artwork, audioFile, explanation } = siteConfig.song;

  return (
    <div className="center-screen">
      <section className="popup song-window" aria-labelledby="song-title">
        <div className="titlebar">
          <span className="dots"><i /><i /><i /></span>
          <span className="titlebar-text">song.exe</span>
        </div>

        <div className="popup-body">
          <p className="mono small">&gt; a song for you…</p>

          <div className="song-art-frame">
            <SafeImage src={artwork} alt={`${title} album art`} className="song-art" />
          </div>

          <h2 id="song-title" className="display song-title">{title}</h2>
          <p className="mono song-artist">{artist}</p>

          <AudioPlayer src={audioFile} />

          <div className="song-note">
            <p className="mono small">&gt; why this song</p>
            <p className="song-why">{explanation}</p>
          </div>

          <BackButton onClick={onBack} />
        </div>
      </section>
    </div>
  );
}