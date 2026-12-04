import { useEffect } from "react";

/** Moves every [data-parallax="0.2"] element by speed × its distance from viewport centre. */
export function useParallax() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const vh = window.innerHeight;
      document.querySelectorAll<HTMLElement>("[data-parallax]").forEach((el) => {
        const speed = Number(el.dataset["parallax"] ?? 0.15);
        const r = el.parentElement?.getBoundingClientRect();
        if (!r || r.bottom < -200 || r.top > vh + 200) return;
        const offset = (r.top + r.height / 2 - vh / 2) * speed;
        el.style.setProperty("--py", `${offset.toFixed(1)}px`);
      });
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);
}

const FEATHERS = Array.from({ length: 9 }, (_, i) => ({
  left: (i * 23 + 7) % 100,
  size: 10 + (i % 4) * 5,
  dur: 14 + (i % 5) * 3,
  delay: i * 1.7,
}));

export function FeatherField({ className }: { className?: string }) {
  return (
    <div aria-hidden="true" className={className}>
      {FEATHERS.map((f, i) => (
        <svg
          key={i}
          viewBox="0 0 20 40"
          className="feather-p"
          style={{ left: `${f.left}%`, width: f.size, animationDuration: `${f.dur}s`, animationDelay: `${f.delay}s` }}
        >
          <path d="M10 0C16 8 18 20 10 40 2 20 4 8 10 0z" fill="var(--ivory)" opacity=".75" />
          <path d="M10 4V40" stroke="var(--gold)" strokeWidth=".6" />
        </svg>
      ))}
    </div>
  );
}
