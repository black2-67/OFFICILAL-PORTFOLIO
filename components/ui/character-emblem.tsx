"use client";

import React, { useState } from "react";
import { cn } from "@/lib/utils";

interface CharacterEmblemProps {
  slug: string;
  name: string;
  logoUrl?: string;
  accent?: string;
  isLeader?: boolean;
  size?: "sm" | "md" | "lg";
  className?: string;
}

function EmblemGlyph({ slug, color }: { slug: string; color: string }) {
  switch (slug) {
    case "axo":
      return (
        <svg viewBox="0 0 36 36" className="h-full w-full" fill="none">
          <path
            d="M18 3L31 10.5V25.5L18 33L5 25.5V10.5L18 3Z"
            stroke={color}
            strokeWidth="1.6"
          />
          <path
            d="M18 8L24.5 23H11.5L18 8Z"
            stroke={color}
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <circle cx="18" cy="18.5" r="2.2" fill={color} />
        </svg>
      );
    case "venom":
      return (
        <svg viewBox="0 0 36 36" className="h-full w-full" fill="none">
          <path
            d="M18 5C10.5 9 7 15.5 9 23.5C12.5 20 15 21 18 30C21 21 23.5 20 27 23.5C29 15.5 25.5 9 18 5Z"
            stroke={color}
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path d="M12.5 16L16 18.5M23.5 16L20 18.5" stroke={color} strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case "knight":
      return (
        <svg viewBox="0 0 36 36" className="h-full w-full" fill="none">
          <path
            d="M18 4L29 8.5V17.5C29 24.2 24.2 29.4 18 32C11.8 29.4 7 24.2 7 17.5V8.5L18 4Z"
            stroke={color}
            strokeWidth="1.6"
          />
          <path d="M18 9V27M11 16H25" stroke={color} strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case "dragon":
    case "inferno":
      return (
        <svg viewBox="0 0 36 36" className="h-full w-full" fill="none">
          <path
            d="M18 4C21.5 9.5 27 12.5 27 20C27 26 22.8 31 18 31C13.2 31 9 26 9 20C9 15.5 11.8 12.2 14 9.5C14 12.5 15.5 14 17 15C16.5 11 17 7.5 18 4Z"
            stroke={color}
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path
            d="M18 19C20 21 21 23 21 25C21 27 19.6 28.5 18 28.5C16.4 28.5 15 27 15 25C15 23 16 21 18 19Z"
            fill={color}
            opacity="0.7"
          />
        </svg>
      );
    case "raven":
      return (
        <svg viewBox="0 0 36 36" className="h-full w-full" fill="none">
          <path
            d="M4 13C10 11 14 14 18 21C22 14 26 11 32 13C27 17 24 22 18 30C12 22 9 17 4 13Z"
            stroke={color}
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path d="M18 6V16" stroke={color} strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    case "samurai":
      return (
        <svg viewBox="0 0 36 36" className="h-full w-full" fill="none">
          <path d="M8 28L28 8" stroke={color} strokeWidth="2" strokeLinecap="round" />
          <path d="M11 19L17 25" stroke={color} strokeWidth="1.8" strokeLinecap="round" />
          <circle cx="18" cy="18" r="12" stroke={color} strokeWidth="1.2" opacity="0.5" />
        </svg>
      );
    case "eye":
      return (
        <svg viewBox="0 0 36 36" className="h-full w-full" fill="none">
          <path
            d="M4 18C8 11 13 8.5 18 8.5C23 8.5 28 11 32 18C28 25 23 27.5 18 27.5C13 27.5 8 25 4 18Z"
            stroke={color}
            strokeWidth="1.6"
          />
          <circle cx="18" cy="18" r="5.5" stroke={color} strokeWidth="1.5" />
          <circle cx="18" cy="18" r="2.2" fill={color} />
        </svg>
      );
    case "skull":
    case "ghost":
    case "pirate":
      return (
        <svg viewBox="0 0 36 36" className="h-full w-full" fill="none">
          <path
            d="M18 6C11.5 6 7 10.7 7 16.5C7 20.4 9 23.8 12 25.5V29H24V25.5C27 23.8 29 20.4 29 16.5C29 10.7 24.5 6 18 6Z"
            stroke={color}
            strokeWidth="1.6"
          />
          <circle cx="13.5" cy="17" r="2.4" fill={color} />
          <circle cx="22.5" cy="17" r="2.4" fill={color} />
          <path d="M18 20.5L16.5 23H19.5L18 20.5Z" fill={color} />
        </svg>
      );
    case "demon":
    case "alpha":
      return (
        <svg viewBox="0 0 36 36" className="h-full w-full" fill="none">
          <path
            d="M9 28L7 12L14 15L18 8L22 15L29 12L27 28L18 31L9 28Z"
            stroke={color}
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <circle cx="14" cy="20" r="1.5" fill={color} />
          <circle cx="22" cy="20" r="1.5" fill={color} />
        </svg>
      );
    case "bunny":
      return (
        <svg viewBox="0 0 36 36" className="h-full w-full" fill="none">
          <path
            d="M13 18C10 12 10 5 13 5C15.5 5 16 11 16 16M23 18C26 12 26 5 23 5C20.5 5 20 11 20 16"
            stroke={color}
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <circle cx="18" cy="23" r="7.5" stroke={color} strokeWidth="1.6" />
          <circle cx="15.5" cy="22" r="1.2" fill={color} />
          <circle cx="20.5" cy="22" r="1.2" fill={color} />
        </svg>
      );
    case "serpent":
      return (
        <svg viewBox="0 0 36 36" className="h-full w-full" fill="none">
          <path
            d="M24 8C19 6 12 8.5 12 13C12 17.5 24 18.5 24 23C24 27.5 16 30 11 27"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
          />
          <circle cx="24" cy="8" r="2.2" fill={color} />
        </svg>
      );
    case "boss":
      return (
        <svg viewBox="0 0 36 36" className="h-full w-full" fill="none">
          <path
            d="M6 25L9 11L15 17L18 9L21 17L27 11L30 25H6Z"
            stroke={color}
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path d="M8 29H28" stroke={color} strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case "reaper":
      return (
        <svg viewBox="0 0 36 36" className="h-full w-full" fill="none">
          <path
            d="M18 5C10 9 9 18 11 28L18 24L25 28C27 18 26 9 18 5Z"
            stroke={color}
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path d="M7 14C14 8 24 8 29 13" stroke={color} strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case "warrior":
      return (
        <svg viewBox="0 0 36 36" className="h-full w-full" fill="none">
          <circle cx="18" cy="18" r="11" stroke={color} strokeWidth="1.6" />
          <path d="M18 7V29M12 15L18 24L24 15" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 36 36" className="h-full w-full" fill="none">
          <polygon points="18,4 30,11 30,25 18,32 6,25 6,11" stroke={color} strokeWidth="1.6" />
          <circle cx="18" cy="18" r="4" fill={color} />
        </svg>
      );
  }
}

export function CharacterEmblem({
  slug,
  name,
  logoUrl,
  accent = "#E50914",
  isLeader = false,
  size = "md",
  className,
}: CharacterEmblemProps) {
  const [imgFailed, setImgFailed] = useState(false);

  const dims =
    size === "sm"
      ? "h-8 w-8 p-1.5 rounded-lg"
      : size === "lg"
        ? "h-14 w-14 p-2.5 rounded-2xl"
        : "h-10 w-10 p-2 rounded-xl";

  return (
    <div
      className={cn(
        "relative flex shrink-0 items-center justify-center border backdrop-blur-md transition-transform duration-300",
        dims,
        isLeader
          ? "border-[#F5C542]/60 bg-[#F5C542]/12 shadow-[0_0_24px_rgba(245,197,66,0.28)]"
          : "border-white/15 bg-black/60 shadow-[0_4px_16px_rgba(0,0,0,0.45)]",
        className
      )}
      title={`${name} logo`}
    >
      {logoUrl && !imgFailed ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={logoUrl}
          alt={`${name} emblem`}
          onError={() => setImgFailed(true)}
          className="h-full w-full object-contain"
        />
      ) : (
        <EmblemGlyph slug={slug} color={isLeader ? "#F5C542" : accent} />
      )}
    </div>
  );
}
