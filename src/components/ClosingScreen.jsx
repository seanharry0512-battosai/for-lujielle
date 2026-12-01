import BackButton from "./BackButton";
import RedRoseBouquet from "./RedRoseBouquet";
import siteConfig from "../config/siteConfig";

// The last screen. onBack returns to the letter, onHome jumps to the homepage.
export default function ClosingScreen({ onBack, onHome }) {
  const { heading, message } = siteConfig.closing;

  return (
    <div className="center-screen">
      <section className="popup closing-window" aria-labelledby="closing-title">
        <div className="titlebar">
          <span className="dots"><i /><i /><i /></span>
          <span className="titlebar-text">goodbye.exe</span>
        </div>

        <div className="popup-body closing-body">
          <div className="closing-bouquet">
            <RedRoseBouquet />
          </div>
          <h1 id="closing-title" className="display closing-heading">{heading}</h1>
          <p className="closing-message">{message}</p>

          <div className="closing-actions">
            <BackButton onClick={onBack} />
            <button type="button" className="closing-home" onClick={onHome}>Back to Home</button>
          </div>
        </div>
      </section>
    </div>
  );
}