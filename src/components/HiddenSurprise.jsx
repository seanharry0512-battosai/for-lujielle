import { useCallback, useEffect, useRef, useState } from "react";
import { X } from "lucide-react";
import siteConfig from "../config/siteConfig";

// A tiny pixel heart, drawn from a grid ("#" = a filled square).
const HEART = [".##.##.", "#######", "#######", ".#####.", "..###..", "...#..."];

// Shows the faint heart. Clicking it opens a note; closing it returns to the same screen.
export default function HiddenSurprise() {
  const { heading, message, footer } = siteConfig.secret;
  const [open, setOpen] = useState(false);
  const [closing, setClosing] = useState(false);
  const heartRef = useRef(null);
  const closeRef = useRef(null);

  const close = useCallback(() => {
    setClosing(true);
    setTimeout(() => {
      setOpen(false);
      setClosing(false);
      heartRef.current?.focus();
    }, 250);
  }, []);

  useEffect(() => {
    if (!open) return;
    closeRef.current?.focus();
    function onKey(e) {
      if (e.key === "Escape") close();
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, close]);

  return (
    <>
      <button
        ref={heartRef}
        type="button"
        className="secret-heart"
        onClick={() => setOpen(true)}
        aria-label="A small hidden heart. Tap to open a secret note."
      >
        <svg viewBox="0 0 7 6" width="20" height="17" shapeRendering="crispEdges" aria-hidden="true">
          {HEART.flatMap((row, y) =>
            [...row].map((cell, x) =>
              cell === "#" ? <rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" fill="currentColor" /> : null
            )
          )}
        </svg>
      </button>

      {open && (
        <div className={`secret-overlay ${closing ? "closing" : ""}`} onClick={close}>
          <div
            className="secret-card"
            role="dialog"
            aria-modal="true"
            aria-labelledby="secret-title"
            onClick={(e) => e.stopPropagation()}
          >
            <span className="tape" aria-hidden="true" />
            <button ref={closeRef} type="button" className="secret-close" onClick={close} aria-label="Close message">
              <X size={20} />
            </button>
            <h2 id="secret-title" className="secret-heading">{heading}</h2>
            <p className="secret-message">{message}</p>
            <p className="secret-footer">{footer}</p>
            <button type="button" className="btn secret-done" onClick={close}>Close</button>
          </div>
        </div>
      )}
    </>
  );
}