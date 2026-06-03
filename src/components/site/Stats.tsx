import { useEffect, useState, useRef } from "react";
import { Reveal } from "./Reveal";

const stats = [
  { num: 50, suffix: "+", label: "Topics" },
  { num: 2500, suffix: "+", label: "Speakers" },
  { num: 300, suffix: "+", label: "Collaborators" },
  { num: 85, suffix: "+", label: "Countries" },
];

function CounterText({ num, suffix }: { num: number; suffix: string }) {
  const [count, setCount] = useState(0);
  const elementRef = useRef<HTMLDivElement>(null);
  const [hasStarted, setHasStarted] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasStarted) {
          setHasStarted(true);
        }
      },
      { threshold: 0.1 }
    );

    if (elementRef.current) {
      observer.observe(elementRef.current);
    }

    return () => observer.disconnect();
  }, [hasStarted]);

  useEffect(() => {
    if (!hasStarted) return;

    let startTime: number | null = null;
    const duration = 2000; // 2 seconds

    const animate = (currentTime: number) => {
      if (!startTime) startTime = currentTime;
      const progress = Math.min((currentTime - startTime) / duration, 1);
      
      // easeOutExpo function for smooth deceleration
      const easeOut = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
      
      setCount(Math.floor(easeOut * num));

      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };

    requestAnimationFrame(animate);
  }, [num, hasStarted]);

  return (
    <div ref={elementRef} className="font-display text-4xl md:text-5xl font-bold bg-[image:var(--gradient-primary)] bg-clip-text text-transparent transition-transform duration-500 group-hover:scale-110">
      {count.toLocaleString('en-US')}{suffix}
    </div>
  );
}

export function Stats() {
  return (
    <section className="relative -mt-12 z-20">
      <div className="container mx-auto px-6">
        <Reveal className="rounded-2xl bg-card border border-border shadow-[var(--shadow-elegant)] grid grid-cols-2 md:grid-cols-4 overflow-hidden">
          {stats.map((s, i) => (
            <div
              key={s.label}
              className={`px-6 py-8 text-center group transition-colors hover:bg-muted/40 ${
                i !== 0 ? "md:border-l border-border" : ""
              } ${i % 2 !== 0 ? "border-l border-border md:border-l" : ""}`}
            >
              <CounterText num={s.num} suffix={s.suffix} />
              <div className="text-xs uppercase tracking-[0.18em] text-muted-foreground mt-2">
                {s.label}
              </div>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}