"use client";

import React, { useState } from "react";
import { cn } from "@/lib/utils";

interface SmartImageProps {
  src?: string;
  alt: string;
  title?: string;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
  draggable?: boolean;
  accent?: string;
}

/**
 * Renders an image with a sleek dark obsidian fallback displaying the title text
 * when an image is missing or fails to load — never a broken image icon.
 */
export function SmartImage({
  src,
  alt,
  title,
  className,
  imgClassName,
  priority = false,
  draggable = false,
  accent = "#E50914",
}: SmartImageProps) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const label = title || alt;
  const showFallback = !src || failedSrc === src;

  if (showFallback) {
    return (
      <div
        className={cn(
          "relative flex h-full w-full flex-col items-center justify-center overflow-hidden bg-[#0b0b0f] p-4 text-center",
          className
        )}
        role="img"
        aria-label={alt}
      >
        <div
          className="pointer-events-none absolute inset-0 opacity-25"
          style={{
            background: `radial-gradient(circle at 50% 35%, ${accent}55, transparent 70%)`,
          }}
        />
        <span className="relative z-10 mb-2 flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/5 font-display text-sm font-semibold tracking-wider text-white/80">
          {label.slice(0, 2).toUpperCase()}
        </span>
        <span className="relative z-10 max-w-[90%] font-display text-sm font-medium tracking-wide text-white/75">
          {label}
        </span>
      </div>
    );
  }

  return (
    <div className={cn("relative h-full w-full overflow-hidden", className)}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt={alt}
        loading={priority ? "eager" : "lazy"}
        decoding="async"
        draggable={draggable}
        onError={() => setFailedSrc(src)}
        className={cn("h-full w-full object-cover", imgClassName)}
      />
    </div>
  );
}
