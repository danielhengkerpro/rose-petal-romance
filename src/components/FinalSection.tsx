import { useMemo } from "react";
import { config } from "@/config/anniversary";
import { useReveal } from "@/hooks/useReveal";

const HEARTS = ["❤️", "💕", "💗", "🤍", "💖"];

export function FinalSection() {
  const { ref, shown } = useReveal<HTMLDivElement>(0.2);

  const hearts = useMemo(
    () =>
      Array.from({ length: 18 }, (_, i) => {
        const dur = 9 + ((i * 7) % 11);
        return {
          key: i,
          emoji: HEARTS[i % HEARTS.length],
          style: {
            left: `${(i * 5.7 + 3) % 96}%`,
            fontSize: `${14 + ((i * 5) % 18)}px`,
            animationDuration: `${dur}s`,
            animationDelay: `${-((i * 3.3) % dur)}s`,
            ["--swing" as string]: `${((i * 37) % 90) - 45}px`,
          } as React.CSSProperties,
        };
      }),
    [],
  );

  return (
    <div
      ref={ref}
      className="relative overflow-hidden rounded-[2rem] border border-border bg-card/70 px-6 py-20 text-center backdrop-blur-md sm:px-14 sm:py-28"
      style={{ boxShadow: "var(--shadow-romance)" }}
    >
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        {hearts.map((h) => (
          <span key={h.key} className="floating-heart" style={h.style}>
            {h.emoji}
          </span>
        ))}
      </div>

      <div className={`relative reveal ${shown ? "reveal-in" : ""}`}>
        <p className="text-[0.65rem] uppercase tracking-[0.4em] text-crimson">
          Always
        </p>
        <p className="mx-auto mt-6 max-w-2xl font-script text-4xl leading-snug text-primary sm:text-6xl">
          {config.finalMessage}
        </p>
        <div className="mx-auto mt-10 h-px w-28 bg-gradient-to-r from-transparent via-crimson to-transparent" />
        <p className="mt-6 font-script text-2xl text-crimson sm:text-3xl">
          {config.coupleName1} &amp; {config.coupleName2}
        </p>
      </div>
    </div>
  );
}
