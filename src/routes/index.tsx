import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { config } from "@/config/anniversary";
import { PetalLayer } from "@/components/PetalLayer";
import { LoadingScreen } from "@/components/LoadingScreen";
import { PinScreen } from "@/components/PinScreen";
import { DaysCounter } from "@/components/DaysCounter";
import { Timeline } from "@/components/Timeline";
import { HeartGallery } from "@/components/HeartGallery";
import { MessageReveals } from "@/components/MessageReveals";
import { FinalSection } from "@/components/FinalSection";
import { MusicPlayer } from "@/components/MusicPlayer";
import { useReveal } from "@/hooks/useReveal";

const title = `${config.heroTitle} — ${config.coupleName1} & ${config.coupleName2}`;
const description = `A digital love letter: our timeline, our photos in a heart, and every day we've spent together since ${config.relationshipStartDate}.`;

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Section({
  children,
  eyebrow,
  heading,
  className = "",
}: {
  children: React.ReactNode;
  eyebrow?: string;
  heading?: string;
  className?: string;
}) {
  const { ref, shown } = useReveal<HTMLDivElement>(0.15);
  return (
    <section className={`px-5 py-16 sm:py-24 ${className}`}>
      <div className="mx-auto w-full max-w-4xl">
        {(eyebrow || heading) && (
          <div
            ref={ref}
            className={`reveal ${shown ? "reveal-in" : ""} mb-12 text-center`}
          >
            {eyebrow && (
              <p className="text-[0.62rem] uppercase tracking-[0.4em] text-crimson">
                {eyebrow}
              </p>
            )}
            {heading && (
              <h2 className="mt-3 font-script text-4xl text-primary sm:text-6xl">
                {heading}
              </h2>
            )}
          </div>
        )}
        {children}
      </div>
    </section>
  );
}

function Index() {
  const [stage, setStage] = useState<"loading" | "pin" | "site">("loading");

  return (
    <main className="relative min-h-screen">
      {config.petalSettings.enabled && <PetalLayer />}

      {stage === "loading" && (
        <LoadingScreen onDone={() => setStage("pin")} />
      )}
      {stage === "pin" && <PinScreen onUnlock={() => setStage("site")} />}

      <div
        className={`relative z-10 transition-opacity duration-1000 ${
          stage === "site" ? "opacity-100" : "opacity-0"
        }`}
      >
        {/* Hero */}
        <header className="flex min-h-[92vh] flex-col items-center justify-center px-6 text-center">
          <p className="text-[0.62rem] uppercase tracking-[0.45em] text-crimson">
            {new Date(
              `${config.relationshipStartDate}T00:00:00`,
            ).getFullYear()}{" "}
            — Forever
          </p>
          <h1 className="mt-6 font-script text-6xl leading-[1.05] text-primary sm:text-8xl">
            {config.heroTitle}
          </h1>
          <div className="mt-8 flex items-center gap-4">
            <span className="h-px w-10 bg-crimson/50" />
            <span className="text-lg">🌹</span>
            <span className="h-px w-10 bg-crimson/50" />
          </div>
          <p className="mt-8 font-script text-4xl text-crimson sm:text-5xl">
            {config.coupleName1} &amp; {config.coupleName2}
          </p>
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-muted-foreground sm:max-w-md sm:text-base">
            {config.heroSubtitle}
          </p>
          <span className="mt-14 animate-soft-pulse text-xs tracking-[0.3em] text-muted-foreground">
            ↓
          </span>
        </header>

        <Section eyebrow="Since our first hello" heading="Days Together">
          <DaysCounter />
        </Section>

        <Section eyebrow="The story so far" heading="Our Timeline">
          <Timeline />
        </Section>

        <Section eyebrow="Every frame of us" heading="A Heart of Moments">
          <HeartGallery />
        </Section>

        <Section eyebrow="Words I mean" heading="For You">
          <MessageReveals />
        </Section>

        <Section className="pb-28">
          <FinalSection />
        </Section>
      </div>

      <MusicPlayer autoStart={stage === "site"} />
    </main>
  );
}
