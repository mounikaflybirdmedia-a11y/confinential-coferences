import { Reveal } from "./Reveal";
import keynoteImg from "@/assets/gallery-keynote.jpg";
import networkingImg from "@/assets/gallery-networking.jpg";
import exhibitionImg from "@/assets/gallery-exhibition.jpg";
import panelImg from "@/assets/gallery-panel.jpg";
import awardsImg from "@/assets/gallery-awards.jpg";
import roundtableImg from "@/assets/gallery-roundtable.jpg";

const tiles = [
  { h: "row-span-2", img: keynoteImg, label: "Keynote stage" },
  { h: "", img: networkingImg, label: "Networking" },
  { h: "", img: exhibitionImg, label: "Exhibition floor" },
  { h: "", img: panelImg, label: "Panel" },
  { h: "row-span-2", img: awardsImg, label: "Awards night" },
  { h: "", img: roundtableImg, label: "Roundtable" },
];

export function Gallery() {
  return (
    <section id="gallery" className="py-28 bg-background">
      <div className="container mx-auto px-6">
        <Reveal className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-xs uppercase tracking-[0.2em] text-primary font-semibold">
            Gallery
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-bold tracking-tight mt-3 leading-[1.1]">
            Moments from our stages.
          </h2>
          <p className="text-muted-foreground mt-4">
            Glimpses from past summits — keynotes, exhibitions and the
            conversations that ripple long after the lights go down.
          </p>
        </Reveal>
        <div className="grid grid-cols-2 md:grid-cols-4 grid-rows-2 gap-4 h-[520px]">
          {tiles.map((t, i) => (
            <Reveal
              key={i}
              delay={i * 70}
              className={`relative rounded-2xl overflow-hidden group cursor-pointer ${t.h}`}
            >
              <img
                src={t.img}
                alt={t.label}
                loading="lazy"
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-[image:var(--gradient-hero)] opacity-60 group-hover:opacity-30 transition-opacity duration-500" />
              <div className="absolute bottom-0 left-0 right-0 p-4 text-white translate-y-1 group-hover:translate-y-0 transition-transform duration-500">
                <div className="text-xs uppercase tracking-wider opacity-70">
                  Confential Conferences
                </div>
                <div className="font-display text-lg font-semibold">{t.label}</div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
