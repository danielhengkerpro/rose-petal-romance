import { useMemo } from "react";
import { config } from "@/config/anniversary";

type Petal = {
  key: string;
  emoji: string;
  style: React.CSSProperties;
  className: string;
};

const LAYER1 = ["🌹"];
const LAYER2 = ["🌺", "🌸", "💐"];
const LAYER3 = ["🌹", "🥀", "💮"];
const TINTS = [
  "petal-tint-deep",
  "petal-tint-rose",
  "petal-tint-light",
  "petal-tint-gold",
  "",
  "",
];

// deterministic pseudo-random so SSR and client agree
function rng(seed: number) {
  let s = seed * 9301 + 49297;
  return () => {
    s = (s * 9301 + 49297) % 233280;
    return s / 233280;
  };
}

function build(total: number): Petal[] {
  const r = rng(7);
  const petals: Petal[] = [];
  const pick = <T,>(arr: T[]) => arr[Math.floor(r() * arr.length)];

  const ratio = total / 80;
  const counts = {
    back: Math.round(22 * ratio),
    mid: Math.round(27 * ratio),
    front: Math.round(17 * ratio),
    up: Math.round(8 * ratio),
    spin: Math.round(3 * ratio),
    drift: Math.round(3 * ratio),
  };

  const add = (
    n: number,
    kind: string,
    emojis: string[],
    sizeMin: number,
    sizeMax: number,
    durMin: number,
    durMax: number,
    opMin: number,
    opMax: number,
  ) => {
    for (let i = 0; i < n; i++) {
      const dur = durMin + r() * (durMax - durMin);
      petals.push({
        key: `${kind}-${i}`,
        emoji: pick(emojis),
        className: `petal petal-${kind} ${pick(TINTS)}`,
        style: {
          left: `${(r() * 104 - 2).toFixed(2)}%`,
          fontSize: `${(sizeMin + r() * (sizeMax - sizeMin)).toFixed(1)}px`,
          opacity: (opMin + r() * (opMax - opMin)).toFixed(2),
          animationDuration: `${dur.toFixed(1)}s`,
          animationDelay: `${(-r() * dur).toFixed(1)}s`,
          ["--swing" as string]: `${(r() * 90 - 45).toFixed(0)}px`,
          ["--spin" as string]: `${Math.round(r() * 540 - 270)}deg`,
          ["--top" as string]: `${(r() * 100).toFixed(1)}%`,
        },
      });
    }
  };

  add(counts.back, "back", LAYER1, 30, 40, 20, 30, 0.15, 0.25);
  add(counts.mid, "mid", LAYER2, 20, 28, 15, 20, 0.3, 0.5);
  add(counts.front, "front", LAYER3, 15, 25, 10, 15, 0.5, 0.7);
  add(counts.up, "up", [...LAYER2, ...LAYER3], 16, 26, 14, 22, 0.35, 0.6);
  add(counts.spin, "spin", LAYER3, 18, 26, 9, 14, 0.45, 0.7);
  add(counts.drift, "drift", LAYER2, 18, 28, 16, 24, 0.3, 0.5);

  return petals;
}

export function PetalLayer() {
  const { enabled, count } = config.petalSettings;
  const petals = useMemo(() => build(count), [count]);
  if (!enabled) return null;

  return (
    <div className="petal-field" aria-hidden="true">
      {petals.map((p) => (
        <span key={p.key} className={p.className} style={p.style}>
          {p.emoji}
        </span>
      ))}
    </div>
  );
}

export default PetalLayer;
