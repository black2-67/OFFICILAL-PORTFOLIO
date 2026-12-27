"use client";

import React, { useEffect, useRef, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";
import { VOICES } from "@/lib/voices";

const SECTION_LINES: Record<string, string> = {
  work: "work",
  ecosystem: "ecosystem",
  gallery: "gallery",
  lab: "lab",
  showroom: "showroom",
  links: "links",
  about: "about",
  skills: "skills",
  contact: "contact",
};

export function SoundGuide() {
  const [enabled, setEnabled] = useState(true);
  const spoken = useRef<Set<string>>(new Set());
  const started = useRef(false);
  const enabledRef = useRef(true);
  enabledRef.current = enabled;

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const speak = (key: string) => {
    if (!enabledRef.current || typeof window === "undefined") return;
    const src = VOICES[key];
    if (!src) return;
    audioRef.current?.pause();
    const audio = new Audio(src);
    audioRef.current = audio;
    void audio.play().catch(() => {});
  };

  useEffect(() => {
    // Browsers block sound until first tap — intro plays on first touch/click.
    const start = () => {
      if (started.current) return;
      started.current = true;
      speak("intro");
      window.removeEventListener("pointerdown", start);
    };
    window.addEventListener("pointerdown", start);

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting || !started.current) continue;
          const id = entry.target.id;
          if (!id || spoken.current.has(id) || !SECTION_LINES[id]) continue;
          spoken.current.add(id);
          speak(SECTION_LINES[id]);
        }
      },
      { threshold: 0.35 }
    );
    const timer = window.setTimeout(() => {
      Object.keys(SECTION_LINES).forEach((id) => {
        const el = document.getElementById(id);
        if (el) observer.observe(el);
      });
    }, 600);

    return () => {
      window.removeEventListener("pointerdown", start);
      window.clearTimeout(timer);
      observer.disconnect();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <button
      type="button"
      aria-label={enabled ? "Sound off" : "Sound on"}
      onClick={() => {
        const next = !enabled;
        setEnabled(next);
        if (!next) audioRef.current?.pause();
        if (next) {
          started.current = true;
          window.setTimeout(() => speak("intro"), 50);
        }
      }}
      className="fixed bottom-5 left-5 z-[90] flex h-12 w-12 items-center justify-center rounded-full border border-white/15 bg-[#0b0b10]/85 text-white shadow-[0_12px_34px_rgba(0,0,0,0.6)] backdrop-blur-md transition-transform hover:scale-105 active:scale-95"
    >
      {enabled ? <Volume2 className="h-5 w-5 text-[#ff4653]" /> : <VolumeX className="h-5 w-5 text-white/50" />}
    </button>
  );
}
