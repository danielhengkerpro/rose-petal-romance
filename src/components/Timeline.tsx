import { config } from "@/config/anniversary";
import { useReveal } from "@/hooks/useReveal";

function Item({
  event,
  index,
}: {
  event: (typeof config.timelineEvents)[number];
  index: number;
}) {
  const { ref, shown } = useReveal<HTMLLIElement>();
  const left = index % 2 === 0;

  return (
    <li
      ref={ref}
      className={`relative pl-12 sm:w-1/2 sm:pl-0 ${
        left ? "sm:self-start sm:pr-12 sm:text-right" : "sm:self-end sm:pl-12"
      } reveal ${shown ? "reveal-in" : ""}`}
      style={{ transitionDelay: `${index * 90}ms` }}
    >
      <span
        className={`absolute top-6 left-2 text-lg sm:left-auto ${
          left ? "sm:-right-[1.15rem]" : "sm:-left-[1.15rem]"
        }`}
      >
        🌹
      </span>
      <div
        className="rounded-2xl border border-border bg-card/75 p-5 backdrop-blur-md sm:p-6"
        style={{ boxShadow: "var(--shadow-romance)" }}
      >
        <div className="text-[0.65rem] uppercase tracking-[0.3em] text-crimson">
          {event.date}
        </div>
        <h3 className="mt-2 font-script text-3xl text-primary">
          {event.title}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
          {event.description}
        </p>
      </div>
    </li>
  );
}

export function Timeline() {
  return (
    <div className="relative mx-auto max-w-3xl">
      <div className="absolute top-0 bottom-0 left-[0.6rem] w-px bg-gradient-to-b from-transparent via-crimson/50 to-transparent sm:left-1/2" />
      <ul className="flex flex-col gap-8">
        {config.timelineEvents.map((e, i) => (
          <Item key={e.title} event={e} index={i} />
        ))}
      </ul>
    </div>
  );
}
