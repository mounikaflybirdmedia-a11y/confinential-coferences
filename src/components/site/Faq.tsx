import { useState } from "react";
import { Reveal } from "./Reveal";

const faqs = [
  {
    q: "What do you offer?",
    a: "We handle every aspect of event production — planning, exhibition, sponsorship, media, vendors and staffing. Our ongoing tech and scientific event series is consistent, highly accessible and packed with value.",
  },
  {
    q: "What kind of events do you organise?",
    a: "We specialise in scientific, academic, business and exhibition events. Our team focuses on breaking boundaries for attendees — academic networking, business opportunities and everything in between.",
  },
  {
    q: "Where are you located?",
    a: "Confential Conferences is registered internationally, with dedicated teams working from virtual locations across Europe, Asia and the Americas.",
  },
  {
    q: "Do you take contract events?",
    a: "Absolutely. We are open to organising events for your company or brand — email hello@continentalevents.com to discuss in depth.",
  },
  {
    q: "Do your events have exhibition opportunities?",
    a: "Yes — we offer a wide variety of opportunities to meet existing and potential customers through exhibitions and curated showcases.",
  },
  {
    q: "I have a question that hasn't been answered. Where can I ask?",
    a: "For any further queries, please email hello@continentalevents.com — we'd be glad to assist any time.",
  },
];

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" className="py-28 bg-muted/40">
      <div className="container mx-auto px-6 grid lg:grid-cols-12 gap-12">
        <Reveal className="lg:col-span-4">
          <span className="text-xs uppercase tracking-[0.2em] text-primary font-semibold">
            FAQs
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-bold tracking-tight mt-3 leading-[1.1]">
            Everything you might ask.
          </h2>
          <p className="text-muted-foreground mt-5">
            Quick answers about how we work, where we run events and how to
            partner with us.
          </p>
        </Reveal>
        <div className="lg:col-span-8 space-y-3">
          {faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <Reveal
                key={i}
                delay={i * 60}
                className="rounded-xl bg-card border border-border overflow-hidden hover:border-primary/40 transition-colors"
              >
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left"
                >
                  <span className="font-semibold text-foreground">{f.q}</span>
                  <span
                    className={`h-8 w-8 rounded-full bg-[image:var(--gradient-primary)] text-primary-foreground grid place-items-center transition-transform duration-500 ${
                      isOpen ? "rotate-45" : ""
                    }`}
                  >
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                      <path d="M12 5v14M5 12h14" />
                    </svg>
                  </span>
                </button>
                <div
                  className={`grid transition-all duration-500 ease-out ${
                    isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="px-6 pb-6 text-muted-foreground leading-relaxed">
                      {f.a}
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}