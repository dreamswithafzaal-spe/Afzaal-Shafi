import { Link } from "@tanstack/react-router";
import { NAV } from "@/content/site";
import { WingMark } from "./Logo";

export function Footer() {
  return (
    <footer className="border-t border-border bg-cosmic px-6 py-16 lg:px-10">
      <div className="mx-auto flex max-w-7xl flex-col items-center text-center">
        <WingMark className="w-56" />
        <p className="mt-6 font-display text-lg italic text-muted-foreground">
          Dream Beyond Boundaries. Create With Purpose. Inspire Generations.
        </p>
        <nav aria-label="Footer" className="mt-10 flex flex-wrap justify-center gap-x-7 gap-y-3">
          {NAV.map((n) => (
            <Link key={n.id} to="/" hash={n.id} className="text-[0.7rem] uppercase tracking-[0.22em] text-muted-foreground hover:text-ivory">
              {n.label}
            </Link>
          ))}
        </nav>
        <p className="mt-10 text-xs text-muted-foreground">© {new Date().getFullYear()} Afzal Shafi. All Rights Reserved.</p>
      </div>
    </footer>
  );
}
