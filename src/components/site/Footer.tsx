export function Footer() {
  return (
    <footer className="bg-secondary text-white/70 border-t border-white/10">
      <div className="container mx-auto px-6 py-10 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <span className="h-7 w-7 rounded-md bg-[image:var(--gradient-primary)] grid place-items-center text-primary-foreground font-bold text-sm">
            C
          </span>
          <span className="text-white font-semibold">Confential Conferences</span>
        </div>
        <p className="text-xs">
          © {new Date().getFullYear()} Confential Conferences. All rights reserved.
        </p>
        <div className="flex gap-5 text-xs uppercase tracking-wider">
          <a href="#" className="hover:text-white">Privacy</a>
          <a href="#" className="hover:text-white">Terms</a>
          <a href="#contact" className="hover:text-white">Contact</a>
        </div>
      </div>
    </footer>
  );
}