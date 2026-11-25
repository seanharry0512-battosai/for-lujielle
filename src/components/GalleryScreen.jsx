import { useCallback, useState } from "react";
import SafeImage from "./SafeImage";
import BackButton from "./BackButton";
import Lightbox from "./Lightbox";
import siteConfig from "../config/siteConfig";

// Each photo gets a different tilt so the gallery feels like a scrapbook.
const TILTS = ["-3deg", "2.5deg", "-1.5deg", "3deg", "-2.5deg"];

// Reads the title, intro, closing and photos from siteConfig.gallery.
export default function GalleryScreen({ onBack }) {
  const { title, intro, closing, photos } = siteConfig.gallery;
  const [active, setActive] = useState(null); // the photo shown in the lightbox, or null
  const closeLightbox = useCallback(() => setActive(null), []);
  const count = photos.length;

  return (
    <>
      <div className="center-screen">
        <section className="popup gallery-window" aria-labelledby="gallery-title">
          <div className="titlebar">
            <span className="dots"><i /><i /><i /></span>
            <span className="titlebar-text">gallery.exe</span>
          </div>

          <div className="popup-body">
            <p className="mono small">
              &gt; {count} {count === 1 ? "memory" : "memories"} loaded…
            </p>
            <h2 id="gallery-title" className="display gallery-title">{title}</h2>
            {intro && <p className="gallery-text">{intro}</p>}
            <p className="mono small gallery-hint">&gt; tap a picture to see it bigger</p>

            <ul className={`gallery-grid ${count === 1 ? "single" : ""}`}>
              {photos.map((photo, i) => (
                <li key={i} style={{ animationDelay: `${150 + i * 120}ms` }}>
                  <button
                    className={`photo-card ${photo.caption ? "" : "no-caption"}`}
                    style={{ "--tilt": TILTS[i % TILTS.length] }}
                    onClick={() => setActive(photo)}
                    aria-label={photo.caption ? `Open photo: ${photo.caption}` : "Open photo"}
                  >
                    <SafeImage src={photo.src} alt={photo.caption || "Gallery photo"} />
                    {photo.caption && <span className="photo-caption">{photo.caption}</span>}
                  </button>
                </li>
              ))}
            </ul>

            {closing && <p className="gallery-text gallery-closing">{closing}</p>}

            <BackButton onClick={onBack} />
          </div>
        </section>
      </div>

      {active && <Lightbox photo={active} onClose={closeLightbox} />}
    </>
  );
}