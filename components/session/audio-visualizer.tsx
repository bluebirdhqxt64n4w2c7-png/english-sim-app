'use client';

import { useEffect, useState } from 'react';

export default function AudioVisualizer({ active }: { active: boolean }) {
  const [tick, setTick] = useState(0);

  useEffect(() => {
    if (!active) return;
    const t = setInterval(() => setTick((n) => n + 1), 900);
    return () => clearInterval(t);
  }, [active]);

  const bars = Array.from({ length: 28 }, (_, i) => {
    const seed = Math.sin(i * 1.7 + tick) * 0.5 + 0.5;
    return 0.25 + seed * 0.75;
  });

  return (
    <div className="relative flex flex-col items-center">
      {active && (
        <>
          <span className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-40 h-40 rounded-full border-2 border-blue-400/50 animate-pulse-ring" />
          <span
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-40 h-40 rounded-full border-2 border-blue-400/30 animate-pulse-ring"
            style={{ animationDelay: '0.9s' }}
          />
        </>
      )}

      <div
        className={`w-40 h-40 rounded-full flex items-center justify-center transition-all duration-500 ${
          active
            ? 'bg-gradient-to-br from-blue-500 to-blue-700 shadow-[0_0_60px_-10px_rgba(59,130,246,0.7)]'
            : 'bg-slate-700 shadow-inner'
        }`}
      >
        <span className="text-5xl font-extrabold text-white select-none">M</span>
      </div>

      <div className="mt-10 flex items-end gap-1 h-12">
        {bars.map((h, i) => (
          <span
            key={i}
            className={`w-1.5 rounded-full transition-all duration-300 ${
              active ? 'bg-blue-400' : 'bg-slate-600'
            }`}
            style={{
              height: active ? `${h * 100}%` : '18%',
              animation: active ? `wave-pulse ${0.8 + (i % 5) * 0.15}s ease-in-out ${i * 0.04}s infinite` : undefined,
            }}
          />
        ))}
      </div>
    </div>
  );
}
