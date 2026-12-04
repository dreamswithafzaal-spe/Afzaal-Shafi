import { Link, useLocation } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { NAV } from "@/content/site";
import { Wordmark } from "./Logo";
import { cn } from "@/lib/utils";

export function Header({ introClass }: { introClass?: string }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");
  const { pathname } = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (pathname !== "/") return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    NAV.forEach((n) => {
      const el = document.getElementById(n.id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-colors duration-500",
        scrolled || pathname !== "/" ? "border-b border-border bg-cosmic/75 backdrop-blur-md" : "bg-transparent",
        introClass,
      )}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 lg:px-10">
        <Link to="/" hash="home" aria-label="Afzal Shafi, The Dream Maker — home">
          <Wordmark />
        </Link>
        <nav aria-label="Main" className="hidden items-center gap-8 lg:flex">
          {NAV.slice(1).map((n) => (
            <Link
              key={n.id}
              to="/"
              hash={n.id}
              className={cn(
                "relative py-2 text-[0.72rem] uppercase tracking-[0.22em] text-ivory/70 transition-colors hover:text-ivory",
                pathname === "/" && active === n.id && "text-ivory",
              )}
            >
              {n.label}
              <span
                className={cn(
                  "absolute inset-x-0 -bottom-0.5 mx-auto h-px w-0 bg-gold transition-all duration-500",
                  pathname === "/" && active === n.id && "w-full",
                )}
              />
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-4">
          <Link
            to="/"
            hash="connect"
            className="hidden border border-gold/60 px-5 py-2.5 text-[0.68rem] tracking-[0.28em] text-gold transition-colors hover:bg-gold hover:text-primary-foreground sm:inline-block"
          >
            LET'S CONNECT
          </Link>
          <button
            type="button"
            className="p-2 text-ivory lg:hidden"
            onClick={() => setOpen(true)}
            aria-label="Open menu"
            aria-expanded={open}
          >
            <Menu className="h-6 w-6" />
          </button>
        </div>
      </div>

      {open && (
        <div role="dialog" aria-modal="true" aria-label="Menu" className="fixed inset-0 z-50 flex flex-col bg-cosmic px-8 py-6">
          <div className="flex items-center justify-between">
            <Wordmark />
            <button type="button" onClick={() => setOpen(false)} aria-label="Close menu" className="p-2 text-ivory" autoFocus>
              <X className="h-6 w-6" />
            </button>
          </div>
          <nav aria-label="Mobile" className="mt-14 flex flex-col gap-5">
            {NAV.map((n, i) => (
              <Link
                key={n.id}
                to="/"
                hash={n.id}
                onClick={() => setOpen(false)}
                className="flex items-baseline gap-5 font-display text-4xl font-light text-ivory"
              >
                <span className="text-xs tracking-widest text-gold">0{i + 1}</span>
                {n.label}
              </Link>
            ))}
          </nav>
          <p className="mt-auto font-display text-lg italic text-muted-foreground">Dream Beyond Boundaries.</p>
        </div>
      )}
    </header>
  );
}
