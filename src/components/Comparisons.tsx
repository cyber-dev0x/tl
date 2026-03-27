"use client";

import { useRef, useEffect, useState } from "react";
import { statements, topics, verdictConfig } from "@/data/statements";
import { Topic } from "@/types";

export default function Comparisons() {
  const [activeTopic, setActiveTopic] = useState<Topic>("all");
  const [expanded, setExpanded] = useState<string | null>(null);
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setVisible(true); },
      { threshold: 0.1 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  const filtered =
    activeTopic === "all"
      ? statements
      : statements.filter((s) => s.topic === activeTopic);

  return (
    <section id="compare" ref={ref} className="py-20 px-4 sm:px-6 bg-[#060609] relative">
      {/* Background grid */}
      <div className="absolute inset-0 pixel-grid opacity-50 pointer-events-none" />

      <div className="max-w-6xl mx-auto relative">
        {/* Header */}
        <div className={`mb-12 transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}>
          <div className="flex items-center gap-4 mb-4">
            <div className="h-px flex-1 bg-[#2a2a3f]" />
            <span className="font-pixel text-[8px] text-[#6060a0] tracking-widest">STATEMENT VS. REALITY</span>
            <div className="h-px flex-1 bg-[#2a2a3f]" />
          </div>
          <h2 className="font-pixel text-2xl sm:text-3xl text-[#e0e0ff]">
            THE <span className="text-[#ff2020] crt-red">GAP</span>
          </h2>
          <p className="text-[#6060a0] mt-2 text-sm">Every claim, checked against documented outcomes.</p>
        </div>

        {/* Topic filter */}
        <div className={`flex flex-wrap gap-2 mb-10 transition-all duration-700 delay-100 ${visible ? "opacity-100" : "opacity-0"}`}>
          {topics.map((t) => (
            <button
              key={t.id}
              onClick={() => {
                setActiveTopic(t.id as Topic);
                setExpanded(null);
              }}
              className={`font-pixel text-[8px] px-3 py-2 border-2 transition-all duration-200 ${
                activeTopic === t.id
                  ? "border-[#ff2020] text-[#ff2020] bg-[#ff2020]/10"
                  : "border-[#2a2a3f] text-[#6060a0] hover:border-[#6060a0] hover:text-[#e0e0ff]"
              }`}
            >
              {t.label}
            </button>
          ))}
          <span className="font-pixel text-[8px] text-[#6060a0] self-center ml-2">
            {filtered.length} RESULT{filtered.length !== 1 ? "S" : ""}
          </span>
        </div>

        {/* Comparison cards */}
        <div className="grid gap-6">
          {filtered.map((s, i) => {
            const v = verdictConfig[s.verdict];
            const isOpen = expanded === s.id;

            return (
              <div
                key={s.id}
                className={`transition-all duration-500 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
                style={{ transitionDelay: `${i * 80}ms` }}
              >
                <button
                  onClick={() => setExpanded(isOpen ? null : s.id)}
                  className="w-full text-left"
                >
                  <div className={`border-2 transition-all duration-300 ${isOpen ? "border-[#ff2020]" : "border-[#2a2a3f] hover:border-[#3a3a5f]"} bg-[#0a0a0f]`}>
                    {/* Card header */}
                    <div className="p-4 sm:p-6 flex items-start gap-4">
                      {/* Icon + verdict */}
                      <div className="flex flex-col items-center gap-2 flex-shrink-0">
                        <span className="text-3xl">{s.icon}</span>
                        <span className={`font-pixel text-[6px] px-2 py-1 border ${v.bg} ${v.color}`}>
                          {v.label}
                        </span>
                      </div>

                      {/* Content */}
                      <div className="flex-1 min-w-0">
                        <div className="flex flex-wrap gap-2 mb-3">
                          <span className="font-pixel text-[8px] text-[#6060a0]">{s.date}</span>
                          <span className="font-pixel text-[7px] px-2 py-1 border border-[#2a2a3f] text-[#6060a0] capitalize">
                            {s.topic.replace("-", " ")}
                          </span>
                        </div>

                        {/* Red: statement */}
                        <div className="relative pl-4 mb-2">
                          <div className="absolute left-0 top-0 bottom-0 w-0.5 bg-[#ff2020]" />
                          <p className="font-pixel text-[8px] text-[#6060a0] mb-1 tracking-widest">CLAIMED:</p>
                          <p className="text-[#e0e0ff] text-sm sm:text-base leading-relaxed">
                            &ldquo;{s.statement}&rdquo;
                          </p>
                          <p className="font-pixel text-[7px] text-[#6060a0] mt-1">{s.source}</p>
                        </div>
                      </div>

                      {/* Expand arrow */}
                      <div className={`flex-shrink-0 font-pixel text-[#6060a0] text-xs transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`}>
                        ▼
                      </div>
                    </div>

                    {/* Reality panel (expanded) */}
                    {isOpen && (
                      <div className="border-t-2 border-[#2a2a3f] bg-[#060609] p-4 sm:p-6">
                        <div className="relative pl-4">
                          <div className="absolute left-0 top-0 bottom-0 w-0.5 bg-[#1a6fff]" />
                          <p className="font-pixel text-[8px] text-[#1a6fff] mb-2 tracking-widest">REALITY:</p>
                          <p className="text-[#e0e0ff] text-sm sm:text-base leading-relaxed">
                            {s.reality}
                          </p>
                        </div>

                        {/* Verdict bar */}
                        <div className="mt-6 flex items-center gap-4">
                          <div className="flex-1 h-px bg-[#2a2a3f]" />
                          <div className={`font-pixel text-[9px] px-4 py-2 border ${v.bg} ${v.color}`}>
                            VERDICT: {v.label}
                          </div>
                          <div className="flex-1 h-px bg-[#2a2a3f]" />
                        </div>

                        {/* Pixel meter */}
                        <TruthMeter verdict={s.verdict} />
                      </div>
                    )}
                  </div>
                </button>
              </div>
            );
          })}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-20">
            <p className="font-pixel text-[10px] text-[#2a2a3f]">NO DATA FOR THIS FILTER</p>
          </div>
        )}
      </div>
    </section>
  );
}

function TruthMeter({ verdict }: { verdict: string }) {
  const levels: Record<string, { fill: number; color: string; label: string }> = {
    false: { fill: 5, color: "#ff2020", label: "TRUTH LEVEL: 5%" },
    misleading: { fill: 30, color: "#f97316", label: "TRUTH LEVEL: 30%" },
    "partially-true": { fill: 55, color: "#eab308", label: "TRUTH LEVEL: 55%" },
    "broken-promise": { fill: 15, color: "#a855f7", label: "TRUTH LEVEL: 15%" },
  };
  const m = levels[verdict] ?? levels["false"];
  const blocks = 20;
  const filled = Math.round((m.fill / 100) * blocks);

  return (
    <div className="mt-4">
      <div className="flex items-center justify-between mb-2">
        <span className="font-pixel text-[7px] text-[#6060a0]">{m.label}</span>
        <span className="font-pixel text-[7px]" style={{ color: m.color }}>
          {m.fill}%
        </span>
      </div>
      <div className="flex gap-px h-3">
        {Array.from({ length: blocks }).map((_, i) => (
          <div
            key={i}
            className="flex-1"
            style={{
              background: i < filled ? m.color : "#2a2a3f",
            }}
          />
        ))}
      </div>
    </div>
  );
}
