import { Reveal } from "./Reveal";
import { Link } from "@tanstack/react-router";
import { events } from "@/data/events";

export function Events() {

  return (
    <section id="events" className="py-28 bg-muted/40 relative">
      <div className="container mx-auto px-6">
        <div className="flex items-end justify-between flex-wrap gap-6 mb-14">
          <Reveal>
            <span className="text-xs uppercase tracking-[0.2em] text-primary font-semibold">
              Upcoming programmes
            </span>
            <h2 className="font-display text-4xl md:text-5xl font-bold tracking-tight mt-3 leading-[1.1]">
              Confential Conferences,{" "}
              <span className="bg-[image:var(--gradient-primary)] bg-clip-text text-transparent">
                worldwide.
              </span>
            </h2>
          </Reveal>
          <Reveal delay={120}>
            <p className="max-w-md text-muted-foreground">
              From Basel to Bangkok — eight flagship gatherings across science,
              finance and sustainability in 2026.
            </p>
          </Reveal>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {events.map((e, idx) => (
            <Reveal key={e.title} delay={idx * 80} as="article" className="group rounded-2xl bg-card border border-border overflow-hidden card-tilt hover:shadow-[var(--shadow-elegant)]">
              <div className="relative h-44 bg-secondary overflow-hidden">
                <img src={e.img} alt={e.title} loading="lazy" className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/30 opacity-90 transition-opacity duration-500" />
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.1),transparent_60%)]" />
                <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-white/15 backdrop-blur-md text-white text-xs font-medium border border-white/20">
                  {e.tag}
                </div>
                <div className="absolute bottom-4 left-4 text-white transition-transform duration-500 group-hover:-translate-y-1">
                  <div className="text-xs uppercase tracking-wider opacity-80">
                    {e.date}
                  </div>
                  <div className="text-sm font-semibold mt-0.5 flex items-center gap-1.5">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M12 22s-8-7.58-8-13a8 8 0 1 1 16 0c0 5.42-8 13-8 13z" />
                      <circle cx="12" cy="9" r="3" />
                    </svg>
                    {e.location}
                  </div>
                </div>
              </div>
              <div className="p-6">
                <h3 className="font-display text-xl font-semibold leading-snug text-foreground group-hover:text-primary transition-colors">
                  {e.title}
                </h3>
                <p className="text-sm text-muted-foreground mt-3 leading-relaxed">
                  {e.desc}
                </p>
                <div className="flex gap-3 mt-5">
                  <Link
                    to="/events/$eventId"
                    params={{ eventId: e.id }}
                    search={{ tab: 'register' }}
                    className="flex-1 rounded-full py-2.5 text-xs font-semibold bg-[image:var(--gradient-primary)] text-primary-foreground hover:scale-[1.03] hover:shadow-[var(--shadow-glow)] transition-all flex items-center justify-center cursor-pointer">
                    Register
                  </Link>
                  <Link
                    to="/events/$eventId"
                    params={{ eventId: e.id }}
                    className="flex-1 rounded-full py-2.5 text-xs font-semibold border border-border text-foreground hover:bg-muted transition-colors flex items-center justify-center cursor-pointer">
                    Details
                  </Link>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>


    </section>
  );
}