"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Crown,
  Expand,
  Pause,
  Play,
  X,
} from "lucide-react";
import type { AxoCharacter } from "@/lib/portfolio-data";
import { SmartImage } from "./smart-image";
import { CharacterEmblem } from "./character-emblem";
import { cn } from "@/lib/utils";

interface AxoShowroomProps {
  title?: string;
  subtitle?: string;
  characters: AxoCharacter[];
}

export function AxoShowroom({
  title = "AXO Family Showroom",
  subtitle = "18 Characters. One Root.",
  characters,
}: AxoShowroomProps) {
  const count = characters.length;
  const stepDeg = 360 / Math.max(1, count);

  const [focusedIndex, setFocusedIndex] = useState(0);
  const [selectedCharacter, setSelectedCharacter] =
    useState<AxoCharacter | null>(null);
  const [autoRotate, setAutoRotate] = useState(true);
  const [isDragging, setIsDragging] = useState(false);
  const [isHovering, setIsHovering] = useState(false);
  const [radius, setRadius] = useState(640);

  const ringRef = useRef<HTMLDivElement>(null);
  const stateRef = useRef({
    angle: 0,
    targetAngle: 0,
    velocity: 0,
    dragging: false,
    startX: 0,
    startAngle: 0,
    movedDistance: 0,
    lastFocused: 0,
  });

  // Responsive ring radius for phones, tablets, desktops
  useEffect(() => {
    const updateRadius = () => {
      const w = window.innerWidth;
      if (w < 480) setRadius(560);
      else if (w < 768) setRadius(620);
      else if (w < 1100) setRadius(700);
      else setRadius(760);
    };
    updateRadius();
    window.addEventListener("resize", updateRadius);
    return () => window.removeEventListener("resize", updateRadius);
  }, []);

  // Animation loop for smooth 3D ring rotation + slow auto-orbit
  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let rafId = 0;
    let lastTime = performance.now();

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      const s = stateRef.current;

      if (
        !prefersReduced &&
        autoRotate &&
        !s.dragging &&
        !isHovering &&
        !selectedCharacter
      ) {
        s.targetAngle -= dt * 7.5;
      }

      const ease = s.dragging ? 0.35 : 0.085;
      s.angle += (s.targetAngle - s.angle) * ease;

      if (ringRef.current) {
        ringRef.current.style.transform = `translateZ(-${radius}px) rotateY(${s.angle.toFixed(
          3
        )}deg)`;
      }

      const normalized = (((-s.angle % 360) + 360) % 360) / stepDeg;
      const idx = Math.round(normalized) % count;
      if (idx !== s.lastFocused) {
        s.lastFocused = idx;
        setFocusedIndex(idx);
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [autoRotate, count, isHovering, radius, selectedCharacter, stepDeg]);

  const spinToIndex = useCallback(
    (idx: number) => {
      const s = stateRef.current;
      const wrapped = ((idx % count) + count) % count;
      const desiredMod = -wrapped * stepDeg;
      const currentMod = ((s.targetAngle % 360) + 360) % 360;
      const desiredPos = ((desiredMod % 360) + 360) % 360;
      let delta = desiredPos - currentMod;
      if (delta > 180) delta -= 360;
      if (delta < -180) delta += 360;
      s.targetAngle += delta;
      setFocusedIndex(wrapped);
    },
    [count, stepDeg]
  );

  const handleStep = useCallback(
    (direction: 1 | -1) => {
      spinToIndex(focusedIndex + direction);
    },
    [focusedIndex, spinToIndex]
  );

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    const s = stateRef.current;
    s.dragging = true;
    s.startX = e.clientX;
    s.startAngle = s.targetAngle;
    s.movedDistance = 0;
    setIsDragging(true);
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const s = stateRef.current;
    if (!s.dragging) return;
    const dx = e.clientX - s.startX;
    s.movedDistance = Math.max(s.movedDistance, Math.abs(dx));
    s.targetAngle = s.startAngle + dx * 0.24;
  };

  const onPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    const s = stateRef.current;
    if (!s.dragging) return;
    s.dragging = false;
    setIsDragging(false);
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    if (s.movedDistance > 8) {
      // Snap softly to nearest character
      const snapped = Math.round(-s.targetAngle / stepDeg);
      s.targetAngle = -snapped * stepDeg;
    }
  };

  const handleCardClick = (char: AxoCharacter, idx: number) => {
    if (stateRef.current.movedDistance > 8) return;
    if (idx === focusedIndex) {
      setSelectedCharacter(char);
    } else {
      spinToIndex(idx);
    }
  };

  const focusedChar = characters[focusedIndex] ?? characters[0];

  // Keyboard controls when modal is open
  useEffect(() => {
    if (!selectedCharacter) return;
    const currentIdx = characters.findIndex((c) => c.id === selectedCharacter.id);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedCharacter(null);
      if (e.key === "ArrowRight") {
        const next = (currentIdx + 1) % count;
        spinToIndex(next);
        setSelectedCharacter(characters[next]);
      }
      if (e.key === "ArrowLeft") {
        const prev = (currentIdx - 1 + count) % count;
        spinToIndex(prev);
        setSelectedCharacter(characters[prev]);
      }
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [selectedCharacter, characters, count, spinToIndex]);

  return (
    <div className="relative w-full overflow-hidden">
      {/* Ambient gold + crimson backdrop glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-[44%] h-[420px] w-[76%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(245,197,66,0.12),rgba(229,9,20,0.14)_40%,transparent_74%)] blur-3xl"
      />

      {/* Section Header */}
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.24em] text-[#F5C542]">
              <Crown className="h-3.5 w-3.5" />
              Original Universe · 18 Bloodlines
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-5xl">
              {title}
            </h2>
            <p className="mt-2 text-base text-white/60 sm:text-lg">{subtitle}</p>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setAutoRotate((v) => !v)}
              aria-label={autoRotate ? "Pause rotation" : "Resume rotation"}
              className="flex items-center gap-1.5 rounded-full border border-white/12 bg-white/[0.04] px-3.5 py-2 text-xs font-medium text-white/80 backdrop-blur-md transition-all hover:border-white/25 hover:text-white"
            >
              {autoRotate ? (
                <>
                  <Pause className="h-3.5 w-3.5 text-[#E50914]" />
                  Auto
                </>
              ) : (
                <>
                  <Play className="h-3.5 w-3.5 text-emerald-400" />
                  Paused
                </>
              )}
            </button>
            <button
              type="button"
              onClick={() => handleStep(-1)}
              aria-label="Previous character"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/12 bg-white/[0.05] text-white/85 backdrop-blur-md transition-all hover:border-[#E50914]/60 hover:bg-[#E50914]/15 active:scale-95"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => handleStep(1)}
              aria-label="Next character"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/12 bg-white/[0.05] text-white/85 backdrop-blur-md transition-all hover:border-[#E50914]/60 hover:bg-[#E50914]/15 active:scale-95"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      {/* 3D Rotating Ring Stage */}
      <div
        className={cn(
          "relative mx-auto mt-10 h-[430px] w-full max-w-[1520px] select-none touch-pan-y sm:h-[490px] lg:h-[520px]",
          isDragging ? "cursor-grabbing" : "cursor-grab"
        )}
        style={{ perspective: "1600px" }}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        onMouseEnter={() => setIsHovering(true)}
        onMouseLeave={() => setIsHovering(false)}
      >
        <div className="absolute inset-0 flex items-center justify-center">
          <div
            ref={ringRef}
            className="relative h-[330px] w-[185px] sm:h-[370px] sm:w-[225px]"
            style={{
              transformStyle: "preserve-3d",
              transform: `translateZ(-${radius}px) rotateY(0deg)`,
            }}
          >
            {characters.map((char, idx) => {
              const angle = idx * stepDeg;
              const isLeader = Boolean(char.isLeader || char.slug === "axo");
              const isFocused = idx === focusedIndex;

              // Angular distance from front for subtle opacity/depth cue
              const rawDiff = Math.abs(((idx - focusedIndex + count) % count));
              const dist = Math.min(rawDiff, count - rawDiff);
              const opacity = dist > 3 ? 0 : Math.max(0.25, 1 - dist * 0.22);

              return (
                <button
                  key={char.id}
                  type="button"
                  onClick={() => handleCardClick(char, idx)}
                  style={{
                    transform: `rotateY(${angle}deg) translateZ(${radius}px) ${
                      isLeader ? "scale(1.12)" : isFocused ? "scale(1.06)" : "scale(0.95)"
                    }`,
                    opacity,
                    backfaceVisibility: "hidden",
                    WebkitBackfaceVisibility: "hidden",
                    pointerEvents: dist > 3 ? "none" : "auto",
                    zIndex: 20 - dist,
                  }}
                  className={cn(
                    "group absolute inset-0 flex flex-col overflow-hidden rounded-[1.5rem] border text-left transition-[box-shadow,border-color,opacity] duration-500 backface-hidden",
                    isLeader
                      ? "border-[#F5C542]/75 bg-[#0e0c07] shadow-[0_24px_70px_rgba(0,0,0,0.85),0_0_42px_rgba(245,197,66,0.3)]"
                      : isFocused
                        ? "border-[#E50914]/70 bg-[#0d0a0c] shadow-[0_24px_70px_rgba(0,0,0,0.85),0_0_36px_rgba(229,9,20,0.28)]"
                        : "border-white/12 bg-[#0a0a0e] shadow-[0_18px_45px_rgba(0,0,0,0.7)] hover:border-white/30"
                  )}
                >
                  {/* Outfit Image */}
                  <div className="relative h-full w-full overflow-hidden">
                    <SmartImage
                      src={char.image}
                      alt={`${char.name} — ${char.title}`}
                      title={char.name}
                      accent={isLeader ? "#F5C542" : char.accent}
                      imgClassName="object-cover object-top brightness-[0.82] contrast-[1.12] saturate-[1.1] transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050507] via-[#050507]/45 to-black/45" />

                    {/* Top badges: Logo + Number / Crown */}
                    <div className="absolute inset-x-3 top-3 flex items-start justify-between">
                      <CharacterEmblem
                        slug={char.slug}
                        name={char.name}
                        logoUrl={char.logoUrl}
                        accent={char.accent}
                        isLeader={isLeader}
                        size="sm"
                      />
                      {isLeader ? (
                        <span className="inline-flex items-center gap-1 rounded-full border border-[#F5C542]/60 bg-black/75 px-2.5 py-1 font-mono text-[9px] font-semibold uppercase tracking-[0.18em] text-[#F5C542] backdrop-blur-md">
                          <Crown className="h-2.5 w-2.5" />
                          Root
                        </span>
                      ) : (
                        <span className="rounded-full border border-white/15 bg-black/65 px-2 py-0.5 font-mono text-[10px] tracking-widest text-white/70 backdrop-blur-md">
                          {String(char.number).padStart(2, "0")}
                        </span>
                      )}
                    </div>

                    {/* Bottom Card Info */}
                    <div className="absolute inset-x-0 bottom-0 p-3.5 sm:p-4">
                      <h3
                        className={cn(
                          "font-display text-base font-bold tracking-wide sm:text-lg",
                          isLeader ? "text-[#F5C542]" : "text-white"
                        )}
                      >
                        {char.name}
                      </h3>
                      <p className="mt-0.5 text-[11px] font-medium uppercase tracking-[0.12em] text-white/80">
                        {char.title}
                      </p>
                      <p className="mt-2 line-clamp-2 text-[11px] italic leading-snug text-white/75">
                        &ldquo;{char.line}&rdquo;
                      </p>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Side fades to seamlessly frame the ring */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 w-12 bg-gradient-to-r from-[#050505] to-transparent sm:w-28"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 w-12 bg-gradient-to-l from-[#050505] to-transparent sm:w-28"
        />
      </div>

      {/* Focused Character Active Spotlight Card */}
      {focusedChar && (
        <div className="mx-auto mt-4 max-w-4xl px-5 sm:px-8">
          <div
            className={cn(
              "glass-panel flex flex-col items-start justify-between gap-5 rounded-3xl p-5 sm:flex-row sm:items-center sm:p-6",
              focusedChar.isLeader
                ? "border-[#F5C542]/40 shadow-[0_0_45px_rgba(245,197,66,0.12)]"
                : "border-white/10"
            )}
          >
            <div className="flex items-start gap-4">
              <CharacterEmblem
                slug={focusedChar.slug}
                name={focusedChar.name}
                logoUrl={focusedChar.logoUrl}
                accent={focusedChar.accent}
                isLeader={focusedChar.isLeader}
                size="lg"
              />
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-white/45">
                    #{String(focusedChar.number).padStart(2, "0")} /{" "}
                    {String(count).padStart(2, "0")}
                  </span>
                  {focusedChar.isLeader && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#F5C542]/15 px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.18em] text-[#F5C542]">
                      <Crown className="h-2.5 w-2.5" />
                      Leader of All
                    </span>
                  )}
                </div>
                <h3
                  className={cn(
                    "mt-1 font-display text-2xl font-bold tracking-tight",
                    focusedChar.isLeader ? "text-[#F5C542]" : "text-white"
                  )}
                >
                  {focusedChar.name}
                </h3>
                <p className="text-sm text-white/65">{focusedChar.title}</p>
                <p className="mt-2 text-sm italic text-white/80">
                  &ldquo;{focusedChar.line}&rdquo;
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setSelectedCharacter(focusedChar)}
              className={cn(
                "flex shrink-0 items-center gap-2 rounded-xl px-5 py-3 text-sm font-medium transition-all active:scale-95",
                focusedChar.isLeader
                  ? "bg-[#F5C542] text-black shadow-[0_10px_28px_rgba(245,197,66,0.3)] hover:bg-[#fbd15d]"
                  : "bg-[#E50914] text-white shadow-[0_10px_28px_rgba(229,9,20,0.35)] hover:bg-[#f21621]"
              )}
            >
              <Expand className="h-4 w-4" />
              Inspect Story
            </button>
          </div>
        </div>
      )}

      {/* Quick 18-Character Selector Strip */}
      <div className="mx-auto mt-6 max-w-7xl px-5 sm:px-8">
        <div className="flex items-center gap-2 overflow-x-auto pb-2">
          {characters.map((char, idx) => {
            const active = idx === focusedIndex;
            const isLeader = Boolean(char.isLeader || char.slug === "axo");
            return (
              <button
                key={"sel-" + char.id}
                type="button"
                onClick={() => spinToIndex(idx)}
                className={cn(
                  "flex shrink-0 items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-medium transition-all",
                  active
                    ? isLeader
                      ? "border-[#F5C542]/70 bg-[#F5C542]/15 text-[#F5C542] shadow-[0_0_20px_rgba(245,197,66,0.2)]"
                      : "border-[#E50914]/65 bg-[#E50914]/15 text-white shadow-[0_0_20px_rgba(229,9,20,0.2)]"
                    : "border-white/10 bg-white/[0.03] text-white/55 hover:border-white/25 hover:text-white/90"
                )}
              >
                <span className="font-mono text-[10px] opacity-60">
                  {String(char.number).padStart(2, "0")}
                </span>
                <span>{char.name}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Character Detail Panel Modal */}
      {selectedCharacter && (
        <div
          className="fixed inset-0 z-[105] flex items-center justify-center bg-black/90 p-4 backdrop-blur-2xl animate-fade-in sm:p-6"
          onClick={() => setSelectedCharacter(null)}
          role="dialog"
          aria-modal="true"
          aria-label={`${selectedCharacter.name} profile`}
        >
          <div
            className={cn(
              "relative flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-[2rem] border bg-[#0b0b0f] shadow-[0_40px_120px_rgba(0,0,0,0.92)] animate-modal-in md:flex-row",
              selectedCharacter.isLeader
                ? "border-[#F5C542]/50 shadow-[0_0_80px_rgba(245,197,66,0.2)]"
                : "border-white/15 shadow-[0_0_80px_rgba(229,9,20,0.18)]"
            )}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Left Outfit Portrait */}
            <div className="relative h-[340px] w-full shrink-0 overflow-hidden bg-[#060608] md:h-auto md:w-[46%]">
              <SmartImage
                src={selectedCharacter.image}
                alt={selectedCharacter.name}
                title={selectedCharacter.name}
                priority
                accent={
                  selectedCharacter.isLeader
                    ? "#F5C542"
                    : selectedCharacter.accent
                }
                imgClassName="object-cover object-top"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0b0b0f] via-transparent to-black/20 md:bg-gradient-to-r md:from-transparent md:to-[#0b0b0f]/95" />
            </div>

            {/* Right Story & Lore Panel */}
            <div className="flex flex-1 flex-col justify-between gap-6 overflow-y-auto p-6 sm:p-8">
              <div>
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <CharacterEmblem
                      slug={selectedCharacter.slug}
                      name={selectedCharacter.name}
                      logoUrl={selectedCharacter.logoUrl}
                      accent={selectedCharacter.accent}
                      isLeader={selectedCharacter.isLeader}
                      size="lg"
                    />
                    <div>
                      <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-white/45">
                        AXO File #{String(selectedCharacter.number).padStart(2, "0")}
                      </p>
                      {selectedCharacter.isLeader && (
                        <p className="mt-0.5 inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-[0.18em] text-[#F5C542]">
                          <Crown className="h-3 w-3" />
                          The Root & Leader
                        </p>
                      )}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSelectedCharacter(null)}
                    aria-label="Close character profile"
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-white/12 bg-white/5 text-white/75 transition-colors hover:border-white/30 hover:text-white"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                <h3
                  className={cn(
                    "mt-6 font-display text-3xl font-bold tracking-tight sm:text-4xl",
                    selectedCharacter.isLeader ? "text-[#F5C542]" : "text-white"
                  )}
                >
                  {selectedCharacter.name}
                </h3>
                <p className="mt-1 font-mono text-xs uppercase tracking-[0.2em] text-white/60">
                  {selectedCharacter.title}
                </p>

                <blockquote
                  className="mt-6 rounded-2xl border-l-2 bg-white/[0.03] px-4 py-3.5 text-base italic leading-relaxed text-white/90"
                  style={{
                    borderColor: selectedCharacter.isLeader
                      ? "#F5C542"
                      : selectedCharacter.accent,
                  }}
                >
                  &ldquo;{selectedCharacter.line}&rdquo;
                </blockquote>

                <div className="mt-6">
                  <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-white/40">
                    Origin Story
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-white/70 sm:text-base">
                    {selectedCharacter.story}
                  </p>
                </div>
              </div>

              {/* Prev / Next navigation inside detail panel */}
              <div className="flex items-center justify-between border-t border-white/10 pt-5">
                <button
                  type="button"
                  onClick={() => {
                    const idx = characters.findIndex(
                      (c) => c.id === selectedCharacter.id
                    );
                    const prev = (idx - 1 + count) % count;
                    spinToIndex(prev);
                    setSelectedCharacter(characters[prev]);
                  }}
                  className="flex items-center gap-2 rounded-xl border border-white/12 bg-white/[0.04] px-4 py-2 text-xs font-medium text-white/80 transition-colors hover:border-white/25 hover:text-white"
                >
                  <ChevronLeft className="h-3.5 w-3.5" />
                  Previous
                </button>
                <span className="font-mono text-[11px] text-white/40">
                  {String(selectedCharacter.number).padStart(2, "0")} /{" "}
                  {String(count).padStart(2, "0")}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    const idx = characters.findIndex(
                      (c) => c.id === selectedCharacter.id
                    );
                    const next = (idx + 1) % count;
                    spinToIndex(next);
                    setSelectedCharacter(characters[next]);
                  }}
                  className="flex items-center gap-2 rounded-xl border border-white/12 bg-white/[0.04] px-4 py-2 text-xs font-medium text-white/80 transition-colors hover:border-white/25 hover:text-white"
                >
                  Next
                  <ChevronRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
