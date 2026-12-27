"use client";

import React, { useEffect, useRef, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";

const SECTION_LINES: Record<string, string> = {
  work: "Featured Work",
  ecosystem: "The AXO Ecosystem",
  gallery: "The Image Gallery",
  lab: "Liquid Glass Lab",
  showroom: "AXO Family Showroom. 18 Characters. One Root.",
  links: "My Links",
  about: "About Wasi Bajwa",
  skills: "Skills and Disciplines",
  contact: "Contact Us",
};

export function SoundGuide() {
  const [enabled, setEnabled] = useState(true);
  const spoken = useRef<Set<string>>(new Set());
  const started = useRef(false);
  const enabledRef = useRef(true);
  enabledRef.current = enabled;

  const speak = (text: string) => {
    if (!enabledRef.current || typeof window === "undefined" || !("speechSynthesis" in window)) return;
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.rate = 1.0;
    u.pitch = 1.15;
    u.volume = 1;
    const voices = window.speechSynthesis.getVoices();
    const deep = voices.find((v) => /female|zira|samantha|aria|jenny|google us english/i.test(v.name)) || voices.find((v) => v.lang.startsWith("en"));
    if (deep) u.voice = deep;
    window.speechSynthesis.speak(u);
  };

  useEffect(() => {
    // Browsers block sound until first tap — intro plays on first touch/click.
    const start = () => {
      if (started.current) return;
      started.current = true;
      speak("The Boogyman presents. Wasi Bajwa.");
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
        if (!next && "speechSynthesis" in window) window.speechSynthesis.cancel();
        if (next) {
          started.current = true;
          window.setTimeout(() => speak("Sound on. The Boogyman presents."), 50);
        }
      }}
      className="fixed bottom-5 left-5 z-[90] flex h-12 w-12 items-center justify-center rounded-full border border-white/15 bg-[#0b0b10]/85 text-white shadow-[0_12px_34px_rgba(0,0,0,0.6)] backdrop-blur-md transition-transform hover:scale-105 active:scale-95"
    >
      {enabled ? <Volume2 className="h-5 w-5 text-[#ff4653]" /> : <VolumeX className="h-5 w-5 text-white/50" />}
    </button>
  );
}
