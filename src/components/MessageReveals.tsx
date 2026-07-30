import { config } from "@/config/anniversary";
import { useReveal } from "@/hooks/useReveal";

function Card({ text, index }: { text: string; index: number }) {
  const { ref, shown } = useReveal<HTMLDivElement>(0.25);
  return (
    <div
      ref={ref}
      className={`reveal ${shown ? "reveal-in" : ""} relative mx-auto max-w-xl rounded-3xl border border-border bg-card/75 px-7 py-10 text-center backdrop-blur-md sm:px-12`}
      style={{
        boxShadow: "var(--shadow-romance)",
        transitionDelay: `${(index % 2) * 120}ms`,
      }}
    >
      <span className="absolute -top-4 left-1/2 -translate-x-1/2 text-2xl">
        {["🌹", "💌", "🕯️", "💍"][index % 4]}
      </span>
      <p className="font-script text-3xl leading-relaxed text-primary sm:text-4xl">
        {text}
      </p>
    </div>
  );
}

export function MessageReveals() {
  return (
    <div className="flex flex-col gap-14">
      {config.messages.map((m, i) => (
        <Card key={m} text={m} index={i} />
      ))}
    </div>
  );
}
