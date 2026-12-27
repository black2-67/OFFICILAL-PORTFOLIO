"use client";

import React, { useEffect } from "react";
import dynamic from "next/dynamic";
import { useRouter } from "next/navigation";
import {
  ArrowDownRight,
  Mail,
  MapPin,
  MessageCircle,
  Lock,
} from "lucide-react";
import Link from "next/link";
import { usePortfolio } from "@/lib/portfolio-context";
import { Navbar } from "./navbar";
import { Hero3DCard } from "./hero-3d-card";
import { StatsStrip } from "./stats-strip";
import { AxoShowroom } from "./axo-showroom";
import { LinksSection } from "./links-section";
import { SkillsSection } from "./skills-section";
import { Reveal } from "./reveal";

function SectionLoader({ label }: { label: string }) {
  return (
    <div className="mx-auto flex h-[420px] max-w-7xl flex-col items-center justify-center rounded-3xl border border-white/8 bg-[#08080c]/70 px-6 text-center">
      <div className="h-8 w-8 animate-spin rounded-full border-2 border-white/15 border-t-[#E50914]" />
      <p className="mt-4 font-mono text-xs uppercase tracking-[0.22em] text-white/45">
        {label}
      </p>
    </div>
  );
}

// Lazy-load heavy WebGL 3D sections so mobile opens instantaneously
const CurvedLensCarousel = dynamic(() => import("./3d-curved-carousel"), {
  ssr: false,
  loading: () => <SectionLoader label="Loading Curved Lens Showcase..." />,
});

const StellarCardGallerySingle = dynamic(() => import("./3d-image-gallery"), {
  ssr: false,
  loading: () => <SectionLoader label="Entering Dark Gallery 3D Space..." />,
});

export function PortfolioHome() {
  const { data } = usePortfolio();
  const router = useRouter();

  // Support opening admin panel via #admin hash on the homepage
  useEffect(() => {
    const checkHash = () => {
      if (window.location.hash === "#admin") {
        router.push("/admin");
      }
    };
    checkHash();
    window.addEventListener("hashchange", checkHash);
    return () => window.removeEventListener("hashchange", checkHash);
  }, [router]);

  const mailtoUrl = data.email.startsWith("mailto:")
    ? data.email
    : `mailto:${data.email}`;

  return (
    <div id="top" className="relative min-h-screen overflow-x-clip bg-[#050505] text-[#f5f5f7]">
      {/* Subtle global noise grain & deep Reflect/Raycast radial atmosphere */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 opacity-[0.35] film-grain"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed -top-48 left-1/4 z-0 h-[560px] w-[560px] rounded-full bg-[#E50914]/[0.11] blur-[150px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed right-0 top-[42%] z-0 h-[520px] w-[520px] rounded-full bg-[#3b0b28]/[0.18] blur-[160px]"
      />

      {/* 1. NAVBAR */}
      <Navbar name={data.name} whatsappUrl={data.whatsappUrl} />

      <main className="relative z-10">
        {/* 2. HERO */}
        <section className="relative mx-auto flex min-h-[100svh] max-w-7xl items-center px-5 pb-16 pt-28 sm:px-8 sm:pt-32 lg:pb-20">
          <div className="grid w-full grid-cols-1 items-center gap-14 lg:grid-cols-12 lg:gap-10">
            {/* Left Copy */}
            <div className="order-2 lg:order-1 lg:col-span-7">
              <div
                className="animate-hero-rise inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5 backdrop-blur-md"
                style={{ animationDelay: "60ms" }}
              >
                <MapPin className="h-3.5 w-3.5 text-[#E50914]" />
                <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-white/75">
                  {data.location}
                </span>
              </div>

              <h1
                className="animate-hero-rise mt-6 font-display text-5xl font-bold leading-[0.96] tracking-[-0.04em] text-white sm:text-7xl xl:text-[5.5rem]"
                style={{ animationDelay: "160ms" }}
              >
                {data.name}
              </h1>

              <p
                className="animate-hero-rise mt-4 font-display text-2xl font-medium tracking-tight text-white/80 sm:text-3xl"
                style={{ animationDelay: "260ms" }}
              >
                {data.title}
              </p>

              <p
                className="animate-hero-rise mt-5 max-w-xl text-sm leading-relaxed text-white/60 sm:text-base"
                style={{ animationDelay: "340ms" }}
              >
                {data.tagline}
              </p>

              {/* Inline quick stats */}
              <div
                className="animate-hero-rise mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-xs uppercase tracking-[0.16em] text-white/65"
                style={{ animationDelay: "420ms" }}
              >
                <span className="text-white">
                  {data.stats[0]?.value}
                  {data.stats[0]?.suffix} {data.stats[0]?.label}
                </span>
                <span className="text-[#E50914]">·</span>
                <span className="text-white">
                  {data.stats[1]?.value}
                  {data.stats[1]?.suffix} {data.stats[1]?.label}
                </span>
              </div>

              {/* Hero CTAs */}
              <div
                className="animate-hero-rise mt-9 flex flex-wrap items-center gap-3.5"
                style={{ animationDelay: "520ms" }}
              >
                <a
                  href="#work"
                  className="inline-flex items-center gap-2 rounded-full bg-[#E50914] px-7 py-3.5 text-sm font-semibold tracking-wide text-white shadow-[0_14px_36px_rgba(229,9,20,0.42)] transition-all hover:bg-[#f21621] hover:shadow-[0_18px_44px_rgba(229,9,20,0.58)] active:scale-95"
                >
                  View Work
                  <ArrowDownRight className="h-4 w-4" />
                </a>

                <a
                  href={data.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-7 py-3.5 text-sm font-semibold tracking-wide text-white backdrop-blur-xl transition-all hover:border-[#E50914]/55 hover:bg-white/[0.08] active:scale-95"
                >
                  <MessageCircle className="h-4 w-4 text-[#E50914]" />
                  WhatsApp Me
                </a>
              </div>
            </div>

            {/* Right 3D Floating Model Card Showcase */}
            <div
              className="order-1 animate-hero-rise lg:order-2 lg:col-span-5"
              style={{ animationDelay: "280ms" }}
            >
              <Hero3DCard
                image={data.heroImage}
                name={data.name}
                location={data.location}
              />
            </div>
          </div>
        </section>


        {/* Animated marquee strip */}
        <div aria-hidden="true" className="relative overflow-hidden border-y border-white/10 bg-white/[0.02] py-4">
          <div className="animate-marquee flex w-max items-center gap-8 whitespace-nowrap font-display text-sm font-semibold uppercase tracking-[0.3em] text-white/50">
            {[0, 1].map((copy) => (
              <span key={copy} className="flex items-center gap-8">
                {["200+ Websites", "150+ Apps", "Dark Gallery", "18 Characters", "One Root", "WASI-BAJWA", "Developer", "Creator"].map((word) => (
                  <span key={word} className="flex items-center gap-8">
                    <span>{word}</span>
                    <span className="h-1.5 w-1.5 rounded-full bg-[#E50914] shadow-[0_0_12px_rgba(229,9,20,0.9)]" />
                  </span>
                ))}
              </span>
            ))}
          </div>
        </div>

        {/* 3. FEATURED WORK — Curved Lens Carousel */}
        <section id="work" className="scroll-mt-24 py-20 sm:py-28">
          <Reveal>
            <CurvedLensCarousel
              label={data.featuredLabel}
              slides={data.featuredSlides.map((s) => ({
                kicker: s.kicker,
                title: s.title,
                caption: s.caption,
                image: s.image,
              }))}
            />
          </Reveal>
        </section>

        {/* 4. STATS STRIP */}
        <Reveal>
          <StatsStrip stats={data.stats} />
        </Reveal>

        {/* 5. DARK GALLERY — 3D Stellar Card Gallery */}
        <section id="gallery" className="scroll-mt-24 py-20 sm:py-28">
          <Reveal>
            <StellarCardGallerySingle items={data.gallery} />
          </Reveal>
        </section>

        {/* 6. AXO FAMILY SHOWROOM */}
        <section id="showroom" className="scroll-mt-24 py-20 sm:py-28">
          <Reveal>
            <AxoShowroom
              title={data.showroomTitle}
              subtitle={data.showroomSubtitle}
              characters={data.characters}
            />
          </Reveal>
        </section>

        {/* 7. MY LINKS */}
        <section id="links" className="scroll-mt-24 py-20 sm:py-28">
          <Reveal>
            <LinksSection links={data.links} />
          </Reveal>
        </section>

        {/* 8. ABOUT */}
        <section id="about" className="scroll-mt-24 py-20 sm:py-24">
          <Reveal>
            <div className="mx-auto max-w-4xl px-5 sm:px-8">
              <div className="glass-panel relative overflow-hidden rounded-[2rem] p-8 sm:p-12">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-[#E50914]/15 blur-3xl"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent"
                />

                <p className="font-mono text-xs uppercase tracking-[0.24em] text-[#E50914]">
                  About
                </p>
                <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                  Built with focus, craft & presence.
                </h2>
                <p className="mt-6 text-base leading-[1.8] text-white/72 sm:text-lg">
                  {data.about}
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-4 border-t border-white/10 pt-6 font-mono text-xs uppercase tracking-[0.18em] text-white/55">
                  <span className="inline-flex items-center gap-2 text-white/80">
                    <MapPin className="h-3.5 w-3.5 text-[#E50914]" />
                    {data.location}
                  </span>
                  <span className="text-white/20">|</span>
                  <span>{data.title}</span>
                </div>
              </div>
            </div>
          </Reveal>
        </section>

        {/* 9. SKILLS */}
        <section id="skills" className="py-16 sm:py-24">
          <Reveal>
            <SkillsSection skills={data.skills} />
          </Reveal>
        </section>

        {/* 10. CONTACT */}
        <section id="contact" className="scroll-mt-24 py-20 sm:py-28">
          <Reveal>
            <div className="mx-auto max-w-4xl px-5 sm:px-8">
              <div className="glass-panel relative overflow-hidden rounded-[2rem] px-6 py-12 text-center sm:px-12 sm:py-16">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute left-1/2 top-0 h-56 w-[80%] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_top,rgba(229,9,20,0.28),transparent_70%)] blur-2xl"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#E50914]/65 to-transparent"
                />

                <p className="relative font-mono text-xs uppercase tracking-[0.24em] text-[#E50914]">
                  Start a Conversation
                </p>
                <h2 className="relative mt-3 font-display text-3xl font-semibold tracking-tight text-white sm:text-5xl">
                  Let&apos;s build something unforgettable.
                </h2>
                <p className="relative mx-auto mt-4 max-w-xl text-sm text-white/60 sm:text-base">
                  Available for custom websites, Android apps, visual branding, and creative collaborations from {data.location}.
                </p>

                <div className="relative mt-8 flex flex-wrap items-center justify-center gap-3.5">
                  <a
                    href={data.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-[#E50914] px-7 py-3.5 text-sm font-semibold text-white shadow-[0_14px_36px_rgba(229,9,20,0.42)] transition-all hover:bg-[#f21621] active:scale-95"
                  >
                    <MessageCircle className="h-4 w-4" />
                    WhatsApp Me
                  </a>

                  <a
                    href={mailtoUrl}
                    className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-7 py-3.5 text-sm font-semibold text-white backdrop-blur-xl transition-all hover:border-white/30 hover:bg-white/[0.08] active:scale-95"
                  >
                    <Mail className="h-4 w-4 text-[#E50914]" />
                    {data.email}
                  </a>
                </div>

                <p className="relative mt-7 inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-white/45">
                  <MapPin className="h-3.5 w-3.5 text-[#E50914]" />
                  {data.location}
                </p>
              </div>
            </div>
          </Reveal>
        </section>
      </main>

      {/* 11. FOOTER */}
      <footer className="relative z-10 border-t border-white/8 bg-[#050505]/90 py-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-5 text-center sm:flex-row sm:px-8 sm:text-left">
          <p className="text-xs tracking-wide text-white/55 sm:text-sm">
            {data.footerText}
          </p>

          <Link
            href="/admin"
            className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-white/40 transition-colors hover:border-[#E50914]/40 hover:text-white/80"
          >
            <Lock className="h-3 w-3" />
            Admin
          </Link>
        </div>
      </footer>
    </div>
  );
}
