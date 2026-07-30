import { useEffect, useState } from "react";
import { config } from "@/config/anniversary";
import { useReveal } from "@/hooks/useReveal";

const photos = config.heartPhotos.slice(0, 20);

const points = photos.map((_, i) => {
  const t = (i / photos.length) * Math.PI * 2 + Math.PI / 2;
  const x = 16 * Math.sin(t) ** 3;
  const y =
    13 * Math.cos(t) -
    5 * Math.cos(2 * t) -
    2 * Math.cos(3 * t) -
    Math.cos(4 * t);
  return {
    left: 50 + (x / 17) * 44,
    top: 50 - (y / 17) * 42,
  };
});

export function HeartGallery() {
  const { ref, shown } = useReveal<HTMLDivElement>(0.1);
  const [open, setOpen] = useState<number | null>(null);
  const [loaded, setLoaded] = useState<Record<number, boolean>>({});

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <div
        ref={ref}
        className="relative mx-auto aspect-square w-full max-w-[22rem] px-2 sm:max-w-xl"
        style={{ filter: "drop-shadow(var(--shadow-glow))" }}
      >
        {photos.map((src, i) => (
          <button
            key={src}
            type="button"
            onClick={() => setOpen(i)}
            aria-label={`Open photo ${i + 1}`}
            className={`absolute size-[17%] -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-full border-2 border-cream/80 bg-muted transition-transform duration-300 hover:z-10 hover:scale-110 sm:size-[16%] reveal ${
              shown ? "reveal-in" : ""
            }`}
            style={{
              left: `${points[i].left}%`,
              top: `${points[i].top}%`,
              transitionDelay: `${i * 60}ms`,
              boxShadow: "var(--shadow-romance)",
            }}
          >
            {!loaded[i] && (
              <span className="absolute inset-0 animate-pulse bg-accent/60" />
            )}
            <img
              src={src}
              alt=""
              loading="lazy"
              decoding="async"
              onLoad={() => setLoaded((s) => ({ ...s, [i]: true }))}
              className={`size-full object-cover transition-opacity duration-500 ${
                loaded[i] ? "opacity-100" : "opacity-0"
              }`}
            />
          </button>
        ))}
      </div>

      {open !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-primary/70 p-6 backdrop-blur-md"
          onClick={() => setOpen(null)}
          role="dialog"
          aria-modal="true"
        >
          <img
            src={photos[open]}
            alt=""
            className="animate-shimmer-in max-h-[80vh] w-auto max-w-full rounded-3xl border-4 border-cream/80 object-contain"
            style={{ boxShadow: "var(--shadow-romance)" }}
          />
          <button
            type="button"
            aria-label="Close"
            onClick={() => setOpen(null)}
            className="absolute top-6 right-6 rounded-full border border-cream/50 bg-card/20 px-4 py-2 text-sm text-cream backdrop-blur-md"
          >
            ✕
          </button>
        </div>
      )}
    </>
  );
}
