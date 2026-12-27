"use client";

import React, { useEffect, useRef, useState } from "react";
import type { StatItem } from "@/lib/portfolio-data";

function AnimatedNumber({ target, suffix }: { target: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [value, setValue] = useState(0);
  const startedRef = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const runCountUp = () => {
      if (startedRef.current) return;
      startedRef.current = true;

      if (prefersReduced) {
        setValue(target);
        return;
      }

      const duration = 1400;
      const start = performance.now();

      const step = (now: number) => {
        const progress = Math.min(1, (now - start) / duration);
        // Smooth ease-out expo curve
        const eased = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
        setValue(Math.round(target * eased));
        if (progress < 1) {
          requestAnimationFrame(step);
        }
      };

      requestAnimationFrame(step);
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          runCountUp();
          observer.unobserve(el);
        }
      },
      { threshold: 0.35 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [target]);

  return (
    <span ref={ref} className="tabular-nums">
      {value}
      {suffix}
    </span>
  );
}

export function StatsStrip({ stats }: { stats: StatItem[] }) {
  return (
    <section
      aria-label="Key milestones"
      className="relative mx-auto max-w-7xl px-5 py-10 sm:px-8 sm:py-14"
    >
      <div className="glass-panel relative overflow-hidden rounded-3xl px-6 py-8 sm:px-10 sm:py-10">
        {/* Soft crimson edge light */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#E50914]/60 to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-24 top-1/2 h-44 w-44 -translate-y-1/2 rounded-full bg-[#E50914]/15 blur-3xl"
        />

        <div className="relative z-10 grid grid-cols-2 gap-8 md:grid-cols-4 md:gap-4">
          {stats.map((stat, idx) => (
            <div
              key={stat.id}
              className="flex flex-col items-center text-center md:relative"
            >
              {idx > 0 && (
                <div
                  aria-hidden="true"
                  className="hidden md:block absolute left-0 top-1/2 h-12 w-px -translate-y-1/2 bg-white/10"
                />
              )}
              <p className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
                <AnimatedNumber target={stat.value} suffix={stat.suffix} />
              </p>
              <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.2em] text-white/55">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
