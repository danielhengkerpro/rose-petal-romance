import { useEffect, useState } from "react";

const QUOTES = [
  "“In all the world, there is no heart for me like yours.”",
  "“And suddenly all the love songs were about you.”",
];

export function LoadingScreen({ onDone }: { onDone: () => void }) {
  const [leaving, setLeaving] = useState(false);
  const quote = QUOTES[0];

  useEffect(() => {
    const t1 = setTimeout(() => setLeaving(true), 2200);
    const t2 = setTimeout(onDone, 3000);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [onDone]);

  return (
    <div
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center px-8 text-center transition-opacity duration-700 ${
        leaving ? "opacity-0" : "opacity-100"
      }`}
      style={{ background: "var(--gradient-romance)" }}
    >
      <div className="animate-soft-pulse text-5xl">🌹</div>
      <p
        className="animate-shimmer-in mt-8 max-w-xs font-script text-3xl leading-snug text-primary sm:text-4xl"
        style={{ animationDelay: "0.3s" }}
      >
        {quote}
      </p>
      <div className="mt-10 h-px w-24 bg-gradient-to-r from-transparent via-crimson to-transparent" />
      <p className="mt-4 text-[0.7rem] uppercase tracking-[0.4em] text-muted-foreground">
        Opening
      </p>
    </div>
  );
}
