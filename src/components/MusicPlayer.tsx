import { useEffect, useRef, useState } from "react";
import { Music, Pause, Play, Volume2, VolumeX } from "lucide-react";
import { config } from "@/config/anniversary";

export function MusicPlayer({ autoStart }: { autoStart: boolean }) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const [available, setAvailable] = useState(true);

  useEffect(() => {
    if (!autoStart) return;
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = 0.45;
    audio
      .play()
      .then(() => setPlaying(true))
      .catch(() => setPlaying(false));
  }, [autoStart]);

  const toggle = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (playing) {
      audio.pause();
      setPlaying(false);
    } else {
      audio
        .play()
        .then(() => setPlaying(true))
        .catch(() => setAvailable(false));
    }
  };

  const toggleMute = () => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.muted = !audio.muted;
    setMuted(audio.muted);
  };

  return (
    <div className="fixed right-4 bottom-4 z-40 flex items-center gap-2 rounded-full border border-border bg-card/85 px-3 py-2 backdrop-blur-md sm:right-6 sm:bottom-6">
      <audio
        ref={audioRef}
        src={config.musicURL}
        loop
        preload="none"
        onError={() => setAvailable(false)}
      />
      <span className="grid size-7 place-items-center text-crimson">
        <Music size={15} className={playing ? "animate-soft-pulse" : ""} />
      </span>
      <button
        type="button"
        onClick={toggle}
        aria-label={playing ? "Pause music" : "Play music"}
        disabled={!available}
        className="grid size-9 place-items-center rounded-full bg-primary text-primary-foreground transition-transform hover:scale-105 disabled:opacity-40"
      >
        {playing ? <Pause size={15} /> : <Play size={15} />}
      </button>
      <button
        type="button"
        onClick={toggleMute}
        aria-label={muted ? "Unmute" : "Mute"}
        disabled={!available}
        className="grid size-9 place-items-center rounded-full border border-border text-primary transition-colors hover:bg-accent/60 disabled:opacity-40"
      >
        {muted ? <VolumeX size={15} /> : <Volume2 size={15} />}
      </button>
    </div>
  );
}
