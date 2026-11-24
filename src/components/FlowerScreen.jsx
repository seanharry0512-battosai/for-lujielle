import { Heart } from "lucide-react";
import SafeImage from "./SafeImage";
import BackButton from "./BackButton";
import siteConfig from "../config/siteConfig";

// Reads everything from siteConfig.flower: name, image and message.
export default function FlowerScreen({ onBack }) {
  const { name, image, message } = siteConfig.flower;

  return (
    <div className="center-screen">
      <section className="popup flower-window" aria-labelledby="flower-title">
        <div className="titlebar">
          <span className="dots"><i /><i /><i /></span>
          <span className="titlebar-text">flower.exe</span>
        </div>

        <div className="popup-body">
          <div className="flower-frame">
            <SafeImage src={image} alt={name} className="flower-photo" />
            <span className="sparkle s1" aria-hidden="true">✦</span>
            <span className="sparkle s2" aria-hidden="true">♡</span>
            <span className="sparkle s3" aria-hidden="true">✧</span>
          </div>

          <h2 id="flower-title" className="display flower-name">{name}</h2>

          <div className="divider" aria-hidden="true">
            <span /><Heart size={16} fill="currentColor" /><span />
          </div>

          <p className="greeting flower-message">{message}</p>

          <BackButton onClick={onBack} />
        </div>
      </section>
    </div>
  );
}
