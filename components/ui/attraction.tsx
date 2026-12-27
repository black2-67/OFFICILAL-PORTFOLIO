"use client";

import React, { useEffect, useMemo, useState } from "react";

/** Cinematic entry splash: name letters rise, red line fills, then curtain lifts. */
export function IntroSplash() {
  const [phase, setPhase] = useState<"show" | "leave" | "gone">("show");

  useEffect(() => {
    const t1 = window.setTimeout(() => setPhase("leave"), 2100);
    const t2 = window.setTimeout(() => setPhase("gone"), 2750);
    return () => { window.clearTimeout(t1); window.clearTimeout(t2); };
  }, []);

  if (phase === "gone") return null;
  const name = "WASI-BAJWA";

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-[120] flex flex-col items-center justify-center bg-[#050505] transition-all duration-700"
      style={{
        opacity: phase === "leave" ? 0 : 1,
        transform: phase === "leave" ? "translateY(-4%) scale(1.04)" : "none",
        pointerEvents: phase === "leave" ? "none" : "auto",
      }}
    >
      <div className="absolute h-72 w-72 rounded-full bg-[#E50914]/20 blur-[90px]" />
      <p className="relative font-mono text-[10px] uppercase tracking-[0.5em] text-white/45">The-Boogyman Presents</p>
      <h1 className="relative mt-4 flex font-display text-4xl font-bold tracking-[0.12em] text-white sm:text-6xl">
        {name.split("").map((ch, i) => (
          <span key={i} className="animate-hero-rise inline-block" style={{ animationDelay: `${i * 70}ms` }}>
            {ch}
          </span>
        ))}
      </h1>
      <div className="relative mt-7 h-[3px] w-52 overflow-hidden rounded-full bg-white/10">
        <div className="h-full origin-left rounded-full bg-gradient-to-r from-[#E50914] to-[#F5C542] shadow-[0_0_16px_rgba(229,9,20,0.9)]"
          style={{ animation: "splashFill 1.9s cubic-bezier(0.22,1,0.36,1) forwards" }} />
      </div>
      <p className="relative mt-4 font-mono text-[10px] uppercase tracking-[0.35em] text-white/40">18 Characters · One Root</p>
      <style>{`@keyframes splashFill { from { transform: scaleX(0); } to { transform: scaleX(1); } }`}</style>
    </div>
  );
}

/** Floating red/gold ember particles behind everything. */
export function EmberParticles() {
  const particles = useMemo(
    () =>
      Array.from({ length: 42 }, (_, i) => ({
        left: (i * 37.7) % 100,
        size: 2 + ((i * 13) % 3),
        delay: (i * 0.7) % 12,
        duration: 11 + ((i * 7) % 10),
        gold: i % 5 === 0,
      })),
    []
  );

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[1] overflow-hidden">
      {particles.map((p, i) => (
        <span
          key={i}
          className="absolute rounded-full"
          style={{
            left: `${p.left}%`,
            bottom: "-2%",
            width: p.size,
            height: p.size,
            background: p.gold ? "#F5C542" : "#ff4653",
            boxShadow: p.gold ? "0 0 10px rgba(245,197,66,0.9)" : "0 0 10px rgba(229,9,20,0.9)",
            opacity: 0,
            animation: `emberRise ${p.duration}s linear ${p.delay}s infinite`,
          }}
        />
      ))}
      <style>{`@keyframes emberRise {
        0% { transform: translate3d(0,0,0); opacity: 0; }
        8% { opacity: 0.85; }
        55% { transform: translate3d(24px,-55vh,0); opacity: 0.55; }
        100% { transform: translate3d(-16px,-108vh,0); opacity: 0; }
      }`}</style>
    </div>
  );
}
