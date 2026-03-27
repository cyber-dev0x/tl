"use client";

import { useRef, useEffect, useState } from "react";
import { statements, verdictConfig } from "@/data/statements";

export default function Stats() {
  const [visible, setVisible] = useState(false);
  const [counts, setCounts] = useState({ false: 0, misleading: 0, "partially-true": 0, "broken-promise": 0 });
  const ref = useRef<HTMLDivElement>(null);

  const totals = statements.reduce<Record<string, number>>((acc, s) => {
    acc[s.verdict] = (acc[s.verdict] || 0) + 1;
    return acc;
  }, {});

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setVisible(true); },
      { threshold: 0.2 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    if (!visible) return;
    const keys = Object.keys(totals) as Array<keyof typeof counts>;
    let frame = 0;
    const total = 40;
    const interval = setInterval(() => {
      frame++;
      const progress = frame / total;
      setCounts({
        false: Math.round((totals.false || 0) * progress),
        misleading: Math.round((totals.misleading || 0) * progress),
        "partially-true": Math.round((totals["partially-true"] || 0) * progress),
        "broken-promise": Math.round((totals["broken-promise"] || 0) * progress),
      });
      if (frame >= total) clearInterval(interval);
    }, 30);
    return () => clearInterval(interval);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [visible]);

  const statItems = [
    { key: "false" as const, label: "FALSE CLAIMS" },
    { key: "misleading" as const, label: "MISLEADING" },
    { key: "partially-true" as const, label: "PARTIAL TRUTH" },
    { key: "broken-promise" as const, label: "BROKEN PROMISES" },
  ];

  return (
    <section ref={ref} className="py-16 px-4 sm:px-6 border-y-2 border-[#2a2a3f] bg-[#0a0a0f]">
      <div className="max-w-6xl mx-auto">
        <div className={`grid grid-cols-2 md:grid-cols-4 gap-px transition-all duration-700 ${visible ? "opacity-100" : "opacity-0"}`}>
          {statItems.map((item, i) => {
            const v = verdictConfig[item.key];
            const total = totals[item.key] || 0;
            const count = counts[item.key];
            const pct = Math.round((total / statements.length) * 100);

            return (
              <div
                key={item.key}
                className="bg-[#060609] p-6 flex flex-col items-center text-center gap-3 relative group hover:bg-[#0a0a14] transition-colors"
                style={{ transitionDelay: `${i * 100}ms` }}
              >
                {/* Top accent line */}
                <div className={`absolute top-0 left-0 right-0 h-0.5 transition-all duration-500 ${visible ? "scale-x-100" : "scale-x-0"}`}
                  style={{ background: v.color.replace("text-", ""), transitionDelay: `${i * 150}ms` }}
                />

                <span className="font-pixel text-3xl sm:text-4xl" style={{ color: v.color.includes("red") ? "#ef4444" : v.color.includes("orange") ? "#f97316" : v.color.includes("yellow") ? "#eab308" : "#a855f7" }}>
                  {count}
                </span>
                <span className="font-pixel text-[7px] text-[#6060a0] tracking-widest">{item.label}</span>
                <span className={`font-pixel text-[8px] ${v.color}`}>{pct}%</span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
