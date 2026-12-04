import { useEffect, useRef, type ElementType, type ReactNode } from "react";
import { cn } from "@/lib/utils";

export function Reveal({
  as: Tag = "div",
  className,
  delay = 0,
  variant = "up",
  children,
}: {
  variant?: "up" | "img" | "left" | "scale";
  as?: ElementType;
  className?: string;
  delay?: number;
  children: ReactNode;
}) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          el.classList.add("is-visible");
          io.disconnect();
        }
      },
      { threshold: 0.15 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <Tag ref={ref} className={cn({ up: "reveal", img: "reveal-img", left: "reveal-left", scale: "reveal-scale" }[variant], className)} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </Tag>
  );
}
