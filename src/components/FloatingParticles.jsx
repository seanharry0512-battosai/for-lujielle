import { useMemo } from "react";

const SYMBOLS = ["♡", "✦", "·", "♥", "✧"];

// Small hearts and stars that drift upward. Kept to 16 for performance.
export default function FloatingParticles({ count = 16 }) {
  const particles = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        id: i,
        symbol: SYMBOLS[i % SYMBOLS.length],
        left: Math.random() * 100,
        size: 10 + Math.random() * 14,
        duration: 12 + Math.random() * 14,
        delay: -Math.random() * 20,
      })),
    [count]
  );

  return (
    <div className="particles" aria-hidden="true">
      {particles.map((p) => (
        <span
          key={p.id}
          style={{
            left: `${p.left}%`,
            fontSize: `${p.size}px`,
            animationDuration: `${p.duration}s`,
            animationDelay: `${p.delay}s`,
          }}
        >
          {p.symbol}
        </span>
      ))}
    </div>
  );
}
