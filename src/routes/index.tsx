import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/site/Navbar";
import { Hero } from "@/components/site/Hero";
import { Stats } from "@/components/site/Stats";
import { About } from "@/components/site/About";
import { Events } from "@/components/site/Events";
import { Partners } from "@/components/site/Partners";
import { Gallery } from "@/components/site/Gallery";
import { Faq } from "@/components/site/Faq";
import { Contact } from "@/components/site/Contact";
import { Footer } from "@/components/site/Footer";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Confential Conferences — Global Conferences, Summits & Expos" },
      {
        name: "description",
        content:
          "Confential Conferences curates world-class international conferences, summits and exhibitions connecting innovators, scientists and leaders across every continent.",
      },
      { property: "og:title", content: "Confential Conferences — Global Conferences & Summits" },
      {
        property: "og:description",
        content:
          "World-class international conferences, summits and exhibitions across science, finance, climate and technology.",
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <main className="bg-background text-foreground antialiased">
      <Navbar />
      <Hero />
      <Stats />
      <About />
      <Partners />
      <Events />
      <Gallery />
      <Faq />
      <Contact />
      <Footer />
    </main>
  );
}
