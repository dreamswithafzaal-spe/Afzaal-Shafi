import { Link } from "@tanstack/react-router";
import { useState } from "react";
import hero from "@/assets/hero-flying.jpg";
import { FeatherField } from "./Parallax";
import { StarField } from "./StarField";
import { cn } from "@/lib/utils";

export function Hero({ skipped, onSkip }: { skipped: boolean; onSkip: () => void }) {
  return (
    <section id="home" aria-label="Introduction" className={cn("intro relative flex min-h-svh items-end overflow-hidden bg-cosmic", skipped && "skip")}>
      <div className="i-scene absolute inset-0">
        <div data-parallax="-0.25" className="absolute -inset-y-16 inset-x-0">
          <div className="fly absolute inset-0">
            <img
              src={hero}
              alt="An anonymous figure seen from behind, flying high above the clouds on large white feathered wings toward a golden horizon"
              width={1920}
              height={1088}
              fetchPriority="high"
              className="wingbeat h-full w-full scale-105 object-cover object-[50%_45%]"
            />
          </div>
        </div>
        <div className="glow-pulse pointer-events-none absolute inset-x-0 bottom-[18%] mx-auto h-64 w-[70%] rounded-full bg-gold/20 blur-3xl" />
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
          {[22, 38, 55, 68, 80].map((top, i) => (
            <span key={top} className="wind-streak" style={{ top: `${top}%`, animationDelay: `${i * 1.3}s`, animationDuration: `${4 + (i % 3)}s` }} />
          ))}
        </div>
        <div className="absolute inset-0 bg-linear-to-b from-cosmic/70 via-transparent to-cosmic" />
        <div className="fog absolute inset-x-0 bottom-0 h-1/3 bg-linear-to-t from-cosmic via-cosmic/40 to-transparent" />
      </div>
      <StarField className="i-stars pointer-events-none absolute inset-0" />
      <FeatherField className="pointer-events-none absolute inset-0 overflow-hidden" />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 pb-24 text-center md:pb-28 lg:px-10">
        <div className="i-title">
          <h1 className="drop-shadow-[0_4px_30px_rgba(0,0,0,0.6)] font-display text-5xl font-light tracking-[0.18em] text-ivory sm:text-7xl md:text-8xl">AFZAL SHAFI</h1>
          <p className="text-shimmer mt-3 text-xs tracking-[0.6em] sm:text-sm">THE DREAM MAKER</p>
        </div>
        <p className="i-tag mx-auto mt-8 max-w-2xl font-display text-2xl font-light italic leading-snug text-ivory/90 md:text-3xl">
          Dream Beyond Boundaries. Create With Purpose. Inspire Generations.
        </p>
        <div className="i-rest">
          <p className="mx-auto mt-6 max-w-xl text-sm leading-relaxed text-ivory/65 md:text-base">
            Every great journey begins with a dream. I believe in giving those dreams direction, purpose and the wings to rise beyond boundaries.
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link to="/" hash="universe" className="w-full bg-gold px-8 py-4 text-[0.7rem] font-semibold tracking-[0.28em] text-primary-foreground transition-colors hover:bg-ivory sm:w-auto">
              EXPLORE MY UNIVERSE
            </Link>
            <Link to="/" hash="journey" className="w-full border border-ivory/30 px-8 py-4 text-[0.7rem] tracking-[0.28em] text-ivory transition-colors hover:border-gold hover:text-gold sm:w-auto">
              DISCOVER MY JOURNEY
            </Link>
          </div>
        </div>
      </div>

      <div className="i-rest absolute bottom-6 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-3 md:flex" aria-hidden="true">
        <span className="text-[0.6rem] tracking-[0.4em] text-ivory/50">SCROLL TO EXPLORE</span>
        <span className="scroll-cue h-10 w-px bg-gold/70" />
      </div>

      {!skipped && (
        <button type="button" onClick={onSkip} className="absolute right-6 top-24 z-20 text-[0.62rem] tracking-[0.3em] text-ivory/50 transition-colors hover:text-gold motion-reduce:hidden">
          SKIP INTRO
        </button>
      )}
    </section>
  );
}

export function useIntro() {
  const [skipped, setSkipped] = useState(false);
  return { skipped, skip: () => setSkipped(true) };
}
