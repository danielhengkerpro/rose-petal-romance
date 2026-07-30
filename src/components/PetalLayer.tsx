import { useMemo } from "react";
import { config } from "@/config/anniversary";
import petal1 from "@/assets/petal-1.png";
import petal2 from "@/assets/petal-2.png";
import petal3 from "@/assets/petal-3.png";
import petal4 from "@/assets/petal-4.png";
import petal5 from "@/assets/petal-5.png";

type Petal = {
  key: string;
  src: string;
  style: React.CSSProperties;
  className: string;
};

const BLOSSOMS = [petal1, petal3, petal5];
const ROSES = [petal2, petal1];
const SOFT = [petal4, petal1, petal5];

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

  const ratio = total / 26;
  const counts = {
    back: Math.round(8 * ratio),
    mid: Math.round(10 * ratio),
    front: Math.round(6 * ratio),
    spin: Math.round(2 * ratio),
  };

  const add = (
    n: number,
    kind: string,
    imgs: string[],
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
        src: pick(imgs),
        className: `petal petal-${kind}`,
        style: {
          left: `${(r() * 106 - 3).toFixed(2)}%`,
          width: `${(sizeMin + r() * (sizeMax - sizeMin)).toFixed(1)}px`,
          opacity: (opMin + r() * (opMax - opMin)).toFixed(2),
          animationDuration: `${dur.toFixed(1)}s`,
          animationDelay: `${(-r() * dur).toFixed(1)}s`,
          ["--swing" as string]: `${(r() * 140 - 70).toFixed(0)}px`,
          ["--spin" as string]: `${Math.round(r() * 540 - 270)}deg`,
        },
      });
    }
  };

  add(counts.back, "back", SOFT, 54, 74, 22, 32, 0.35, 0.5);
  add(counts.mid, "mid", BLOSSOMS, 62, 88, 17, 25, 0.55, 0.8);
  add(counts.front, "front", ROSES, 80, 118, 13, 19, 0.7, 0.95);
  add(counts.spin, "spin", SOFT, 60, 84, 12, 18, 0.6, 0.9);

  return petals;
}

export function PetalLayer() {
  const { enabled, count } = config.petalSettings;
  const petals = useMemo(() => build(count), [count]);
  if (!enabled) return null;

  return (
    <div className="petal-field" aria-hidden="true">
      {petals.map((p) => (
        <img
          key={p.key}
          src={p.src}
          alt=""
          loading="lazy"
          decoding="async"
          className={p.className}
          style={p.style}
        />
      ))}
    </div>
  );
}

export default PetalLayer;
