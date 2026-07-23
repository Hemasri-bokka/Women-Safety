import { useMemo } from "react";

export function Starfield() {
  const stars = useMemo(
    () =>
      Array.from({ length: 120 }, () => ({
        x: Math.random() * 100,
        y: Math.random() * 100,
        s: Math.random() * 2 + 0.3,
        d: Math.random() * 4 + 1,
        o: Math.random() * 0.6 + 0.2,
      })),
    [],
  );
  return (
    <div className="dark-scene pointer-events-none fixed inset-0 z-0 overflow-hidden transition-opacity duration-300">
      {stars.map((s, i) => (
        <span
          key={i}
          className="absolute rounded-full bg-white animate-twinkle"
          style={{
            left: `${s.x}%`,
            top: `${s.y}%`,
            width: `${s.s}px`,
            height: `${s.s}px`,
            opacity: s.o,
            animationDuration: `${s.d}s`,
            boxShadow: "0 0 6px rgba(255,255,255,0.6)",
          }}
        />
      ))}
      {/* Nebula blobs */}
      <div className="absolute -top-32 -left-32 w-[500px] h-[500px] rounded-full opacity-40 blur-3xl" style={{ background: "radial-gradient(circle, rgba(108,99,255,0.5), transparent 70%)" }} />
      <div className="absolute top-1/3 -right-40 w-[600px] h-[600px] rounded-full opacity-30 blur-3xl" style={{ background: "radial-gradient(circle, rgba(0,229,255,0.5), transparent 70%)" }} />
      <div className="absolute -bottom-40 left-1/4 w-[550px] h-[550px] rounded-full opacity-25 blur-3xl" style={{ background: "radial-gradient(circle, rgba(0,255,178,0.4), transparent 70%)" }} />
    </div>
  );
}
