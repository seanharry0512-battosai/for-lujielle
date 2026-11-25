// A top-down illustrated bouquet: cream and blush roses with pink tulips,
// wrapped in ruffled pink paper. Drawn in code, so no image file is needed.
const CX = 200;
const CY = 200;

const ROSE_COLORS = [
  { base: "#f7eedf", inner: "#fcf6ec", line: "#c8b392" }, // cream
  { base: "#fbf7f2", inner: "#fffdfa", line: "#d3c3b7" }, // white
  { base: "#ebbcc2", inner: "#f4d2d6", line: "#b97982" }, // blush
  { base: "#dc9ea9", inner: "#ecbcc4", line: "#a85d6c" }, // dusty pink
];
// Which color each rose gets. Whites and creams dominate, with blush mixed in.
const PATTERN = [1, 0, 2, 1, 0, 3, 1, 2, 0, 1, 2, 1, 0, 3, 1];

// Tulips sit on three rings around the center.
// r = distance from the center, n = how many, start = angle of the first one.
// Each ring starts at a different angle, so the tulips never line up.
const RINGS = [
  { r: 62, n: 3, start: -90 },
  { r: 108, n: 5, start: -54 },
  { r: 146, n: 7, start: -77 },
];
const SCATTER = 6; // how far (in degrees and units) each tulip may drift. 0 = perfectly neat.
const TULIP_SIZE = 0.82;

const TULIPS = RINGS.flatMap(({ r, n, start }, ri) =>
  Array.from({ length: n }, (_, k) => {
    // two repeatable "random" numbers between 0 and 1
    const a1 = Math.sin((ri + 1) * 12.9898 + k * 78.233) * 43758.5453;
    const a2 = Math.sin((ri + 1) * 39.346 + k * 11.135) * 24634.6345;
    const j1 = a1 - Math.floor(a1);
    const j2 = a2 - Math.floor(a2);
    return {
      a: start + (360 / n) * k + (j1 - 0.5) * 2 * SCATTER,
      r: r + (j2 - 0.5) * 2 * SCATTER,
    };
  })
);

// A wavy circle, used for the ruffled wrapping paper.
function ruffle(r, amp, waves, phase) {
  const pts = [];
  for (let k = 0; k <= 240; k++) {
    const t = (k / 240) * Math.PI * 2;
    const rad = r + amp * Math.sin(waves * t + phase);
    pts.push(`${(CX + rad * Math.cos(t)).toFixed(1)} ${(CY + rad * Math.sin(t)).toFixed(1)}`);
  }
  return `M${pts.join(" L")}Z`;
}

function Rose({ x, y, r, c, rot }) {
  const sw = 1.6 / r; // keeps the outline thin after scaling
  return (
    <g
      transform={`translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${rot}) scale(${r})`}
      fill="none"
      stroke={c.line}
      strokeWidth={sw}
      strokeLinecap="round"
    >
      <circle r="1" fill={c.base} />
      <path d="M-0.86 -0.2 A0.88 0.88 0 0 1 0.5 -0.72" />
      <path d="M0.88 0.1 A0.9 0.9 0 0 1 -0.4 0.8" />
      <circle r="0.62" fill={c.inner} />
      <path d="M-0.5 0.1 A0.52 0.52 0 0 1 0.2 -0.5" />
      <path d="M0.52 0.05 A0.54 0.54 0 0 1 -0.1 0.52" />
      <path d="M-0.28 0.02 A0.3 0.3 0 1 1 0.22 0.22 A0.17 0.17 0 1 1 -0.05 -0.05" />
    </g>
  );
}

function Tulip({ a, r }) {
  const rad = (a * Math.PI) / 180;
  const x = CX + r * Math.cos(rad);
  const y = CY + r * Math.sin(rad);
  // Rotate so the tip of the tulip and its leaves point away from the center.
  return (
    <g transform={`translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${(a + 90).toFixed(1)}) scale(${TULIP_SIZE})`}>
      <path d="M-2 10 Q-30 -8 -22 -48 Q-6 -24 -2 10Z" fill="#5f8c58" stroke="#3d6339" strokeWidth="1.5" strokeLinejoin="round" />
      <path d="M2 10 Q30 -8 22 -48 Q6 -24 2 10Z" fill="#6b9a63" stroke="#3d6339" strokeWidth="1.5" strokeLinejoin="round" />
      <path d="M0 -24 Q17 -8 14 9 Q9 24 0 24 Q-9 24 -14 9 Q-17 -8 0 -24Z" fill="#cf6b86" stroke="#8c3c58" strokeWidth="1.8" strokeLinejoin="round" />
      <path d="M0 -21 Q7 0 0 21 Q-7 0 0 -21Z" fill="#e891a8" stroke="#8c3c58" strokeWidth="1.2" strokeLinejoin="round" />
    </g>
  );
}

export default function Bouquet() {
  const COUNT = 30;
  const SPACING = 26.5;
  const roses = [];
  // Roses sit on a spiral (like a sunflower). Drawn from the outside in,
  // so the center roses end up on top.
  for (let i = COUNT - 1; i >= 0; i--) {
    const dist = SPACING * Math.sqrt(i + 0.6);
    const angle = i * 2.39996323; // the "golden angle"
    roses.push({
      i,
      x: CX + dist * Math.cos(angle),
      y: CY + dist * Math.sin(angle),
      r: 27 + (i % 3),
      c: ROSE_COLORS[PATTERN[i % PATTERN.length]],
      rot: (i * 47) % 360,
    });
  }

  return (
    <svg
      className="bouquet"
      viewBox="0 0 400 400"
      role="img"
      aria-label="A bouquet of white roses and pink tulips wrapped in pink paper"
    >
      {/* wrapping paper */}
      <path d={ruffle(186, 9, 17, 0)} fill="#d79fb4" stroke="#a8506f" strokeWidth="2" strokeLinejoin="round" />
      <path d={ruffle(170, 8, 12, 1)} fill="#efc4d2" stroke="#c07a95" strokeWidth="1.5" strokeLinejoin="round" />

      {/* roses */}
      {roses.map((p) => (
        <Rose key={p.i} x={p.x} y={p.y} r={p.r} c={p.c} rot={p.rot} />
      ))}

      {/* tulips, in three evenly spaced rings */}
      {TULIPS.map((t, i) => (
        <Tulip key={i} a={t.a} r={t.r} />
      ))}
    </svg>
  );
}