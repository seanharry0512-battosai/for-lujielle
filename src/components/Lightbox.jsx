import { useCallback, useEffect, useRef, useState } from "react";
import { X } from "lucide-react";
import SafeImage from "./SafeImage";

const CLOSE_MS = 250; // must match the closing animation time in index.css

export default function Lightbox({ photo, onClose }) {
  const [closing, setClosing] = useState(false);
  const closeBtnRef = useRef(null);
  const timerRef = useRef(null);

  // Plays the exit animation first, then tells the gallery to remove us.
  const requestClose = useCallback(() => {
    if (timerRef.current) return; // already closing
    setClosing(true);
    timerRef.current = setTimeout(onClose, CLOSE_MS);
  }, [onClose]);

  useEffect(() => {
    const opener = document.activeElement; // the polaroid that was tapped
    closeBtnRef.current?.focus();

    const onKey = (e) => {
      if (e.key === "Escape") requestClose();
    };
    document.addEventListener("keydown", onKey);

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden"; // stop the page scrolling behind

    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
      opener?.focus?.();
    };
  }, [requestClose]);

  return (
    <div
      className={`lightbox ${closing ? "closing" : ""}`}
      role="dialog"
      aria-modal="true"
      aria-label={photo.caption || "Photo"}
      onClick={requestClose}
    >
      <figure className="lightbox-card" onClick={(e) => e.stopPropagation()}>
        <SafeImage src={photo.src} alt={photo.caption} className="lightbox-photo" />
        {photo.caption && <figcaption className="lightbox-caption">{photo.caption}</figcaption>}
      </figure>

      <button
        ref={closeBtnRef}
        className="lightbox-close"
        aria-label="Close photo"
        onClick={(e) => {
          e.stopPropagation();
          requestClose();
        }}
      >
        <X size={22} />
      </button>
    </div>
  );
}