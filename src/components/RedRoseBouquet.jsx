// A top-down illustrated bouquet made only of red roses with green leaves,
// wrapped in the same ruffled pink paper as the flower screen.
// Drawn in code, so no image file is needed. Used on the closing screen only.
const CX = 200;
const CY = 200;

const ROSE_COLORS = [
  { base: "#a3142a", inner: "#c21d38", line: "#5e0a18", hl: "#e8566b" }, // classic crimson
  { base: "#8a0f22", inner: "#a8172e", line: "#4d0713", hl: "#d4465c" }, // deep red
  { base: "#c4122f", inner: "#de2a45", line: "#6b0b1b", hl: "#f27a8c" }, // bright red
  { base: "#740b1c", inner: "#8f1228", line: "#400510", hl: "#c23a50" }, // dark wine
];
// Which color each rose gets. Crimson and deep red dominate.
const PATTERN = [0, 1, 2, 0, 3, 1, 0, 2, 1, 0, 3, 2, 0, 1, 2];

// Leaves sit in a ring behind the roses and peek out around the edge.
const LEAVES = Array.from({ length: 18 }, (_, k) => {
  const a1 = Math.sin(k * 12.9898 + 4.1) * 43758.5453;
  const j = a1 - Math.floor(a1);
  return {
    a: (360 / 18) * k + (j - 0.5) * 10,
    r: 124 + (k % 2) * 8,
    s: 0.95 + (k % 3) * 0.12,
    dark: k % 2 === 0,
  };
});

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
      {/* outer petals */}
      <circle r="1" fill={c.base} />
      <path d="M-0.86 -0.2 A0.88 0.88 0 0 1 0.5 -0.72" />
      <path d="M0.88 0.1 A0.9 0.9 0 0 1 -0.4 0.8" />
      <path d="M-0.5 0.78 A0.9 0.9 0 0 1 -0.88 0.1" />
      {/* soft highlight on the petal edge */}
      <path d="M-0.62 -0.55 A0.84 0.84 0 0 1 0.15 -0.88" stroke={c.hl} strokeWidth={sw * 1.4} opacity="0.7" />
      {/* middle petals */}
      <circle r="0.62" fill={c.inner} />
      <path d="M-0.5 0.1 A0.52 0.52 0 0 1 0.2 -0.5" />
      <path d="M0.52 0.05 A0.54 0.54 0 0 1 -0.1 0.52" />
      <path d="M-0.36 -0.28 A0.46 0.46 0 0 1 0.1 -0.46" stroke={c.hl} strokeWidth={sw * 1.2} opacity="0.6" />
      {/* the curled heart of the rose */}
      <circle r="0.32" fill={c.base} />
      <path d="M-0.28 0.02 A0.3 0.3 0 1 1 0.22 0.22 A0.17 0.17 0 1 1 -0.05 -0.05" />
    </g>
  );
}

function Leaf({ a, r, s, dark }) {
  const rad = (a * Math.PI) / 180;
  const x = CX + r * Math.cos(rad);
  const y = CY + r * Math.sin(rad);
  const fill = dark ? "#4f7d4a" : "#6b9a63";
  // Rotate so the tip of the leaf points away from the center.
  return (
    <g transform={`translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${(a + 90).toFixed(1)}) scale(${s})`}>
      <path d="M0 0 Q-17 -20 0 -50 Q17 -20 0 0Z" fill={fill} stroke="#2f5a2c" strokeWidth="1.5" strokeLinejoin="round" />
      <path d="M0 -3 L0 -42" fill="none" stroke="#2f5a2c" strokeWidth="1.1" strokeLinecap="round" />
      <path d="M0 -14 L-7 -22 M0 -14 L7 -22 M0 -26 L-6 -33 M0 -26 L6 -33" fill="none" stroke="#2f5a2c" strokeWidth="0.9" strokeLinecap="round" opacity="0.7" />
    </g>
  );
}

export default function RedRoseBouquet() {
  const COUNT = 26;
  const SPACING = 24;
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
      aria-label="A bouquet of red roses with green leaves wrapped in pink paper"
    >
      {/* wrapping paper */}
      <path d={ruffle(186, 9, 17, 0)} fill="#d79fb4" stroke="#a8506f" strokeWidth="2" strokeLinejoin="round" />
      <path d={ruffle(170, 8, 12, 1)} fill="#efc4d2" stroke="#c07a95" strokeWidth="1.5" strokeLinejoin="round" />

      {/* leaves, behind the roses */}
      {LEAVES.map((l, i) => (
        <Leaf key={i} {...l} />
      ))}

      {/* roses */}
      {roses.map((p) => (
        <Rose key={p.i} x={p.x} y={p.y} r={p.r} c={p.c} rot={p.rot} />
      ))}
    </svg>
  );
}