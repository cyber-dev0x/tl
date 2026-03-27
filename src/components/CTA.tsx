"use client";

import { useRef, useEffect, useState } from "react";

const GITHUB_URL = "https://github.com/cyber-dev0x/truthlens";

export default function CTA() {
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setVisible(true); },
      { threshold: 0.2 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return (
    <section id="cta" ref={ref} className="py-24 px-4 sm:px-6 relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,32,32,0.06)_0%,transparent_70%)] pointer-events-none" />
      <div className="absolute inset-0 pixel-grid opacity-30 pointer-events-none" />

      <div className="max-w-4xl mx-auto relative">
        {/* Terminal window chrome */}
        <div className={`border-2 border-[#2a2a3f] transition-all duration-700 ${visible ? "opacity-100 scale-100" : "opacity-0 scale-95"}`}>
          {/* Title bar */}
          <div className="border-b-2 border-[#2a2a3f] px-4 py-3 flex items-center gap-3 bg-[#0f0f1a]">
            <div className="flex gap-2">
              <div className="w-3 h-3 bg-[#ff2020]" />
              <div className="w-3 h-3 bg-[#eab308]" />
              <div className="w-3 h-3 bg-[#1a6fff]" />
            </div>
            <span className="font-pixel text-[8px] text-[#6060a0] mx-auto">TRUTHLENS.EXE</span>
          </div>

          {/* Terminal body */}
          <div className="p-8 sm:p-12 bg-[#060609] text-center">
            <div className="mb-6">
              <span className="font-pixel text-[8px] text-[#6060a0]">$ ./truth --verify --mode=public</span>
            </div>

            <h2 className="font-pixel text-xl sm:text-3xl text-[#e0e0ff] mb-6 leading-tight">
              ACCOUNTABILITY<br />
              <span className="text-[#ff2020] crt-red">DOESN&apos;T</span> HAVE AN{" "}
              <span className="text-[#1a6fff] crt-blue">EXPIRY DATE</span>
            </h2>

            <p className="text-[#6060a0] text-sm sm:text-base max-w-xl mx-auto mb-10 leading-relaxed">
              Public statements shape policy. Policy shapes lives.
              TruthLens exists to make the record searchable, visual, and impossible to ignore.
            </p>

            {/* Action buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-10">
              <a
                href="#compare"
                className="font-pixel text-[9px] px-8 py-4 bg-[#ff2020] text-[#0a0a0f] hover:bg-[#ff4040] transition-colors w-full sm:w-auto text-center pixel-btn-red"
              >
                EXPLORE THE RECORD ▶
              </a>
              <a
                href={GITHUB_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="font-pixel text-[9px] px-8 py-4 border-2 border-[#1a6fff] text-[#1a6fff] hover:bg-[#1a6fff]/10 transition-colors flex items-center justify-center gap-3 w-full sm:w-auto"
              >
                <svg className="w-4 h-4 fill-current flex-shrink-0" viewBox="0 0 24 24">
                  <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0 1 12 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
                </svg>
                VIEW SOURCE
              </a>
            </div>

            {/* Pixel decorative bar */}
            <div className="flex items-center justify-center gap-2">
              {Array.from({ length: 20 }).map((_, i) => (
                <div
                  key={i}
                  className="w-2 h-2"
                  style={{
                    background: i % 2 === 0 ? "#ff2020" : "#1a6fff",
                    opacity: 0.3 + (i / 20) * 0.7,
                  }}
                />
              ))}
            </div>

            <div className="mt-6 font-pixel text-[8px] text-[#2a2a3f]">
              <span className="animate-blink">█</span> OPEN SOURCE // MIT LICENSE // BUILT WITH NEXT.JS
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
