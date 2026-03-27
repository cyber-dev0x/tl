"use client";

import { useEffect, useRef, useState } from "react";

const TYPED_TEXT = "SEE WHAT WAS SAID.";
const TYPED_TEXT2 = "SEE WHAT ACTUALLY HAPPENED.";

export default function Hero() {
  const [line1, setLine1] = useState("");
  const [line2, setLine2] = useState("");
  const [showCursor1, setShowCursor1] = useState(true);
  const [showCursor2, setShowCursor2] = useState(false);
  const [done, setDone] = useState(false);
  const rafRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    let i = 0;
    const type1 = () => {
      if (i <= TYPED_TEXT.length) {
        setLine1(TYPED_TEXT.slice(0, i));
        i++;
        rafRef.current = setTimeout(type1, 60);
      } else {
        setShowCursor1(false);
        setShowCursor2(true);
        let j = 0;
        const type2 = () => {
          if (j <= TYPED_TEXT2.length) {
            setLine2(TYPED_TEXT2.slice(0, j));
            j++;
            rafRef.current = setTimeout(type2, 55);
          } else {
            setDone(true);
          }
        };
        setTimeout(type2, 400);
      }
    };
    setTimeout(type1, 600);
    return () => {
      if (rafRef.current) clearTimeout(rafRef.current);
    };
  }, []);

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center pixel-grid scanlines overflow-hidden">
      {/* Background noise */}
      <div className="absolute inset-0 dither opacity-40 pointer-events-none" />

      {/* Corner decorations */}
      <CornerDecor pos="top-left" />
      <CornerDecor pos="top-right" />
      <CornerDecor pos="bottom-left" />
      <CornerDecor pos="bottom-right" />

      {/* Floating pixel elements */}
      <div className="absolute top-1/4 left-8 w-2 h-2 bg-[#ff2020] opacity-60 animate-blink" style={{ animationDelay: "0s" }} />
      <div className="absolute top-1/3 right-12 w-2 h-2 bg-[#1a6fff] opacity-60 animate-blink" style={{ animationDelay: "0.5s" }} />
      <div className="absolute bottom-1/4 left-1/4 w-1 h-1 bg-[#ff2020] opacity-40 animate-blink" style={{ animationDelay: "1s" }} />
      <div className="absolute bottom-1/3 right-1/3 w-1 h-1 bg-[#1a6fff] opacity-40 animate-blink" style={{ animationDelay: "1.5s" }} />

      {/* Red/Blue side bars */}
      <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-[#ff2020] via-transparent to-[#ff2020] opacity-50" />
      <div className="absolute right-0 top-0 bottom-0 w-1 bg-gradient-to-b from-[#1a6fff] via-transparent to-[#1a6fff] opacity-50" />

      <div className="relative z-10 text-center px-4 sm:px-8 max-w-5xl mx-auto">
        {/* Badge */}
        <div className="inline-flex items-center gap-3 mb-10 px-4 py-2 border-2 border-[#2a2a3f] bg-[#0a0a0f]/80">
          <span className="w-2 h-2 bg-[#ff2020] animate-blink" />
          <span className="font-pixel text-[8px] text-[#6060a0] tracking-widest">FACT VS. REALITY // INTERACTIVE ARCHIVE</span>
          <span className="w-2 h-2 bg-[#1a6fff] animate-blink" style={{ animationDelay: "0.5s" }} />
        </div>

        {/* Site name */}
        <div className="relative mb-8">
          <h1 className="font-pixel text-4xl sm:text-6xl lg:text-7xl tracking-tight leading-none">
            <span className="crt-blue text-[#1a6fff]">TRUTH</span>
            <span className="crt-red text-[#ff2020]">LENS</span>
          </h1>
          {/* Pixel shadow */}
          <h1
            className="font-pixel text-4xl sm:text-6xl lg:text-7xl tracking-tight leading-none absolute inset-0 opacity-20"
            style={{ transform: "translate(4px, 4px)", color: "#ff2020" }}
            aria-hidden
          >
            TRUTHLENS
          </h1>
        </div>

        {/* Tagline typed */}
        <div className="mb-4 h-10 flex flex-col items-center justify-center gap-1">
          <p className="font-pixel text-[9px] sm:text-sm text-[#6060a0] tracking-widest">
            {line1}
            {showCursor1 && <span className="animate-blink">█</span>}
          </p>
          <p className="font-pixel text-[9px] sm:text-sm text-[#ff2020]">
            {line2}
            {showCursor2 && <span className="animate-blink">█</span>}
          </p>
        </div>

        {/* Description */}
        <p
          className={`mt-8 text-[#6060a0] text-sm sm:text-base max-w-xl mx-auto leading-relaxed transition-opacity duration-700 ${done ? "opacity-100" : "opacity-0"}`}
        >
          Every claim. Every promise. Every prediction.
          <br />
          Side-by-side with what actually happened.
        </p>

        {/* Stats bar */}
        <div
          className={`mt-10 flex flex-wrap items-center justify-center gap-px transition-opacity duration-700 delay-300 ${done ? "opacity-100" : "opacity-0"}`}
        >
          {[
            { val: "10+", label: "STATEMENTS" },
            { val: "6", label: "TOPICS" },
            { val: "2015–2025", label: "TIMELINE" },
          ].map((s, i) => (
            <div key={i} className="flex flex-col items-center px-6 py-3 bg-[#0f0f1a] border-2 border-[#2a2a3f]">
              <span className="font-pixel text-sm sm:text-base text-[#ff2020]">{s.val}</span>
              <span className="font-pixel text-[6px] text-[#6060a0] mt-1">{s.label}</span>
            </div>
          ))}
        </div>

        {/* CTA buttons */}
        <div
          className={`mt-10 flex flex-col sm:flex-row items-center justify-center gap-4 transition-opacity duration-700 delay-500 ${done ? "opacity-100" : "opacity-0"}`}
        >
          <a
            href="#compare"
            className="font-pixel text-[9px] px-8 py-4 bg-[#ff2020] text-[#0a0a0f] hover:bg-[#ff4040] transition-colors relative pixel-btn-red"
          >
            EXPLORE THE RECORD ▶
          </a>
          <a
            href="#timeline"
            className="font-pixel text-[9px] px-8 py-4 border-2 border-[#1a6fff] text-[#1a6fff] hover:bg-[#1a6fff]/10 transition-colors"
          >
            VIEW TIMELINE
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-blink">
        <span className="font-pixel text-[7px] text-[#2a2a3f]">SCROLL</span>
        <div className="flex flex-col gap-1">
          <div className="w-px h-3 bg-[#2a2a3f] mx-auto" />
          <div className="w-3 h-px bg-[#2a2a3f]" />
        </div>
      </div>
    </section>
  );
}

function CornerDecor({ pos }: { pos: "top-left" | "top-right" | "bottom-left" | "bottom-right" }) {
  const base = "absolute w-8 h-8 pointer-events-none";
  const borderColor = "border-[#2a2a3f]";
  const styles: Record<string, string> = {
    "top-left": `top-6 left-6 border-t-2 border-l-2 ${borderColor}`,
    "top-right": `top-6 right-6 border-t-2 border-r-2 ${borderColor}`,
    "bottom-left": `bottom-6 left-6 border-b-2 border-l-2 ${borderColor}`,
    "bottom-right": `bottom-6 right-6 border-b-2 border-r-2 ${borderColor}`,
  };
  return <div className={`${base} ${styles[pos]}`} />;
}
