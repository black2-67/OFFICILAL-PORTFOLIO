"use client";

import React from "react";
import {
  Code2,
  Feather,
  Film,
  Layers,
  Palette,
  Smartphone,
  Sparkles,
} from "lucide-react";
import type { SkillItem } from "@/lib/portfolio-data";

function renderSkillIcon(name: string) {
  switch (name) {
    case "Code2":
      return <Code2 className="h-5 w-5" />;
    case "Smartphone":
      return <Smartphone className="h-5 w-5" />;
    case "Layers":
      return <Layers className="h-5 w-5" />;
    case "Film":
      return <Film className="h-5 w-5" />;
    case "Palette":
      return <Palette className="h-5 w-5" />;
    case "Feather":
      return <Feather className="h-5 w-5" />;
    default:
      return <Sparkles className="h-5 w-5" />;
  }
}

export function SkillsSection({ skills }: { skills: SkillItem[] }) {
  return (
    <div className="mx-auto max-w-6xl px-5 sm:px-8">
      <div className="text-center">
        <p className="font-mono text-xs uppercase tracking-[0.24em] text-[#E50914]">
          Core Craft
        </p>
        <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-5xl">
          Skills & Disciplines
        </h2>
      </div>

      {/* Animated skill pills row */}
      <div className="mt-8 flex flex-wrap items-center justify-center gap-2.5">
        {skills.map((skill) => (
          <span
            key={"pill-" + skill.id}
            className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-xs font-medium tracking-wide text-white/80 backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-[#E50914]/50 hover:bg-[#E50914]/12 hover:text-white"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[#E50914]" />
            {skill.name}
          </span>
        ))}
      </div>

      {/* Glass discipline cards */}
      <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {skills.map((skill) => (
          <div
            key={skill.id}
            className="glass-panel glass-panel-hover group rounded-2xl p-6"
          >
            <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/12 bg-white/[0.04] text-[#E50914] transition-all duration-300 group-hover:border-[#E50914]/50 group-hover:bg-[#E50914]/15 group-hover:shadow-[0_0_24px_rgba(229,9,20,0.28)]">
              {renderSkillIcon(skill.icon)}
            </div>
            <h3 className="mt-5 font-display text-lg font-semibold tracking-tight text-white">
              {skill.name}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-white/60">
              {skill.description}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
