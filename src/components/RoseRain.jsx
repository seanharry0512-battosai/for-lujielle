import { useEffect, useState } from "react";
import { createPortal } from "react-dom";

// A surprise rain of red roses that plays first when the site opens.
// The rest of the site (including the sign-in) stays hidden until GATE_MS, then fades in.
// A tap or key press skips ahead. All styles live in this file.
const GATE_MS = 10500; // when the sign-in fades in
const RAIN_MS = 12500; // when the rose overlay removes itself

const COLORS = [
  { base: "#a3142a", inner: "#c21d38", line: "#5e0a18", hl: "#e8566b" }, // classic crimson
  { base: "#8a0f22", inner: "#a8172e", line: "#4d0713", hl: "#d4465c" }, // deep red
  { base: "#c4122f", inner: "#de2a45", line: "#6b0b1b", hl: "#f27a8c" }, // bright red
  { base: "#740b1c", inner: "#8f1228", line: "#400510", hl: "#c23a50" }, // dark wine
];

const STYLES = `
#root { transition: opacity 1.4s ease; }
html.rose-intro #root { opacity: 0 !important; visibility: hidden !important; transition: none !important; }

.rose-rain { position: fixed; inset: 0; overflow: hidden; pointer-events: none; z-index: 99999; }
.rose-backdrop { position: absolute; inset: 0; background: #120709; opacity: 1; transition: opacity 1.4s ease; }
.rose-rain.is-revealed .rose-backdrop { opacity: 0; }

.rose-drop {
  position: absolute; top: 0; display: block; will-change: transform;
  animation-name: roseFall; animation-timing-function: linear; animation-fill-mode: both;
}
.rose-sway {
  display: block; width: 100%; height: 100%;
  animation: roseSway 1.8s ease-in-out infinite alternate;
  filter: drop-shadow(0 3px 4px rgba(0, 0, 0, 0.45));
}
@keyframes roseFall {
  from { transform: translate3d(0, -20vh, 0) rotate(0deg); }
  to   { transform: translate3d(var(--drift), 120vh, 0) rotate(var(--spin)); }
}
@keyframes roseSway {
  from { transform: translateX(calc(var(--sway) * -1)); }
  to   { transform: translateX(var(--sway)); }
}
`;

function prefersReducedMotion() {
  return typeof window !== "undefined" && !!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
}

// Runs before the first paint: add the styles and hide the site so the sign-in never flashes up.
if (typeof document !== "undefined") {
  if (!document.getElementById("rose-rain-styles")) {
    const style = document.createElement("style");
    style.id = "rose-rain-styles";
    style.textContent = STYLES;
    document.head.appendChild(style);
  }
  if (!prefersReducedMotion()) {
    document.documentElement.classList.add("rose-intro");
    // Safety net: the site can never stay hidden.
    setTimeout(() => document.documentElement.classList.remove("rose-intro"), GATE_MS + 5000);
  }
}

function makeDrops() {
  const count = window.innerWidth < 600 ? 28 : 46;
  return Array.from({ length: count }, (_, i) => ({
    id: i,
    left: Math.random() * 100, // % from the left
    size: 26 + Math.random() * 34, // px
    delay: Math.random() * 3.5, // seconds
    dur: 4.5 + Math.random() * 3, // seconds to fall
    drift: (Math.random() - 0.5) * 160, // sideways travel in px
    spin: (Math.random() < 0.5 ? -1 : 1) * (180 + Math.random() * 360), // degrees
    sway: 8 + Math.random() * 14, // px of side-to-side wobble
    c: COLORS[i % COLORS.length],
  }));
}

function Rose({ c }) {
  return (
    <svg viewBox="-1.05 -1.05 2.1 2.1" width="100%" height="100%" aria-hidden="true">
      <g fill="none" stroke={c.line} strokeWidth="0.06" strokeLinecap="round">
        <circle r="1" fill={c.base} />
        <path d="M-0.86 -0.2 A0.88 0.88 0 0 1 0.5 -0.72" />
        <path d="M0.88 0.1 A0.9 0.9 0 0 1 -0.4 0.8" />
        <path d="M-0.5 0.78 A0.9 0.9 0 0 1 -0.88 0.1" />
        <path d="M-0.62 -0.55 A0.84 0.84 0 0 1 0.15 -0.88" stroke={c.hl} strokeWidth="0.08" opacity="0.7" />
        <circle r="0.62" fill={c.inner} />
        <path d="M-0.5 0.1 A0.52 0.52 0 0 1 0.2 -0.5" />
        <path d="M0.52 0.05 A0.54 0.54 0 0 1 -0.1 0.52" />
        <circle r="0.32" fill={c.base} />
        <path d="M-0.28 0.02 A0.3 0.3 0 1 1 0.22 0.22 A0.17 0.17 0 1 1 -0.05 -0.05" />
      </g>
    </svg>
  );
}

export default function RoseRain() {
  const [drops] = useState(() => (prefersReducedMotion() ? [] : makeDrops()));
  const [revealed, setRevealed] = useState(false);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (drops.length === 0) return undefined;
    console.info("RoseRain is running");
    const root = document.documentElement;
    root.classList.add("rose-intro");

    const reveal = () => {
      root.classList.remove("rose-intro");
      setRevealed(true);
    };
    const t1 = setTimeout(reveal, GATE_MS);
    const t2 = setTimeout(() => setDone(true), RAIN_MS);
    window.addEventListener("pointerdown", reveal, { once: true });
    window.addEventListener("keydown", reveal, { once: true });

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      window.removeEventListener("pointerdown", reveal);
      window.removeEventListener("keydown", reveal);
      root.classList.remove("rose-intro");
    };
  }, [drops]);

  if (done || drops.length === 0) return null;

  // Rendered straight into <body>, so it stays visible while #root is hidden.
  return createPortal(
    <div className={`rose-rain ${revealed ? "is-revealed" : ""}`} aria-hidden="true">
      <div className="rose-backdrop" />
      {drops.map((d) => (
        <span
          key={d.id}
          className="rose-drop"
          style={{
            left: `${d.left}%`,
            width: `${d.size}px`,
            height: `${d.size}px`,
            "--drift": `${d.drift}px`,
            "--spin": `${d.spin}deg`,
            "--sway": `${d.sway}px`,
            animationDuration: `${d.dur}s`,
            animationDelay: `${d.delay}s`,
          }}
        >
          <span className="rose-sway" style={{ animationDelay: `${d.delay}s` }}>
            <Rose c={d.c} />
          </span>
        </span>
      ))}
    </div>,
    document.body
  );
}