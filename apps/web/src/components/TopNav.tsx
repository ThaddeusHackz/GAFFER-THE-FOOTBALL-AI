"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { ArrowUpRight, Menu, ShieldCheck, X } from "lucide-react";

const NAV_ITEMS = [
  { href: "/demo", label: "Pilot Match" },
  { href: "/matches", label: "Matches" },
  { href: "/qa", label: "QA Console" },
  { href: "/agents", label: "19 Agents" },
  { href: "/architecture", label: "Architecture" },
  { href: "/pricing", label: "Pricing" },
];

export function TopNav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="no-print sticky top-0 z-40 border-b border-border bg-canvas/92 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-6">
          <Link href="/" className="group flex items-center gap-2.5">
            <span className="flex h-7 w-7 items-center justify-center rounded border border-border bg-surface transition-colors group-hover:border-brass/70">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <rect x="2" y="4" width="20" height="16" rx="1.5" stroke="#C8963E" strokeWidth="1.5" />
                <line x1="12" y1="4" x2="12" y2="20" stroke="#22C55E" strokeWidth="1.2" strokeOpacity="0.8" />
                <circle cx="12" cy="12" r="2.75" stroke="#F5F1E8" strokeWidth="1.2" />
              </svg>
            </span>
            <div className="flex items-baseline gap-2">
              <span className="font-mono text-sm font-semibold tracking-[0.2em] text-parchment">
                GAFFER
              </span>
              <span className="hidden rounded border border-border bg-surface px-1.5 py-0.5 font-mono text-[10px] text-muted sm:inline-block">
                OS v2.1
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
                      ? "bg-surfaceAlt text-parchment border border-border"
                      : "text-muted hover:text-ink hover:bg-surface/60"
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
            className="inline-flex items-center gap-1.5 rounded-md border border-border bg-surface px-2.5 py-1.5 font-mono text-[11px] text-muted transition-colors hover:border-muted/60 hover:text-ink"
            title="Workspace & Security Status"
          >
            <ShieldCheck className="h-3.5 w-3.5 text-emeraldAccent" />
            <span>RLS:EU</span>
          </Link>
          <a
            href="https://github.com/ThaddeusHackz/GAFFER-THE-FOOTBALL-AI"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 rounded-md border border-border px-3 py-1.5 text-xs font-medium text-muted transition-colors hover:border-muted/60 hover:text-parchment"
          >
            GitHub
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
          <Link
            href="/matches/new"
            className="inline-flex items-center rounded-md bg-parchment px-3.5 py-1.5 text-xs font-semibold text-charcoal transition-colors hover:bg-brass hover:text-charcoal"
          >
            Upload Match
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
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="rounded-md px-3 py-2 text-sm font-medium text-ink hover:bg-surfaceAlt"
              >
                {item.label}
              </Link>
            ))}
            <div className="mt-2 flex items-center gap-2 border-t border-border pt-3">
              <Link
                href="/matches/new"
                onClick={() => setOpen(false)}
                className="flex-1 rounded-md bg-parchment px-3 py-2 text-center text-xs font-semibold text-charcoal"
              >
                Upload Match
              </Link>
              <Link
                href="/settings"
                onClick={() => setOpen(false)}
                className="rounded-md border border-border px-3 py-2 text-xs text-muted"
              >
                Settings
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
