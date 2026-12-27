"use client";

import React from "react";
import {
  ArrowUpRight,
  BookOpen,
  Code2,
  ExternalLink,
  Flame,
  Globe,
  Link2,
  Mail,
  MessageCircle,
  Shield,
  Smartphone,
  Sparkles,
} from "lucide-react";
import type { LinkIconName, PortfolioLink } from "@/lib/portfolio-data";

export function renderLinkIcon(icon: LinkIconName, className = "h-5 w-5") {
  switch (icon) {
    case "MessageCircle":
      return <MessageCircle className={className} />;
    case "Link2":
      return <Link2 className={className} />;
    case "BookOpen":
      return <BookOpen className={className} />;
    case "Mail":
      return <Mail className={className} />;
    case "Globe":
      return <Globe className={className} />;
    case "Code2":
      return <Code2 className={className} />;
    case "Smartphone":
      return <Smartphone className={className} />;
    case "Sparkles":
      return <Sparkles className={className} />;
    case "Shield":
      return <Shield className={className} />;
    case "Flame":
      return <Flame className={className} />;
    default:
      return <ExternalLink className={className} />;
  }
}

export function LinksSection({ links }: { links: PortfolioLink[] }) {
  return (
    <div className="mx-auto max-w-4xl px-5 sm:px-8">
      <div className="text-center">
        <p className="font-mono text-xs uppercase tracking-[0.24em] text-[#E50914]">
          Direct Channels
        </p>
        <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-5xl">
          My Links
        </h2>
        <p className="mx-auto mt-3 max-w-lg text-sm text-white/60 sm:text-base">
          Connect directly, explore projects, or step deeper into the AXO universe.
        </p>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2">
        {links.map((item) => {
          const isExternal = item.url.startsWith("http");
          return (
            <a
              key={item.id}
              href={item.url}
              target={isExternal ? "_blank" : undefined}
              rel={isExternal ? "noopener noreferrer" : undefined}
              className="glass-panel glass-panel-hover group flex items-center gap-4 rounded-2xl p-5 active:scale-[0.985]"
            >
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-white/12 bg-white/[0.04] text-[#E50914] transition-all duration-300 group-hover:border-[#E50914]/50 group-hover:bg-[#E50914]/15 group-hover:shadow-[0_0_24px_rgba(229,9,20,0.3)]">
                {renderLinkIcon(item.icon, "h-5 w-5")}
              </span>

              <div className="min-w-0 flex-1">
                <h3 className="truncate font-display text-base font-semibold tracking-tight text-white">
                  {item.title}
                </h3>
                <p className="mt-0.5 truncate text-xs text-white/55 sm:text-sm">
                  {item.subtitle}
                </p>
              </div>

              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-white/60 transition-all duration-300 group-hover:border-[#E50914]/40 group-hover:bg-[#E50914]/15 group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                <ArrowUpRight className="h-4 w-4" />
              </span>
            </a>
          );
        })}
      </div>
    </div>
  );
}
