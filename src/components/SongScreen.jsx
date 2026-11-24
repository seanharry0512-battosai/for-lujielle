import SafeImage from "./SafeImage";
import AudioPlayer from "./AudioPlayer";
import BackButton from "./BackButton";
import siteConfig from "../config/siteConfig";

// Reads everything from siteConfig.song.
export default function SongScreen({ onBack }) {
  const { title, artist, artwork, audioFile, beforePlaying, explanation } = siteConfig.song;
  const paragraphs = Array.isArray(explanation) ? explanation : [explanation];

  return (
    <div className="center-screen">
      <section className="popup song-window" aria-labelledby="song-heading">
        <div className="titlebar">
          <span className="dots"><i /><i /><i /></span>
          <span className="titlebar-text">song.exe</span>
        </div>

        <div className="popup-body">
          <h2 id="song-heading" className="display song-heading">SONG FOR YOU</h2>

          <div className="song-art-frame">
            <SafeImage src={artwork} alt={`${title} album art`} className="song-art" />
          </div>

          <h3 className="display song-title">{title}</h3>
          <p className="mono song-artist">{artist}</p>

          {beforePlaying && <p className="song-intro">{beforePlaying}</p>}

          <AudioPlayer src={audioFile} />

          <div className="song-note">
            <p className="mono small">&gt; why this song</p>
            {paragraphs.map((text, i) => (
              <p key={i} className="song-why">{text}</p>
            ))}
          </div>

          <BackButton onClick={onBack} />
        </div>
      </section>
    </div>
  );
}