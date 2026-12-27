"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowDown,
  ArrowLeft,
  ArrowUp,
  Database,
  HardDrive,
  Lock,
  LogOut,
  Plus,
  RotateCcw,
  Save,
  Trash2,
} from "lucide-react";
import { img } from "@/lib/images";
import { ADMIN_PASSWORD } from "@/lib/config";
import type {
  LinkIconName,
  PortfolioSettings,
} from "@/lib/portfolio-data";
import { usePortfolio } from "@/lib/portfolio-context";
import { renderLinkIcon } from "./links-section";
import { SmartImage } from "./smart-image";
import { cn } from "@/lib/utils";

type TabId = "profile" | "links" | "work" | "gallery" | "characters";

const ICON_OPTIONS: LinkIconName[] = [
  "MessageCircle",
  "Link2",
  "BookOpen",
  "Mail",
  "Globe",
  "Code2",
  "Smartphone",
  "Sparkles",
  "Shield",
  "Flame",
  "ExternalLink",
];

const SESSION_KEY = "wasi_bajwa_admin_unlocked";

function InputField({
  label,
  value,
  onChange,
  placeholder,
  type = "text",
}: {
  label: string;
  value: string;
  onChange: (val: string) => void;
  placeholder?: string;
  type?: string;
}) {
  return (
    <label className="block space-y-1.5">
      <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/50">
        {label}
      </span>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full rounded-xl border border-white/12 bg-black/50 px-3.5 py-2.5 text-sm text-white placeholder-white/30 outline-none transition-colors focus:border-[#E50914]/70"
      />
    </label>
  );
}

function TextAreaField({
  label,
  value,
  onChange,
  rows = 3,
}: {
  label: string;
  value: string;
  onChange: (val: string) => void;
  rows?: number;
}) {
  return (
    <label className="block space-y-1.5">
      <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/50">
        {label}
      </span>
      <textarea
        rows={rows}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-xl border border-white/12 bg-black/50 px-3.5 py-2.5 text-sm leading-relaxed text-white outline-none transition-colors focus:border-[#E50914]/70"
      />
    </label>
  );
}

export function AdminPanel() {
  const { data, isHydrated, supabaseReady, saveData, resetData, notify } =
    usePortfolio();

  const [unlocked, setUnlocked] = useState(false);
  const [passwordInput, setPasswordInput] = useState("");
  const [authError, setAuthError] = useState("");
  const [tab, setTab] = useState<TabId>("profile");
  const [draftOverride, setDraftOverride] = useState<PortfolioSettings | null>(null);
  const [saving, setSaving] = useState(false);

  const draft = draftOverride ?? data;
  const setDraft = (
    updater: PortfolioSettings | ((prev: PortfolioSettings) => PortfolioSettings)
  ) => {
    setDraftOverride((prev) => {
      const base = prev ?? data;
      return typeof updater === "function" ? updater(base) : updater;
    });
  };

  useEffect(() => {
    try {
      if (window.sessionStorage.getItem(SESSION_KEY) === "1") {
        queueMicrotask(() => setUnlocked(true));
      }
    } catch {
      // Ignore sessionStorage error
    }
  }, []);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (passwordInput === ADMIN_PASSWORD) {
      setUnlocked(true);
      setAuthError("");
      setPasswordInput("");
      try {
        window.sessionStorage.setItem(SESSION_KEY, "1");
      } catch {
        // Ignore
      }
      notify("Admin panel unlocked", "success");
    } else {
      setAuthError("Incorrect password. Check lib/config.ts to set yours.");
    }
  };

  const handleLogout = () => {
    setUnlocked(false);
    try {
      window.sessionStorage.removeItem(SESSION_KEY);
    } catch {
      // Ignore
    }
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      await saveData(draft);
    } finally {
      setSaving(false);
    }
  };

  const handleReset = async () => {
    if (
      typeof window !== "undefined" &&
      !window.confirm("Reset all portfolio settings back to default values?")
    ) {
      return;
    }
    setDraftOverride(null);
    await resetData();
  };

  const moveLink = (index: number, direction: -1 | 1) => {
    const target = index + direction;
    if (target < 0 || target >= draft.links.length) return;
    const nextLinks = [...draft.links];
    const [item] = nextLinks.splice(index, 1);
    nextLinks.splice(target, 0, item);
    setDraft((prev) => ({ ...prev, links: nextLinks }));
  };

  if (!unlocked) {
    return (
      <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#050505] px-5 py-12">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#E50914]/18 blur-[120px]"
        />

        <div className="glass-panel relative z-10 w-full max-w-md rounded-3xl p-8 shadow-[0_32px_90px_rgba(0,0,0,0.8)]">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs text-white/55 transition-colors hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Portfolio
          </Link>

          <div className="mt-6 flex h-12 w-12 items-center justify-center rounded-2xl border border-[#E50914]/40 bg-[#E50914]/15 text-[#E50914]">
            <Lock className="h-5 w-5" />
          </div>

          <h1 className="mt-5 font-display text-2xl font-bold tracking-tight text-white">
            Admin Studio
          </h1>
          <p className="mt-2 text-sm text-white/60">
            Enter your admin password to edit WASI-BAJWA&apos;s links, gallery, profile, and AXO characters.
          </p>

          <form onSubmit={handleLogin} className="mt-6 space-y-4">
            <label className="block space-y-1.5">
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/50">
                Password
              </span>
              <input
                type="password"
                value={passwordInput}
                onChange={(e) => setPasswordInput(e.target.value)}
                placeholder="Enter admin password"
                autoFocus
                className="w-full rounded-xl border border-white/15 bg-black/60 px-4 py-3 text-sm text-white placeholder-white/30 outline-none transition-colors focus:border-[#E50914]"
              />
            </label>

            {authError && (
              <p className="text-xs text-[#ff5c64]">{authError}</p>
            )}

            <button
              type="submit"
              className="w-full rounded-xl bg-[#E50914] px-4 py-3 text-sm font-semibold text-white shadow-[0_12px_32px_rgba(229,9,20,0.35)] transition-all hover:bg-[#f21621] active:scale-[0.98]"
            >
              Unlock Admin Panel
            </button>
          </form>

          <p className="mt-6 rounded-xl border border-white/8 bg-white/[0.02] p-3 text-[11px] leading-relaxed text-white/45">
            Casual in-page password gate. Update{" "}
            <code className="text-white/75">ADMIN_PASSWORD</code> inside{" "}
            <code className="text-white/75">lib/config.ts</code> before publishing.
          </p>
        </div>
      </div>
    );
  }

  const tabs: Array<{ id: TabId; label: string }> = [
    { id: "profile", label: "Profile & Hero" },
    { id: "links", label: `My Links (${draft.links.length})` },
    { id: "work", label: `Featured (${draft.featuredSlides.length})` },
    { id: "gallery", label: `Gallery (${draft.gallery.length})` },
    { id: "characters", label: `AXO (${draft.characters.length})` },
  ];

  return (
    <div className="min-h-screen bg-[#050505] pb-24 text-[#f5f5f7]">
      {/* Sticky Top Header */}
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#050505]/85 backdrop-blur-2xl">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-5 py-4 sm:px-8">
          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/12 bg-white/[0.04] text-white/75 transition-colors hover:text-white"
              aria-label="Back to site"
            >
              <ArrowLeft className="h-4 w-4" />
            </Link>
            <div>
              <h1 className="font-display text-lg font-bold tracking-tight text-white">
                {draft.name} · Admin
              </h1>
              <div className="flex items-center gap-1.5 text-[11px]">
                {supabaseReady ? (
                  <>
                    <Database className="h-3 w-3 text-emerald-400" />
                    <span className="text-emerald-400/90">
                      Supabase Connected (live for everyone)
                    </span>
                  </>
                ) : (
                  <>
                    <HardDrive className="h-3 w-3 text-amber-400" />
                    <span className="text-amber-300/85">
                      Local Mode (device fallback — connect Supabase for everyone)
                    </span>
                  </>
                )}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 rounded-xl border border-white/12 bg-white/[0.04] px-3.5 py-2 text-xs font-medium text-white/75 transition-colors hover:border-white/25 hover:text-white"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset
            </button>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 rounded-xl border border-white/12 bg-white/[0.04] px-3.5 py-2 text-xs font-medium text-white/75 transition-colors hover:border-white/25 hover:text-white"
            >
              <LogOut className="h-3.5 w-3.5" />
              Lock
            </button>
            <button
              type="button"
              onClick={handleSave}
              disabled={saving}
              className="inline-flex items-center gap-2 rounded-xl bg-[#E50914] px-5 py-2 text-xs font-semibold text-white shadow-[0_8px_24px_rgba(229,9,20,0.4)] transition-all hover:bg-[#f21621] disabled:opacity-60 active:scale-95"
            >
              <Save className="h-3.5 w-3.5" />
              {saving ? "Saving..." : "Save Changes"}
            </button>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="mx-auto flex max-w-6xl gap-2 overflow-x-auto px-5 pb-3 sm:px-8">
          {tabs.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id)}
              className={cn(
                "shrink-0 rounded-full border px-4 py-1.5 text-xs font-medium transition-all",
                tab === t.id
                  ? "border-[#E50914]/60 bg-[#E50914]/15 text-white"
                  : "border-white/10 bg-white/[0.02] text-white/55 hover:text-white"
              )}
            >
              {t.label}
            </button>
          ))}
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-5 pt-8 sm:px-8">
        {/* PROFILE & HERO TAB */}
        {tab === "profile" && (
          <div className="space-y-6">
            <section className="glass-panel rounded-3xl p-6 sm:p-8">
              <h2 className="font-display text-xl font-semibold text-white">
                Identity & Contact
              </h2>
              <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <InputField
                  label="Name"
                  value={draft.name}
                  onChange={(v) => setDraft({ ...draft, name: v })}
                />
                <InputField
                  label="Title"
                  value={draft.title}
                  onChange={(v) => setDraft({ ...draft, title: v })}
                />
                <InputField
                  label="Location"
                  value={draft.location}
                  onChange={(v) => setDraft({ ...draft, location: v })}
                />
                <InputField
                  label="Hero Image URL"
                  value={draft.heroImage}
                  onChange={(v) => setDraft({ ...draft, heroImage: v })}
                />
                <InputField
                  label="WhatsApp URL"
                  value={draft.whatsappUrl}
                  onChange={(v) => setDraft({ ...draft, whatsappUrl: v })}
                />
                <InputField
                  label="Email"
                  value={draft.email}
                  onChange={(v) => setDraft({ ...draft, email: v })}
                />
              </div>

              <div className="mt-4 space-y-4">
                <TextAreaField
                  label="Hero Tagline"
                  rows={2}
                  value={draft.tagline}
                  onChange={(v) => setDraft({ ...draft, tagline: v })}
                />
                <TextAreaField
                  label="About Paragraph"
                  rows={4}
                  value={draft.about}
                  onChange={(v) => setDraft({ ...draft, about: v })}
                />
                <InputField
                  label="Footer Credit Text"
                  value={draft.footerText}
                  onChange={(v) => setDraft({ ...draft, footerText: v })}
                />
              </div>
            </section>

            <section className="glass-panel rounded-3xl p-6 sm:p-8">
              <h2 className="font-display text-xl font-semibold text-white">
                Stats Strip
              </h2>
              <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {draft.stats.map((stat, idx) => (
                  <div
                    key={stat.id}
                    className="rounded-2xl border border-white/10 bg-black/35 p-4 space-y-3"
                  >
                    <div className="grid grid-cols-2 gap-3">
                      <InputField
                        label="Number"
                        type="number"
                        value={String(stat.value)}
                        onChange={(v) => {
                          const next = [...draft.stats];
                          next[idx] = { ...stat, value: Number(v) || 0 };
                          setDraft({ ...draft, stats: next });
                        }}
                      />
                      <InputField
                        label="Suffix"
                        value={stat.suffix}
                        onChange={(v) => {
                          const next = [...draft.stats];
                          next[idx] = { ...stat, suffix: v };
                          setDraft({ ...draft, stats: next });
                        }}
                      />
                    </div>
                    <InputField
                      label="Label"
                      value={stat.label}
                      onChange={(v) => {
                        const next = [...draft.stats];
                        next[idx] = { ...stat, label: v };
                        setDraft({ ...draft, stats: next });
                      }}
                    />
                  </div>
                ))}
              </div>
            </section>
          </div>
        )}

        {/* LINKS TAB */}
        {tab === "links" && (
          <section className="glass-panel rounded-3xl p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <h2 className="font-display text-xl font-semibold text-white">
                  My Links Manager
                </h2>
                <p className="mt-1 text-xs text-white/55">
                  Add, edit, delete, or reorder links displayed in the My Links section.
                </p>
              </div>
              <button
                type="button"
                onClick={() =>
                  setDraft({
                    ...draft,
                    links: [
                      ...draft.links,
                      {
                        id: `l-${Date.now()}`,
                        title: "New Link",
                        subtitle: "Short description",
                        url: "https://",
                        icon: "Globe",
                      },
                    ],
                  })
                }
                className="inline-flex items-center gap-1.5 rounded-xl border border-[#E50914]/50 bg-[#E50914]/15 px-4 py-2 text-xs font-semibold text-white hover:bg-[#E50914]"
              >
                <Plus className="h-3.5 w-3.5" />
                Add Link
              </button>
            </div>

            <div className="mt-6 space-y-4">
              {draft.links.map((link, idx) => (
                <div
                  key={link.id}
                  className="rounded-2xl border border-white/10 bg-black/40 p-4"
                >
                  <div className="flex items-center justify-between gap-3 pb-3 border-b border-white/8 mb-4">
                    <div className="flex items-center gap-2.5 text-white">
                      <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#E50914]/15 text-[#E50914]">
                        {renderLinkIcon(link.icon, "h-4 w-4")}
                      </span>
                      <span className="font-display text-sm font-semibold">
                        {link.title || "Untitled Link"}
                      </span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => moveLink(idx, -1)}
                        disabled={idx === 0}
                        className="rounded-lg border border-white/10 p-1.5 text-white/60 hover:text-white disabled:opacity-30"
                        aria-label="Move up"
                      >
                        <ArrowUp className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => moveLink(idx, 1)}
                        disabled={idx === draft.links.length - 1}
                        className="rounded-lg border border-white/10 p-1.5 text-white/60 hover:text-white disabled:opacity-30"
                        aria-label="Move down"
                      >
                        <ArrowDown className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          setDraft({
                            ...draft,
                            links: draft.links.filter((l) => l.id !== link.id),
                          })
                        }
                        className="rounded-lg border border-red-500/30 bg-red-500/10 p-1.5 text-red-400 hover:bg-red-500/20"
                        aria-label="Delete link"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
                    <InputField
                      label="Title"
                      value={link.title}
                      onChange={(v) => {
                        const next = [...draft.links];
                        next[idx] = { ...link, title: v };
                        setDraft({ ...draft, links: next });
                      }}
                    />
                    <InputField
                      label="Subtitle"
                      value={link.subtitle}
                      onChange={(v) => {
                        const next = [...draft.links];
                        next[idx] = { ...link, subtitle: v };
                        setDraft({ ...draft, links: next });
                      }}
                    />
                    <InputField
                      label="URL"
                      value={link.url}
                      onChange={(v) => {
                        const next = [...draft.links];
                        next[idx] = { ...link, url: v };
                        setDraft({ ...draft, links: next });
                      }}
                    />
                    <label className="block space-y-1.5">
                      <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/50">
                        Icon
                      </span>
                      <select
                        value={link.icon}
                        onChange={(e) => {
                          const next = [...draft.links];
                          next[idx] = {
                            ...link,
                            icon: e.target.value as LinkIconName,
                          };
                          setDraft({ ...draft, links: next });
                        }}
                        className="w-full rounded-xl border border-white/12 bg-black/70 px-3 py-2.5 text-sm text-white outline-none focus:border-[#E50914]/70"
                      >
                        {ICON_OPTIONS.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </label>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* FEATURED WORK TAB */}
        {tab === "work" && (
          <section className="glass-panel rounded-3xl p-6 sm:p-8 space-y-5">
            <h2 className="font-display text-xl font-semibold text-white">
              Featured Work Carousel
            </h2>
            <InputField
              label="Section Label"
              value={draft.featuredLabel}
              onChange={(v) => setDraft({ ...draft, featuredLabel: v })}
            />
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {draft.featuredSlides.map((slide, idx) => (
                <div
                  key={slide.id}
                  className="rounded-2xl border border-white/10 bg-black/40 p-4 space-y-3"
                >
                  <div className="h-32 overflow-hidden rounded-xl border border-white/10">
                    <SmartImage
                      src={slide.image}
                      alt={slide.title}
                      title={slide.title}
                    />
                  </div>
                  <InputField
                    label="Category (Kicker)"
                    value={slide.kicker}
                    onChange={(v) => {
                      const next = [...draft.featuredSlides];
                      next[idx] = { ...slide, kicker: v };
                      setDraft({ ...draft, featuredSlides: next });
                    }}
                  />
                  <InputField
                    label="Slide Title"
                    value={slide.title}
                    onChange={(v) => {
                      const next = [...draft.featuredSlides];
                      next[idx] = { ...slide, title: v };
                      setDraft({ ...draft, featuredSlides: next });
                    }}
                  />
                  <InputField
                    label="Image URL"
                    value={slide.image}
                    onChange={(v) => {
                      const next = [...draft.featuredSlides];
                      next[idx] = { ...slide, image: v };
                      setDraft({ ...draft, featuredSlides: next });
                    }}
                  />
                  <TextAreaField
                    label="Caption"
                    rows={2}
                    value={slide.caption}
                    onChange={(v) => {
                      const next = [...draft.featuredSlides];
                      next[idx] = { ...slide, caption: v };
                      setDraft({ ...draft, featuredSlides: next });
                    }}
                  />
                </div>
              ))}
            </div>
          </section>
        )}

        {/* GALLERY TAB */}
        {tab === "gallery" && (
          <section className="glass-panel rounded-3xl p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <h2 className="font-display text-xl font-semibold text-white">
                Dark Gallery Cards
              </h2>
              <button
                type="button"
                onClick={() =>
                  setDraft({
                    ...draft,
                    gallery: [
                      ...draft.gallery,
                      {
                        id: `g-${Date.now()}`,
                        title: "New Artwork",
                        category: "Dark",
                        image: img("/images/gallery/gallery-1.jpg"),
                      },
                    ],
                  })
                }
                className="inline-flex items-center gap-1.5 rounded-xl border border-[#E50914]/50 bg-[#E50914]/15 px-4 py-2 text-xs font-semibold text-white hover:bg-[#E50914]"
              >
                <Plus className="h-3.5 w-3.5" />
                Add Card
              </button>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {draft.gallery.map((item, idx) => (
                <div
                  key={item.id}
                  className="rounded-2xl border border-white/10 bg-black/40 p-3.5 space-y-3"
                >
                  <div className="relative h-36 overflow-hidden rounded-xl border border-white/10">
                    <SmartImage
                      src={item.image}
                      alt={item.title}
                      title={item.title}
                    />
                    <button
                      type="button"
                      onClick={() =>
                        setDraft({
                          ...draft,
                          gallery: draft.gallery.filter((g) => g.id !== item.id),
                        })
                      }
                      aria-label="Delete gallery item"
                      className="absolute right-2 top-2 rounded-lg border border-red-500/40 bg-black/80 p-1.5 text-red-400 hover:bg-red-500/30"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                  <InputField
                    label="Title"
                    value={item.title}
                    onChange={(v) => {
                      const next = [...draft.gallery];
                      next[idx] = { ...item, title: v };
                      setDraft({ ...draft, gallery: next });
                    }}
                  />
                  <InputField
                    label="Category"
                    value={item.category}
                    onChange={(v) => {
                      const next = [...draft.gallery];
                      next[idx] = { ...item, category: v };
                      setDraft({ ...draft, gallery: next });
                    }}
                  />
                  <InputField
                    label="Image URL"
                    value={item.image}
                    onChange={(v) => {
                      const next = [...draft.gallery];
                      next[idx] = { ...item, image: v };
                      setDraft({ ...draft, gallery: next });
                    }}
                  />
                </div>
              ))}
            </div>
          </section>
        )}

        {/* AXO CHARACTERS TAB */}
        {tab === "characters" && (
          <section className="glass-panel rounded-3xl p-6 sm:p-8 space-y-5">
            <h2 className="font-display text-xl font-semibold text-white">
              AXO Family Characters
            </h2>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <InputField
                label="Showroom Title"
                value={draft.showroomTitle}
                onChange={(v) => setDraft({ ...draft, showroomTitle: v })}
              />
              <InputField
                label="Showroom Subtitle"
                value={draft.showroomSubtitle}
                onChange={(v) => setDraft({ ...draft, showroomSubtitle: v })}
              />
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {draft.characters.map((char, idx) => (
                <div
                  key={char.id}
                  className={cn(
                    "rounded-2xl border bg-black/40 p-4 space-y-3",
                    char.isLeader
                      ? "border-[#F5C542]/45"
                      : "border-white/10"
                  )}
                >
                  <div className="flex items-center gap-3">
                    <div className="h-14 w-12 shrink-0 overflow-hidden rounded-xl border border-white/12">
                      <SmartImage
                        src={char.image}
                        alt={char.name}
                        title={char.name}
                        imgClassName="object-cover object-top"
                      />
                    </div>
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/45">
                        #{String(char.number).padStart(2, "0")}
                      </p>
                      <h3
                        className={cn(
                          "font-display text-base font-bold",
                          char.isLeader ? "text-[#F5C542]" : "text-white"
                        )}
                      >
                        {char.name}
                      </h3>
                    </div>
                  </div>
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <InputField
                      label="Name"
                      value={char.name}
                      onChange={(v) => {
                        const next = [...draft.characters];
                        next[idx] = { ...char, name: v };
                        setDraft({ ...draft, characters: next });
                      }}
                    />
                    <InputField
                      label="Title"
                      value={char.title}
                      onChange={(v) => {
                        const next = [...draft.characters];
                        next[idx] = { ...char, title: v };
                        setDraft({ ...draft, characters: next });
                      }}
                    />
                  </div>
                  <InputField
                    label="Signature Line"
                    value={char.line}
                    onChange={(v) => {
                      const next = [...draft.characters];
                      next[idx] = { ...char, line: v };
                      setDraft({ ...draft, characters: next });
                    }}
                  />
                  <TextAreaField
                    label="Story Intro (2 lines)"
                    rows={2}
                    value={char.story}
                    onChange={(v) => {
                      const next = [...draft.characters];
                      next[idx] = { ...char, story: v };
                      setDraft({ ...draft, characters: next });
                    }}
                  />
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <InputField
                      label="Outfit Image URL"
                      value={char.image}
                      onChange={(v) => {
                        const next = [...draft.characters];
                        next[idx] = { ...char, image: v };
                        setDraft({ ...draft, characters: next });
                      }}
                    />
                    <InputField
                      label="Logo Image URL (optional)"
                      value={char.logoUrl || ""}
                      placeholder="/images/characters/logos/..."
                      onChange={(v) => {
                        const next = [...draft.characters];
                        next[idx] = { ...char, logoUrl: v };
                        setDraft({ ...draft, characters: next });
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}
      </main>
    </div>
  );
}
