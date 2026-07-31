import { useEffect, useState } from "react";
import { config } from "@/config/anniversary";

function diff(start: Date) {
  const ms = Date.now() - start.getTime();
  const total = Math.max(0, Math.floor(ms / 1000));
  return {
    days: Math.floor(total / 86400),
    hours: Math.floor((total % 86400) / 3600),
    minutes: Math.floor((total % 3600) / 60),
    seconds: total % 60,
  };
}

const pad = (n: number) => String(n).padStart(2, "0");

export function DaysCounter() {
  const start = new Date(`${config.relationshipStartDate}T00:00:00`);
  const [t, setT] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    setT(diff(start));
    const id = setInterval(() => setT(diff(start)), 1000);
    return () => clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [config.relationshipStartDate]);

  const cells = [
    { label: "Days", value: t.days.toLocaleString() },
    { label: "Hours", value: pad(t.hours) },
    { label: "Minutes", value: pad(t.minutes) },
    { label: "Seconds", value: pad(t.seconds) },
  ];

  return (
    <div className="mx-auto grid w-full max-w-md grid-cols-4 gap-2 sm:max-w-xl sm:gap-4">
      {cells.map((c) => (
        <div
          key={c.label}
          className="rounded-2xl border border-border bg-card/70 px-1 py-4 text-center backdrop-blur-md sm:py-6"
          style={{ boxShadow: "var(--shadow-romance)" }}
        >
          <div className="font-script text-3xl leading-none text-primary sm:text-5xl">
            {c.value}
          </div>
          <div className="mt-2 text-[0.55rem] uppercase tracking-[0.25em] text-muted-foreground sm:text-[0.65rem]">
            {c.label}
          </div>
        </div>
      ))}
    </div>
  );
}
