import { useCallback, useState } from "react";
import SafeImage from "./SafeImage";
import BackButton from "./BackButton";
import Lightbox from "./Lightbox";
import siteConfig from "../config/siteConfig";

export default function WelcomePopup({ onOpen, onBack }) {
  const [leaving, setLeaving] = useState(false);
  const [showPhoto, setShowPhoto] = useState(false); // is the big photo open?
  const closeLightbox = useCallback(() => setShowPhoto(false), []);
  const { name, welcome } = siteConfig;

  function handleOpen() {
    if (leaving) return;
    setLeaving(true);
    // wait for the exit animation (see .popup.leaving in index.css), then go to the homepage
    setTimeout(onOpen, 600);
  }

  function handleBack() {
    if (!leaving) onBack();
  }

  return (
    <>
      <div className="center-screen">
        <section className={`popup ${leaving ? "leaving" : ""}`} aria-labelledby="welcome-title">
          <div className="titlebar">
            <span className="dots"><i /><i /><i /></span>
            <span className="titlebar-text">birthday.exe</span>
          </div>

          <div className="popup-body">
            <figure className="polaroid welcome-photo">
              <button
                className="welcome-photo-btn"
                onClick={() => setShowPhoto(true)}
                aria-label="Open photo"
              >
                <SafeImage src={welcome.picture} alt={name} />
              </button>
            </figure>
            <p className="mono small">&gt; tap the photo to see it bigger</p>

            <p className="mono small">&gt; a little something for you…</p>
            <h1 id="welcome-title" className="display">
              Happy Birthday,
              <span className="name">{name}!</span>
            </h1>
            <p className="greeting">{welcome.greeting}</p>

            <button className="btn" onClick={handleOpen}>
              {welcome.buttonLabel}
            </button>

            <div>
              <BackButton onClick={handleBack} />
            </div>
          </div>
        </section>
      </div>

      {showPhoto && (
        <Lightbox photo={{ src: welcome.picture, caption: "" }} onClose={closeLightbox} />
      )}
    </>
  );
}