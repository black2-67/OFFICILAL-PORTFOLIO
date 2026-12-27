"use client";

import React, { useRef, useState } from "react";
import { ArrowUpRight, BookOpen, Layers, Link2, PlaySquare, ShoppingBag, Sparkles } from "lucide-react";
import { Reveal } from "./reveal";

const PROJECTS = [
  { icon: Link2, name: "CH AZHAN JUTT Links", tag: "Live Web Platform",
    desc: "WhatsApp group-link sharing site — join the backup channel, submit your group, admin approves and it gets shared.",
    href: "https://ch-azhan-jutt-links-v1.vercel.app/" },
  { icon: PlaySquare, name: "AXO-verse", tag: "Streaming Brand",
    desc: "My own streaming app brand with the wolf-and-sword identity — dark, fast, built for movie lovers." },
  { icon: BookOpen, name: "AXO Family Story Books", tag: "18 Books",
    desc: "18 original characters, one root. Every character has a full Hindi/Urdu story book — 146-page complete collection." },
  { icon: Layers, name: "AXO-CARDS", tag: "Card Maker",
    desc: "Pick a preset, add your photo, name and motto — download your own attitude ID card in seconds." },
  { icon: ShoppingBag, name: "AXO-STORE", tag: "Android App Store",
    desc: "My own Android app store — admin lists apps, users download directly, sponsors built in." },
  { icon: Sparkles, name: "Video Stream Link", tag: "Web Tool",
    desc: "Upload a video, get a streaming URL that plays in MX Player and VLC — no download needed." },
];

export function Ecosystem() {
  return (
    <section id="ecosystem" className="scroll-mt-24 py-20 sm:py-28">
      <Reveal>
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <p className="font-mono text-xs uppercase tracking-[0.24em] text-[#E50914]">01 — My Work</p>
          <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-5xl">The AXO Ecosystem</h2>
          <p className="mt-2 max-w-2xl text-base text-white/60 sm:text-lg">
            From live web platforms and Android apps to original stories and streaming — built end-to-end by WASI-BAJWA.
          </p>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {PROJECTS.map((p, i) => {
              const Icon = p.icon;
              const card = (
                <div className="glass-panel glass-panel-hover group h-full rounded-3xl p-6">
                  <div className="flex items-start justify-between">
                    <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#E50914]/15 text-[#ff4653]">
                      <Icon className="h-5 w-5" />
                    </span>
                    {p.href && <ArrowUpRight className="h-4 w-4 text-white/35 transition-all group-hover:text-[#ff4653]" />}
                  </div>
                  <p className="mt-5 font-mono text-[10px] uppercase tracking-[0.22em] text-white/40">{p.tag}</p>
                  <h3 className="mt-1 font-display text-lg font-semibold text-white">{p.name}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/55">{p.desc}</p>
                </div>
              );
              return (
                <Reveal key={p.name} delay={i * 70}>
                  {p.href ? <a href={p.href} target="_blank" rel="noreferrer" className="block h-full">{card}</a> : card}
                </Reveal>
              );
            })}
          </div>
        </div>
      </Reveal>
    </section>
  );
}

export function LiquidGlassLab() {
  const boxRef = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState({ x: 50, y: 50 });
  const [frost, setFrost] = useState(14);
  const [rim, setRim] = useState(72);
  const dragging = useRef(false);

  const move = (clientX: number, clientY: number) => {
    const box = boxRef.current;
    if (!box) return;
    const r = box.getBoundingClientRect();
    setPos({
      x: Math.min(88, Math.max(12, ((clientX - r.left) / r.width) * 100)),
      y: Math.min(82, Math.max(18, ((clientY - r.top) / r.height) * 100)),
    });
  };

  return (
    <section id="lab" className="scroll-mt-24 py-20 sm:py-28">
      <Reveal>
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <p className="font-mono text-xs uppercase tracking-[0.24em] text-[#E50914]">Optical Playground</p>
          <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-5xl">Liquid Glass Lab</h2>
          <p className="mt-2 max-w-2xl text-base text-white/60 sm:text-lg">
            Drag the glass lens across the canvas and tune frost and rim glow live.
          </p>

          <div
            ref={boxRef}
            className="relative mt-10 h-[340px] touch-none select-none overflow-hidden rounded-[2rem] border border-white/10 sm:h-[420px]"
            style={{ background: "radial-gradient(circle at 20% 30%, rgba(229,9,20,0.55), transparent 45%), radial-gradient(circle at 80% 20%, rgba(245,197,66,0.4), transparent 42%), radial-gradient(circle at 60% 85%, rgba(120,40,220,0.5), transparent 48%), #07070c" }}
            onPointerDown={(e) => { dragging.current = true; move(e.clientX, e.clientY); }}
            onPointerMove={(e) => { if (dragging.current) move(e.clientX, e.clientY); }}
            onPointerUp={() => { dragging.current = false; }}
            onPointerLeave={() => { dragging.current = false; }}
          >
            <p className="absolute inset-0 flex items-center justify-center font-display text-4xl font-bold tracking-[0.2em] text-white/25 sm:text-6xl">AXO LENS</p>
            <div
              className="absolute flex h-36 w-36 -translate-x-1/2 -translate-y-1/2 cursor-grab items-center justify-center rounded-full border border-white/40 text-center active:cursor-grabbing sm:h-44 sm:w-44"
              style={{
                left: `${pos.x}%`, top: `${pos.y}%`,
                backdropFilter: `blur(${frost}px) saturate(160%)`,
                WebkitBackdropFilter: `blur(${frost}px) saturate(160%)`,
                background: "linear-gradient(145deg, rgba(255,255,255,0.22), rgba(255,255,255,0.04))",
                boxShadow: `inset 0 0 ${rim}px rgba(255,255,255,0.35), 0 24px 60px rgba(0,0,0,0.55)`,
              }}
            >
              <span className="px-4 text-[10px] font-medium uppercase tracking-[0.2em] text-white/85">Drag lens</span>
            </div>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {[
              { label: "Frosted Diffusion", value: frost, set: setFrost, min: 0, max: 40, unit: "px" },
              { label: "Specular Rim", value: rim, set: setRim, min: 0, max: 100, unit: "%" },
            ].map((s) => (
              <label key={s.label} className="glass-panel rounded-2xl px-5 py-4">
                <span className="flex items-center justify-between text-xs uppercase tracking-[0.18em] text-white/55">
                  {s.label}<span className="font-mono text-white">{s.value}{s.unit}</span>
                </span>
                <input type="range" min={s.min} max={s.max} value={s.value}
                  onChange={(e) => s.set(Number(e.target.value))}
                  className="mt-3 w-full accent-[#E50914]" />
              </label>
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  );
}
