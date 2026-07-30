import { useEffect, useRef, useState } from "react";
import { config } from "@/config/anniversary";

const LEN = config.pinCode.length;

export function PinScreen({ onUnlock }: { onUnlock: () => void }) {
  const [value, setValue] = useState("");
  const [error, setError] = useState(false);
  const [leaving, setLeaving] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  useEffect(() => {
    if (value.length !== LEN) return;
    if (value === config.pinCode) {
      setLeaving(true);
      const t = setTimeout(onUnlock, 650);
      return () => clearTimeout(t);
    }
    setError(true);
    const t = setTimeout(() => {
      setError(false);
      setValue("");
    }, 600);
    return () => clearTimeout(t);
  }, [value, onUnlock]);

  return (
    <div
      className={`fixed inset-0 z-40 flex flex-col items-center justify-center px-6 text-center transition-all duration-700 ${
        leaving ? "scale-105 opacity-0" : "opacity-100"
      }`}
      style={{ background: "var(--gradient-romance)" }}
      onClick={() => inputRef.current?.focus()}
    >
      <span className="text-3xl">🔒</span>
      <h1 className="mt-5 font-script text-4xl text-primary sm:text-5xl">
        A letter for you
      </h1>
      <p className="mt-3 max-w-xs text-sm text-muted-foreground">
        Enter our secret code to open it.
      </p>

      <div className={`mt-9 flex gap-3 ${error ? "animate-shake" : ""}`}>
        {Array.from({ length: LEN }).map((_, i) => (
          <div
            key={i}
            className={`flex h-14 w-11 items-center justify-center rounded-xl border bg-card/70 text-2xl font-medium text-primary backdrop-blur-sm transition-colors sm:h-16 sm:w-13 ${
              error
                ? "border-destructive"
                : i === value.length
                  ? "border-crimson"
                  : "border-border"
            }`}
            style={{ boxShadow: "var(--shadow-romance)" }}
          >
            {value[i] ? "•" : ""}
          </div>
        ))}
      </div>

      <p
        className={`mt-5 h-5 text-sm ${error ? "text-destructive" : "text-muted-foreground"}`}
      >
        {error ? "Not quite — try again, my love." : `Hint: ${config.pinHint}`}
      </p>

      <input
        ref={inputRef}
        value={value}
        onChange={(e) =>
          setValue(e.target.value.replace(/\D/g, "").slice(0, LEN))
        }
        inputMode="numeric"
        autoComplete="off"
        aria-label="Secret code"
        className="absolute h-px w-px opacity-0"
      />

      <button
        type="button"
        onClick={() => inputRef.current?.focus()}
        className="mt-8 rounded-full border border-crimson/40 px-6 py-2 text-xs uppercase tracking-[0.3em] text-primary transition-colors hover:bg-crimson/10"
      >
        Tap to type
      </button>
    </div>
  );
}
