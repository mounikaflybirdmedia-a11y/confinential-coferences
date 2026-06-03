import { useEffect, useState } from "react";
import heroImg from "@/assets/hero-conference.jpg";

function useCountdown(target: Date) {
  // Avoid SSR/CSR mismatch: start as null, populate after mount.
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => {
    setNow(new Date());
    const i = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(i);
  }, []);
  if (!now) return { days: 0, hours: 0, minutes: 0, seconds: 0, ready: false };
  const diff = Math.max(0, target.getTime() - now.getTime());
  return {
    days: Math.floor(diff / 86400000),
    hours: Math.floor((diff / 3600000) % 24),
    minutes: Math.floor((diff / 60000) % 60),
    seconds: Math.floor((diff / 1000) % 60),
    ready: true,
  };
}

export function Hero() {
  const target = new Date("2026-06-22T09:00:00Z");
  const { days, hours, minutes, seconds, ready } = useCountdown(target);

  const cells = [
    { label: "Days", value: days },
    { label: "Hours", value: hours },
    { label: "Minutes", value: minutes },
    { label: "Seconds", value: seconds },
  ];

  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden">
      <img
        src={heroImg}
        alt="International conference stage with speaker"
        width={1920}
        height={1080}
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-[image:var(--gradient-hero)] opacity-40" />
      <div className="absolute inset-0 bg-gradient-to-t from-secondary/80 via-secondary/20 to-transparent" />

      {/* Ambient floating glows */}
      <div className="pointer-events-none absolute -top-32 -left-32 h-[420px] w-[420px] rounded-full bg-primary-glow/30 blur-3xl animate-blob" />
      <div
        className="pointer-events-none absolute top-1/3 -right-40 h-[480px] w-[480px] rounded-full bg-accent/20 blur-3xl animate-blob"
        style={{ animationDelay: "-4s" }}
      />

      <div className="container mx-auto px-6 relative z-10 pt-32 pb-20">
        <div className="grid lg:grid-cols-12 gap-12 items-end">
          <div className="lg:col-span-7 text-white animate-[reveal-up_1s_cubic-bezier(0.22,1,0.36,1)_both]">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-xs uppercase tracking-[0.2em] mb-6">
              <span className="h-1.5 w-1.5 rounded-full bg-accent animate-pulse" />
              Global events &amp; conferences
            </span>
            <h1 className="font-display text-5xl md:text-7xl lg:text-8xl font-bold leading-[1.02] tracking-tight">
              Where ideas
              <br />
              <span className="bg-[image:var(--gradient-accent)] bg-clip-text text-transparent animate-gradient-shift">
                cross continents.
              </span>
            </h1>
            <p className="mt-8 text-lg md:text-xl text-white/80 max-w-xl leading-relaxed">
              Confential Conferences curates world-class summits, expos and
              conferences — connecting innovators, scientists and leaders
              across every continent.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <a
                href="#events"
                className="rounded-full px-7 py-3.5 text-sm font-semibold bg-[image:var(--gradient-primary)] text-primary-foreground shadow-[var(--shadow-glow)] hover:scale-105 transition-transform"
              >
                Explore upcoming events
              </a>
              <a
                href="#about"
                className="rounded-full px-7 py-3.5 text-sm font-semibold border border-white/30 text-white hover:bg-white/10 transition-colors"
              >
                About us →
              </a>
            </div>
          </div>

          <div
            className="lg:col-span-5 animate-[reveal-up_1s_cubic-bezier(0.22,1,0.36,1)_both]"
            style={{ animationDelay: "200ms" }}
          >
            <div className="rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 p-6 shadow-[var(--shadow-elegant)] hover:shadow-[var(--shadow-glow)] transition-shadow">
              <p className="text-xs uppercase tracking-[0.2em] text-accent">
                Next flagship event
              </p>
              <h3 className="font-display text-2xl text-white mt-2 leading-tight">
                4th World Recycling Convention
              </h3>
              <p className="text-white/70 text-sm mt-1">
                22–23 June 2026 · Basel, Switzerland
              </p>
              <div className="grid grid-cols-4 gap-2 mt-5">
                {cells.map((c) => (
                  <div
                    key={c.label}
                    className="rounded-xl bg-secondary/60 border border-white/10 p-3 text-center transition-transform hover:-translate-y-0.5"
                  >
                    <div className="font-display text-2xl md:text-3xl text-white font-bold tabular-nums">
                      {ready ? String(c.value).padStart(2, "0") : "––"}
                    </div>
                    <div className="text-[10px] uppercase tracking-wider text-white/60 mt-1">
                      {c.label}
                    </div>
                  </div>
                ))}
              </div>
              <div className="grid grid-cols-3 gap-3 mt-5 text-center">
                <Meta label="Location" value="Basel, CH" />
                <Meta label="Tickets" value="100 left" />
                <Meta label="Speakers" value="200+" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Meta({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg bg-white/5 border border-white/10 py-2.5">
      <div className="text-[10px] uppercase tracking-wider text-white/50">{label}</div>
      <div className="text-sm font-semibold text-white mt-0.5">{value}</div>
    </div>
  );
}