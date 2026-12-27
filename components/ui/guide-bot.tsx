"use client";

import React, { useEffect, useRef, useState } from "react";
import { MessageCircle, Send, X } from "lucide-react";

interface Msg { from: "bot" | "user"; text: string }

const WHATSAPP = "https://wa.me/923288943410";

const FAQS: { q: string; keys: string[]; a: string }[] = [
  { q: "Wasi kya banata hai?", keys: ["kya banata", "services", "website", "app", "work", "kaam"],
    a: "WASI-BAJWA websites aur Android apps banata hai — 200+ websites aur 150+ apps ban chuki hain. Portfolio, business site, app store, links site, sab kuch." },
  { q: "Price kya hai?", keys: ["price", "rate", "cost", "paisa", "charge", "kitne"],
    a: "Price kaam par depend karti hai. Apna kaam WhatsApp par batao, Wasi khud sahi rate bata dega." },
  { q: "Contact kaise karoon?", keys: ["contact", "whatsapp", "number", "baat", "message"],
    a: "Neeche WhatsApp button dabao, seedha chat khul jayegi. Email: blackvenomsteel@gmail.com" },
  { q: "Characters kya hain?", keys: ["character", "axo", "showroom", "family"],
    a: "AXO Family — 18 original characters, ek hi root THE-AXO se nikle hue. Neeche Showroom section me sab 3D me ghoom rahe hain, kisi par bhi tap karo, uski line aur kahani khul jayegi." },
  { q: "Gallery me kya hai?", keys: ["gallery", "pics", "photos", "tasveer"],
    a: "Dark Gallery me 20 dark attitude pics 3D me tair rahi hain. Drag karke ghumao, kisi pic par tap karo to badi ho jayegi, download bhi kar sakte ho." },
  { q: "Links kahan hain?", keys: ["link", "channel", "group"],
    a: "My Links section me saare official links hain — WhatsApp, CH AZHAN JUTT Links aur THE-AXO Wiki." },
];

const FALLBACK =
  "Ye sawal mere ready jawabon me nahi hai 🌚 WhatsApp par pooch lo, Wasi khud jawab de dega.";

export function GuideBot() {
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([
    { from: "bot", text: "Assalam-o-Alaikum! Main AXO Guide hoon 🌚 WASI-BAJWA ki web par khush aamdeed. Kuch poochna hai to neeche sawal chuno ya likh do." },
  ]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [msgs, typing, open]);

  const answer = (question: string) => {
    setMsgs((m) => [...m, { from: "user", text: question }]);
    setTyping(true);
    const lower = question.toLowerCase();
    const hit = FAQS.find((f) => f.q === question || f.keys.some((k) => lower.includes(k)));
    window.setTimeout(() => {
      setTyping(false);
      setMsgs((m) => [...m, { from: "bot", text: hit ? hit.a : FALLBACK }]);
    }, 650);
  };

  return (
    <>
      <button
        type="button"
        aria-label={open ? "Close guide" : "Open AXO Guide"}
        onClick={() => setOpen((v) => !v)}
        className="fixed bottom-5 right-5 z-[90] flex h-14 w-14 items-center justify-center rounded-full bg-[#E50914] text-white shadow-[0_12px_34px_rgba(229,9,20,0.5)] transition-transform hover:scale-105 active:scale-95"
      >
        {open ? <X className="h-6 w-6" /> : <MessageCircle className="h-6 w-6" />}
        {!open && <span className="absolute -right-0.5 -top-0.5 h-3.5 w-3.5 animate-pulse rounded-full border-2 border-[#050505] bg-emerald-400" />}
      </button>

      {open && (
        <div className="animate-modal-in fixed bottom-24 right-4 z-[90] flex h-[min(520px,72svh)] w-[min(350px,calc(100vw-2rem))] flex-col overflow-hidden rounded-3xl border border-white/12 bg-[#0b0b10]/95 shadow-[0_30px_80px_rgba(0,0,0,0.8)] backdrop-blur-xl">
          <div className="flex items-center gap-3 border-b border-white/10 bg-gradient-to-r from-[#E50914]/25 to-transparent px-4 py-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#E50914] font-display text-sm font-bold text-white">AX</span>
            <div>
              <p className="font-display text-sm font-semibold text-white">AXO Guide</p>
              <p className="text-[11px] text-emerald-400">● Online — users ko guide karta hai</p>
            </div>
          </div>

          <div ref={scrollRef} className="flex-1 space-y-2.5 overflow-y-auto px-3.5 py-3">
            {msgs.map((m, i) => (
              <div key={i} className={m.from === "user" ? "flex justify-end" : "flex justify-start"}>
                <p className={
                  m.from === "user"
                    ? "max-w-[85%] rounded-2xl rounded-br-md bg-[#E50914] px-3.5 py-2.5 text-[13px] leading-relaxed text-white"
                    : "max-w-[85%] rounded-2xl rounded-bl-md border border-white/10 bg-white/[0.06] px-3.5 py-2.5 text-[13px] leading-relaxed text-white/90"
                }>{m.text}</p>
              </div>
            ))}
            {typing && (
              <div className="flex justify-start">
                <p className="rounded-2xl rounded-bl-md border border-white/10 bg-white/[0.06] px-3.5 py-2.5 text-[13px] text-white/60">
                  <span className="animate-pulse">● ● ●</span>
                </p>
              </div>
            )}
          </div>

          <div className="flex flex-wrap gap-1.5 border-t border-white/10 px-3.5 py-2.5">
            {FAQS.map((f) => (
              <button key={f.q} type="button" onClick={() => answer(f.q)}
                className="rounded-full border border-white/15 bg-white/[0.04] px-2.5 py-1 text-[11px] text-white/80 transition-colors hover:border-[#E50914]/60 hover:text-white">
                {f.q}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2 border-t border-white/10 px-3.5 py-3">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => { if (e.key === "Enter" && input.trim()) { answer(input.trim()); setInput(""); } }}
              placeholder="Sawal likho..."
              className="min-w-0 flex-1 rounded-full border border-white/12 bg-white/[0.05] px-3.5 py-2.5 text-[13px] text-white placeholder:text-white/35 focus:border-[#E50914]/60 focus:outline-none"
            />
            <button type="button" aria-label="Send"
              onClick={() => { if (input.trim()) { answer(input.trim()); setInput(""); } }}
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#E50914] text-white active:scale-95">
              <Send className="h-4 w-4" />
            </button>
          </div>

          <a href={WHATSAPP} target="_blank" rel="noreferrer"
            className="block bg-[#25D366]/15 px-4 py-2.5 text-center text-[12px] font-medium text-[#25D366] transition-colors hover:bg-[#25D366]/25">
            WhatsApp par baat karo →
          </a>
        </div>
      )}
    </>
  );
}
