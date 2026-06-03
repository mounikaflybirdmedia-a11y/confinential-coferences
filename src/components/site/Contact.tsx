import { Reveal } from "./Reveal";

export function Contact() {
  return (
    <section id="contact" className="py-28 relative overflow-hidden bg-secondary text-white">
      <div className="absolute inset-0 bg-[image:var(--gradient-hero)] opacity-90" />
      <div className="absolute -top-40 -right-40 h-96 w-96 rounded-full bg-primary-glow/30 blur-3xl animate-blob" />
      <div
        className="absolute -bottom-40 -left-40 h-96 w-96 rounded-full bg-accent/20 blur-3xl animate-blob"
        style={{ animationDelay: "-6s" }}
      />

      <div className="container mx-auto px-6 relative z-10 grid lg:grid-cols-2 gap-12 items-center">
        <Reveal>
          <span className="text-xs uppercase tracking-[0.2em] text-accent font-semibold">
            Let's collaborate
          </span>
          <h2 className="font-display text-4xl md:text-6xl font-bold tracking-tight mt-4 leading-[1.05]">
            Bring your next event to the world stage.
          </h2>
          <p className="text-white/75 mt-6 text-lg max-w-md">
            Speak with our team about sponsorship, exhibition or hosting a
            contract event with Confential Conferences.
          </p>
          <div className="mt-8 space-y-3 text-sm">
            <Info label="Email" value="hello@continentalevents.com" />
            <Info label="HQ" value="London · Singapore · Basel" />
            <Info label="Hours" value="Mon – Fri · 09:00 – 18:00 GMT" />
          </div>
        </Reveal>

        <Reveal delay={150}>
        <form
          onSubmit={(e) => e.preventDefault()}
          className="rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 p-8 shadow-[var(--shadow-elegant)] hover:shadow-[var(--shadow-glow)] transition-shadow duration-500"
        >
          <div className="grid grid-cols-2 gap-4">
            <Field label="First name" placeholder="Jane" />
            <Field label="Last name" placeholder="Doe" />
          </div>
          <Field label="Email" type="email" placeholder="jane@company.com" className="mt-4" />
          <Field label="Company" placeholder="Acme Inc." className="mt-4" />
          <div className="mt-4">
            <label className="block text-xs uppercase tracking-wider text-white/70 mb-2">
              How can we help?
            </label>
            <textarea
              rows={4}
              placeholder="Tell us about your event…"
              className="w-full rounded-xl bg-white/10 border border-white/20 px-4 py-3 text-white placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-primary-glow resize-none"
            />
          </div>
          <button className="mt-6 w-full rounded-full py-3.5 text-sm font-semibold bg-[image:var(--gradient-accent)] text-accent-foreground hover:scale-[1.02] hover:shadow-[var(--shadow-glow)] transition-all duration-300">
            Send message
          </button>
        </form>
        </Reveal>
      </div>
    </section>
  );
}

function Info({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center gap-4">
      <span className="text-xs uppercase tracking-wider text-white/50 w-16">{label}</span>
      <span className="text-white font-medium">{value}</span>
    </div>
  );
}

function Field({
  label,
  type = "text",
  placeholder,
  className = "",
}: {
  label: string;
  type?: string;
  placeholder?: string;
  className?: string;
}) {
  return (
    <div className={className}>
      <label className="block text-xs uppercase tracking-wider text-white/70 mb-2">
        {label}
      </label>
      <input
        type={type}
        placeholder={placeholder}
        className="w-full rounded-xl bg-white/10 border border-white/20 px-4 py-3 text-white placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-primary-glow"
      />
    </div>
  );
}