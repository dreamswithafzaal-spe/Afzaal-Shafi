// Deterministic star positions (no Math.random at module scope or render: keeps SSR and hydration identical).
const STARS = Array.from({ length: 70 }, (_, i) => {
  const x = (i * 37.7) % 100;
  const y = (i * 61.3 + (i % 7) * 9) % 72;
  const s = (i % 5 === 0 ? 2 : 1) as number;
  return { x, y, s, d: (i % 9) * 0.45 };
});

export function StarField({ className }: { className?: string }) {
  return (
    <div aria-hidden="true" className={className}>
      {STARS.map((st, i) => (
        <span
          key={i}
          className="twinkle absolute rounded-full bg-ivory"
          style={{ left: `${st.x}%`, top: `${st.y}%`, width: st.s, height: st.s, animationDelay: `${st.d}s` }}
        />
      ))}
    </div>
  );
}
