import aboutImg from "@/assets/about-events.jpg";
import { Reveal } from "./Reveal";

export function About() {
  return (
    <section id="about" className="py-28 bg-background">
      <div className="container mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
        <Reveal className="relative w-full">
          <div className="absolute -inset-4 bg-[image:var(--gradient-primary)] opacity-20 blur-2xl rounded-3xl animate-blob" />
          <img
            src={aboutImg}
            alt="Global network of events"
            width={1280}
            height={960}
            loading="lazy"
            className="relative rounded-2xl shadow-[var(--shadow-elegant)] w-full h-[400px] md:h-[500px] object-cover transition-transform duration-700 hover:scale-[1.02]"
          />
          <div className="absolute -bottom-6 -right-6 rounded-2xl bg-[image:var(--gradient-primary)] text-primary-foreground p-6 shadow-[var(--shadow-glow)] hidden md:block animate-float-slow">
            <div className="font-display text-4xl font-bold">15+</div>
            <div className="text-xs uppercase tracking-wider opacity-90">Years of impact</div>
          </div>
        </Reveal>
        <Reveal delay={120}>
          <span className="text-xs uppercase tracking-[0.2em] text-primary font-semibold">
            About Confential Conferences
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-bold tracking-tight mt-4 leading-[1.1]">
            A new arena for{" "}
            <span className="bg-[image:var(--gradient-primary)] bg-clip-text text-transparent">
              global gatherings.
            </span>
          </h2>
          <p className="text-muted-foreground mt-6 text-base leading-relaxed">
            Confential Conferences is one of the most innovative organisers of
            international meetings, conferences, expos and exhibitions. Our
            global summits deliver outstanding content, world-class expertise
            and meaningful opportunities to network across industries.
          </p>
          <p className="text-muted-foreground mt-4 text-base leading-relaxed">
            Each programme is shaped by leaders in its field, with a sharp
            focus on the conversations that move business, science,
            technology and society forward.
          </p>
          <div className="grid grid-cols-2 gap-4 mt-8">
            {[
              "Curated keynote programmes",
              "End-to-end production",
              "Global exhibitor network",
              "Press & media partners",
            ].map((f) => (
              <div key={f} className="flex items-start gap-3 group">
                <span className="mt-1 h-5 w-5 shrink-0 rounded-full bg-[image:var(--gradient-primary)] grid place-items-center">
                  <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="4">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                </span>
                <span className="text-sm text-foreground group-hover:text-primary transition-colors">{f}</span>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}