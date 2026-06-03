const partners = [
  "Reuters", "Bloomberg", "Nature", "MIT Tech Review", "WIRED",
  "Forbes", "The Economist", "FT", "TechCrunch", "Wired",
  "Scientific American", "Fast Company",
];

export function Partners() {
  const row = [...partners, ...partners];
  return (
    <section
      aria-label="Trusted by leading media and partners"
      className="py-16 bg-background border-y border-border/60 overflow-hidden"
    >
      <div className="container mx-auto px-6 mb-8 text-center">
        <span className="text-xs uppercase tracking-[0.2em] text-muted-foreground font-semibold">
          Trusted by global media &amp; partners
        </span>
      </div>
      <div className="relative">
        <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-background to-transparent z-10" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-background to-transparent z-10" />
        <div className="flex w-max animate-marquee gap-14 px-6">
          {row.map((name, i) => (
            <span
              key={i}
              className="font-display text-2xl md:text-3xl font-semibold tracking-tight text-muted-foreground/70 hover:text-primary transition-colors whitespace-nowrap"
            >
              {name}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}