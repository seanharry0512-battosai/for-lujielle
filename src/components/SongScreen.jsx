import { useState } from "react";
import BackButton from "./BackButton";
import SongCard from "./SongCard";
import siteConfig from "../config/siteConfig";

// Three songs side by side. activeId remembers which song is playing, so only one plays at a time.
export default function SongScreen({ onBack }) {
  const { heading, intro, tracks } = siteConfig.songs;
  const [activeId, setActiveId] = useState(null);

  return (
    <div className="center-screen">
      <section className="popup songs-window" aria-labelledby="songs-title">
        <div className="titlebar">
          <span className="dots"><i /><i /><i /></span>
          <span className="titlebar-text">songs.exe</span>
        </div>

        <div className="popup-body">
          <h1 id="songs-title" className="display song-heading">{heading}</h1>
          {intro && <p className="song-intro">{intro}</p>}

          <div className="song-list">
            {tracks.map((track, i) => (
              <SongCard
                key={track.id}
                track={track}
                index={i}
                activeId={activeId}
                onPlay={setActiveId}
              />
            ))}
          </div>

          <BackButton onClick={onBack} />
        </div>
      </section>
    </div>
  );
}