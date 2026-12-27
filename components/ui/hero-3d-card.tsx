"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { MapPin, Sparkles, Move3d } from "lucide-react";
import { SmartImage } from "./smart-image";

interface Hero3DCardProps {
  image: string;
  name: string;
  location: string;
}

/**
 * Spline-style floating 3D tilt model showcase for hero.jpg.
 * - Mouse/touch hover tilts in 3D with moving specular glare
 * - Drag to rotate further, release springs smoothly back
 * - Multi-layer parallax depth, floating animation, soft crimson aura, orbiting rings
 */
export function Hero3DCard({ image, name, location }: Hero3DCardProps) {
  const stageRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const glareRef = useRef<HTMLDivElement>(null);

  const stateRef = useRef({
    targetX: -4,
    targetY: 10,
    currentX: -4,
    currentY: 10,
    velX: 0,
    velY: 0,
    dragging: false,
    startClientX: 0,
    startClientY: 0,
    baseX: 0,
    baseY: 0,
    glareX: 35,
    glareY: 25,
    glareOpacity: 0.38,
  });

  const [isDragging, setIsDragging] = useState(false);

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced) return;

    let rafId = 0;

    const tick = () => {
      const s = stateRef.current;

      // Smooth damped spring physics
      const stiffness = s.dragging ? 0.24 : 0.085;
      const damping = s.dragging ? 0.62 : 0.78;

      const fx = (s.targetX - s.currentX) * stiffness;
      const fy = (s.targetY - s.currentY) * stiffness;

      s.velX = (s.velX + fx) * damping;
      s.velY = (s.velY + fy) * damping;

      s.currentX += s.velX;
      s.currentY += s.velY;

      if (cardRef.current) {
        const scale = s.dragging ? 1.035 : 1;
        cardRef.current.style.transform = `rotateX(${s.currentX.toFixed(
          2
        )}deg) rotateY(${s.currentY.toFixed(2)}deg) scale3d(${scale}, ${scale}, ${scale})`;
      }

      if (glareRef.current) {
        glareRef.current.style.background = `radial-gradient(circle at ${s.glareX.toFixed(
          1
        )}% ${s.glareY.toFixed(
          1
        )}%, rgba(255,255,255,${s.glareOpacity.toFixed(
          2
        )}) 0%, rgba(229,9,20,0.12) 32%, transparent 66%)`;
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, []);

  const handlePointerMove = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      const s = stateRef.current;
      const el = stageRef.current;
      if (!el) return;

      const rect = el.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width;
      const py = (e.clientY - rect.top) / rect.height;

      s.glareX = Math.max(0, Math.min(100, px * 100));
      s.glareY = Math.max(0, Math.min(100, py * 100));
      s.glareOpacity = 0.45;

      if (s.dragging) {
        const dx = e.clientX - s.startClientX;
        const dy = e.clientY - s.startClientY;
        s.targetY = Math.max(-38, Math.min(38, s.baseY + dx * 0.22));
        s.targetX = Math.max(-28, Math.min(28, s.baseX - dy * 0.18));
      } else {
        s.targetY = (px - 0.5) * 24;
        s.targetX = (0.5 - py) * 20;
      }
    },
    []
  );

  const handlePointerDown = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      const s = stateRef.current;
      s.dragging = true;
      s.startClientX = e.clientX;
      s.startClientY = e.clientY;
      s.baseX = s.currentX;
      s.baseY = s.currentY;
      setIsDragging(true);
      e.currentTarget.setPointerCapture(e.pointerId);
    },
    []
  );

  const handlePointerEnd = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      const s = stateRef.current;
      s.dragging = false;
      s.targetX = -4;
      s.targetY = 10;
      s.glareOpacity = 0.28;
      setIsDragging(false);
      if (e.currentTarget.hasPointerCapture(e.pointerId)) {
        e.currentTarget.releasePointerCapture(e.pointerId);
      }
    },
    []
  );

  const handlePointerLeave = useCallback(() => {
    const s = stateRef.current;
    if (!s.dragging) {
      s.targetX = -4;
      s.targetY = 10;
      s.glareX = 35;
      s.glareY = 25;
      s.glareOpacity = 0.28;
    }
  }, []);

  return (
    <div
      ref={stageRef}
      onPointerMove={handlePointerMove}
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerEnd}
      onPointerCancel={handlePointerEnd}
      onPointerLeave={handlePointerLeave}
      className={`relative mx-auto flex w-full max-w-[390px] sm:max-w-[430px] select-none items-center justify-center touch-none ${
        isDragging ? "cursor-grabbing" : "cursor-grab"
      }`}
      style={{ perspective: "1400px" }}
      aria-label="Interactive 3D showcase portrait — drag to rotate"
    >
      {/* Ambient crimson & deep plum volumetric glow behind the 3D model */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-12 rounded-full bg-[radial-gradient(circle_at_50%_48%,rgba(229,9,20,0.42),rgba(90,10,36,0.22)_44%,transparent_72%)] blur-3xl animate-aura-pulse"
      />

      {/* Orbiting Spline-style wireframe rings */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-[-24px] flex items-center justify-center"
        style={{ perspective: "1200px" }}
      >
        <div className="h-[108%] w-[112%] rounded-full border border-[#E50914]/25 shadow-[0_0_24px_rgba(229,9,20,0.18)] animate-orbit-spin" />
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-[-38px] flex items-center justify-center"
        style={{ perspective: "1200px" }}
      >
        <div className="h-[92%] w-[118%] rounded-full border border-white/10 border-dashed animate-orbit-spin-reverse" />
      </div>

      {/* Pedestal reflection shadow beneath floating card */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-10 left-1/2 h-10 w-[72%] -translate-x-1/2 rounded-full bg-[#E50914]/35 blur-2xl"
      />

      {/* Floating levitation wrapper */}
      <div className="relative w-full animate-hero-float">
        {/* Main 3D transform object */}
        <div
          ref={cardRef}
          className="relative aspect-[1/1.08] w-full rounded-[2rem]"
          style={{
            transformStyle: "preserve-3d",
            transform: "rotateX(-4deg) rotateY(10deg)",
          }}
        >
          {/* Extruded metallic back plate for physical 3D thickness */}
          <div
            aria-hidden="true"
            className="absolute inset-0 rounded-[2rem] border border-white/10 bg-[#0b0b0f] shadow-[0_36px_90px_rgba(0,0,0,0.88),0_0_60px_rgba(229,9,20,0.22)]"
            style={{ transform: "translateZ(-22px) scale(0.985)" }}
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 rounded-[2rem] border border-[#E50914]/25 bg-gradient-to-br from-[#2a070b] via-[#09090d] to-[#120612]"
            style={{ transform: "translateZ(-10px)" }}
          />

          {/* Main portrait surface */}
          <div
            className="relative h-full w-full overflow-hidden rounded-[2rem] border border-white/18 bg-[#09090c] shadow-[inset_0_1px_0_rgba(255,255,255,0.25),0_28px_70px_rgba(0,0,0,0.72)]"
            style={{ transform: "translateZ(0px)" }}
          >
            <SmartImage
              src={image}
              alt={`${name} — 3D Portrait Showcase`}
              title={name}
              priority
              draggable={false}
              imgClassName="object-cover object-top grayscale contrast-[1.12] brightness-[0.96] transition-transform duration-700"
            />

            {/* Subtle dark vignette & crimson rim grading */}
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-black/25" />
            <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-white/12 rounded-[2rem]" />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-[#E50914]/22 via-transparent to-transparent" />

            {/* Moving specular glare layer */}
            <div
              ref={glareRef}
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 mix-blend-screen transition-opacity duration-300"
              style={{
                background:
                  "radial-gradient(circle at 35% 25%, rgba(255,255,255,0.34) 0%, rgba(229,9,20,0.12) 32%, transparent 66%)",
              }}
            />
          </div>

          {/* Parallax glass rim frame floating in front */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-3 rounded-[1.5rem] border border-white/12"
            style={{ transform: "translateZ(24px)" }}
          />

          {/* Floating top-right glass identity chip */}
          <div
            className="pointer-events-none absolute -right-3 top-6 flex items-center gap-2 rounded-2xl border border-white/15 bg-[#0a0a0e]/82 px-3.5 py-2 shadow-[0_14px_34px_rgba(0,0,0,0.65)] backdrop-blur-xl sm:-right-6"
            style={{ transform: "translateZ(48px)" }}
          >
            <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-[#E50914]/20 text-[#E50914]">
              <Sparkles className="h-3.5 w-3.5" />
            </span>
            <div className="leading-tight">
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/50">
                Creator
              </p>
              <p className="font-display text-xs font-semibold tracking-wide text-white">
                {name}
              </p>
            </div>
          </div>

          {/* Floating bottom-left location chip */}
          <div
            className="pointer-events-none absolute -left-3 bottom-8 flex items-center gap-2 rounded-2xl border border-white/15 bg-[#0a0a0e]/82 px-3.5 py-2 shadow-[0_14px_34px_rgba(0,0,0,0.65)] backdrop-blur-xl sm:-left-6"
            style={{ transform: "translateZ(56px)" }}
          >
            <MapPin className="h-3.5 w-3.5 text-[#E50914]" />
            <span className="font-mono text-[11px] tracking-wide text-white/85">
              {location}
            </span>
          </div>

          {/* Interactive hint pill at bottom center */}
          <div
            className="pointer-events-none absolute -bottom-3.5 left-1/2 -translate-x-1/2 flex items-center gap-1.5 rounded-full border border-white/12 bg-black/80 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-white/60 backdrop-blur-xl"
            style={{ transform: "translateZ(40px)" }}
          >
            <Move3d className="h-3 w-3 text-[#E50914]" />
            Drag to rotate
          </div>
        </div>
      </div>
    </div>
  );
}
