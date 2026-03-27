"use client";

import { useRef, useEffect, useState } from "react";
import { statements } from "@/data/statements";
import { verdictConfig } from "@/data/statements";

const years = [2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023];

export default function Timeline() {
  const [activeYear, setActiveYear] = useState<number | null>(null);
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setVisible(true); },
      { threshold: 0.15 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  const byYear = years.reduce<Record<number, typeof statements>>((acc, y) => {
    acc[y] = statements.filter((s) => s.year === y);
    return acc;
  }, {});

  return (
    <section id="timeline" ref={ref} className="py-20 px-4 sm:px-6 relative overflow-hidden">
      {/* Section header */}
      <div className="max-w-6xl mx-auto">
        <SectionHeader
          label="TIMELINE"
          title="THE RECORD"
          sub="Browse by year"
          visible={visible}
        />

        {/* Year selector */}
        <div className={`flex flex-wrap gap-2 mb-12 transition-all duration-700 delay-200 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}>
          <button
            onClick={() => setActiveYear(null)}
            className={`font-pixel text-[8px] px-3 py-2 border-2 transition-all ${
              activeYear === null
                ? "border-[#ff2020] text-[#ff2020] bg-[#ff2020]/10"
                : "border-[#2a2a3f] text-[#6060a0] hover:border-[#6060a0]"
            }`}
          >
            ALL YEARS
          </button>
          {years.map((y) => (
            <button
              key={y}
              onClick={() => setActiveYear(activeYear === y ? null : y)}
              className={`font-pixel text-[8px] px-3 py-2 border-2 transition-all relative ${
                activeYear === y
                  ? "border-[#1a6fff] text-[#1a6fff] bg-[#1a6fff]/10"
                  : "border-[#2a2a3f] text-[#6060a0] hover:border-[#6060a0]"
              }`}
            >
              {y}
              {(byYear[y]?.length ?? 0) > 0 && (
                <span className="absolute -top-1 -right-1 w-3 h-3 bg-[#ff2020] font-pixel text-[6px] text-[#0a0a0f] flex items-center justify-center">
                  {byYear[y].length}
                </span>
              )}
            </button>
          ))}
        </div>

        {/* Timeline track */}
        <div className={`relative transition-all duration-700 delay-300 ${visible ? "opacity-100" : "opacity-0"}`}>
          {/* Horizontal line */}
          <div className="absolute top-4 left-0 right-0 h-px bg-[#2a2a3f]" />
          {/* Active progress */}
          <div
            className="absolute top-4 left-0 h-px bg-gradient-to-r from-[#ff2020] to-[#1a6fff] transition-all duration-500"
            style={{
              width: activeYear
                ? `${((years.indexOf(activeYear) + 1) / years.length) * 100}%`
                : "100%",
            }}
          />

          {/* Year dots */}
          <div className="flex justify-between relative pb-6">
            {years.map((y) => {
              const hasItems = (byYear[y]?.length ?? 0) > 0;
              const isActive = activeYear === y;
              return (
                <button
                  key={y}
                  onClick={() => setActiveYear(activeYear === y ? null : y)}
                  className="flex flex-col items-center gap-2 group"
                  title={`${y}: ${byYear[y]?.length ?? 0} statement(s)`}
                >
                  <div
                    className={`w-3 h-3 transition-all duration-200 ${
                      isActive
                        ? "bg-[#ff2020] scale-150"
                        : hasItems
                        ? "bg-[#1a6fff] group-hover:bg-[#ff2020]"
                        : "bg-[#2a2a3f]"
                    }`}
                    style={{ imageRendering: "pixelated" }}
                  />
                  <span className={`font-pixel text-[7px] transition-colors ${isActive ? "text-[#ff2020]" : "text-[#6060a0] group-hover:text-[#e0e0ff]"}`}>
                    {y}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Statement cards for active year */}
        <div className="mt-8 space-y-4">
          {(activeYear ? byYear[activeYear] ?? [] : statements).map((s, i) => {
            const v = verdictConfig[s.verdict];
            return (
              <div
                key={s.id}
                className={`border-2 border-[#2a2a3f] bg-[#0f0f1a] p-4 sm:p-6 flex gap-4 items-start hover:border-[#2a2a5f] transition-all duration-300 animate-slide-up`}
                style={{ animationDelay: `${i * 60}ms` }}
              >
                <div className="text-2xl flex-shrink-0 mt-1">{s.icon}</div>
                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-3 mb-2">
                    <span className="font-pixel text-[8px] text-[#6060a0]">{s.date}</span>
                    <span className={`font-pixel text-[7px] px-2 py-1 border ${v.bg} ${v.color}`}>
                      {v.label}
                    </span>
                    <span className="font-pixel text-[7px] px-2 py-1 border border-[#2a2a3f] text-[#6060a0] capitalize">
                      {s.topic.replace("-", " ")}
                    </span>
                  </div>
                  <p className="text-[#e0e0ff] text-sm sm:text-base leading-relaxed">
                    &ldquo;{s.statement}&rdquo;
                  </p>
                  <p className="font-pixel text-[7px] text-[#6060a0] mt-2">{s.source}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function SectionHeader({
  label,
  title,
  sub,
  visible,
}: {
  label: string;
  title: string;
  sub: string;
  visible: boolean;
}) {
  return (
    <div className={`mb-12 transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}>
      <div className="flex items-center gap-4 mb-4">
        <div className="h-px flex-1 bg-[#2a2a3f]" />
        <span className="font-pixel text-[8px] text-[#6060a0] tracking-widest">{label}</span>
        <div className="h-px flex-1 bg-[#2a2a3f]" />
      </div>
      <h2 className="font-pixel text-2xl sm:text-3xl text-[#e0e0ff] crt-blue">{title}</h2>
      <p className="text-[#6060a0] mt-2 text-sm">{sub}</p>
    </div>
  );
}
