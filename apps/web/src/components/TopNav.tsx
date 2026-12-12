"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { ArrowUpRight, Menu, ShieldCheck, X } from "lucide-react";

const NAV_ITEMS = [
  { href: "/demo", label: "3D Pilot Match" },
  { href: "/agents", label: "19 AI Agents" },
  { href: "/matches/new", label: "Upload & Train" },
  { href: "/matches", label: "Match Lab" },
  { href: "/qa", label: "QA Console" },
  { href: "/architecture", label: "Architecture" },
];

export function TopNav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="no-print sticky top-0 z-40 border-b border-border bg-canvas/90 backdrop-blur-xl">
      <div className="tricolor-bar" aria-hidden="true" />
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-6">
          <Link href="/" className="group flex items-center gap-2.5">
            <img
              src="/brand/gaffer-logo-animated.svg"
              alt="GAFFER Crest"
              width={32}
              height={32}
              className="h-8 w-8 transition-transform duration-200 group-hover:scale-105"
            />
            <div className="flex items-baseline gap-2">
              <span className="font-mono text-sm font-bold tracking-[0.22em] text-white">
                GAFFER
              </span>
              <span className="hidden rounded border border-gold/40 bg-gold/10 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-gold sm:inline-block">
                AI OS v3.0
              </span>
            </div>
          </Link>

          <nav className="hidden items-center gap-1 md:flex" aria-label="Primary">
            {NAV_ITEMS.map((item) => {
              const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                    active
                      ? "border border-gold/45 bg-surfaceAlt text-white"
                      : "text-muted hover:bg-surface/70 hover:text-white"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="hidden items-center gap-2.5 md:flex">
          <Link
            href="/settings"
            className="inline-flex items-center gap-1.5 rounded-md border border-emeraldAccent/35 bg-pitch/20 px-2.5 py-1.5 font-mono text-[11px] text-emeraldAccent transition-colors hover:border-emeraldAccent"
            title="100% Free Open-Source OS · RLS Enforced"
          >
            <ShieldCheck className="h-3.5 w-3.5" />
            <span>FREE · RLS</span>
          </Link>
          <a
            href="https://github.com/ThaddeusHackz/GAFFER-THE-FOOTBALL-AI"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 rounded-md border border-border px-3 py-1.5 text-xs font-medium text-muted transition-colors hover:border-white/40 hover:text-white"
          >
            GitHub
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
          <Link
            href="/matches/new"
            className="inline-flex items-center rounded-md bg-crimson px-3.5 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-gold hover:text-canvas"
          >
            Analyze Footage
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="inline-flex items-center justify-center rounded-md border border-border bg-surface p-2 text-muted md:hidden"
          aria-label="Toggle navigation"
        >
          {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-border bg-surface px-4 py-3 md:hidden">
          <div className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <Link key={item.href} href={item.href} onClick={() => setOpen(false)} className="rounded-md px-3 py-2 text-sm font-medium text-ink hover:bg-surfaceAlt">
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
