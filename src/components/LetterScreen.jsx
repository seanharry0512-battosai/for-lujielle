import { useEffect, useRef, useState } from "react";
import { Heart } from "lucide-react";
import BackButton from "./BackButton";
import siteConfig from "../config/siteConfig";

const OPEN_MS = 1500; // how long the envelope animation runs (see index.css)

// Gives every line of the letter a start time so the text appears one line after another.
// Longer lines stay a little longer before the next one appears.
function withDelays(lines) {
  const result = [];
  let time = 1.1;
  for (const line of lines) {
    result.push({ ...line, delay: time });
    time += 0.9 + Math.min(line.text.length / 120, 1.5);
  }
  return result;
}

// Reads everything from siteConfig.letter: title, paragraphs, closing and signature.
// onNext is optional: when App.jsx passes it, a "Continue" button appears after the letter.
export default function LetterScreen({ onBack, onNext }) {
  const { title, paragraphs, closing, signature } = siteConfig.letter;
  const [stage, setStage] = useState("closed"); // "closed" -> "opening" -> "open"
  const paperRef = useRef(null);

  // When the letter appears, move keyboard focus onto it (the envelope button is gone by then).
  useEffect(() => {
    if (stage === "open") paperRef.current?.focus({ preventScroll: true });
  }, [stage]);

  function handleOpen() {
    if (stage !== "closed") return;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) {
      setStage("open");
      return;
    }
    setStage("opening");
    setTimeout(() => setStage("open"), OPEN_MS);
  }

  if (stage === "open") {
    const lines = withDelays(
      [
        ...paragraphs.map((text) => ({ text, type: "body" })),
        { text: closing, type: "closing" },
        { text: signature, type: "signature" },
      ].filter((line) => line.text)
    );
    const last = lines[lines.length - 1];
    const backDelay = last ? last.delay + 1.2 : 0.5;

    return (
      <div className="center-screen">
        <div className="letter-wrap">
          <article
            ref={paperRef}
            tabIndex={-1}
            className="letter-paper"
            aria-labelledby="letter-title"
          >
            <span className="tape" aria-hidden="true" />
            <h2 id="letter-title" className="letter-title" style={{ animationDelay: "0.5s" }}>
              {title}
            </h2>
            {lines.map((line, i) => (
              <p
                key={i}
                className={`letter-line letter-${line.type}`}
                style={{ animationDelay: `${line.delay}s` }}
              >
                {line.text}
                {line.type === "signature" && <Heart size={20} fill="currentColor" />}
              </p>
            ))}
          </article>

          <div className="letter-back letter-actions" style={{ animationDelay: `${backDelay}s` }}>
            <BackButton onClick={onBack} />
            {onNext && (
              <button type="button" className="btn" onClick={onNext}>
                Continue ♡
              </button>
            )}
          </div>
        </div>
      </div>
    );
  }

  const isOpening = stage === "opening";

  return (
    <div className="center-screen">
      <div className={`envelope-scene ${isOpening ? "opening" : ""}`}>
        <p className="mono small env-label">&gt; 1 new message ♡</p>

        <button
          className={`envelope ${isOpening ? "is-open" : ""}`}
          onClick={handleOpen}
          disabled={isOpening}
          aria-label="Open the envelope"
        >
          <span className="env-back" />
          <span className="env-paper" aria-hidden="true"><i /><i /><i /><i /></span>
          <span className="env-front" />
          <span className="env-flap" />
          <span className="env-seal"><Heart size={22} fill="currentColor" /></span>
        </button>

        <p className="mono small env-hint">Tap the envelope to open it</p>
        <BackButton onClick={onBack} />
      </div>
    </div>
  );
}