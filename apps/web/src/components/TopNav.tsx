"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { ArrowUpRight, Menu, ShieldCheck, X } from "lucide-react";

const NAV_ITEMS = [
  { href: "/demo", label: "Review pilot match" },
  { href: "/agents", label: "Backroom staff" },
  { href: "/matches/new", label: "Upload & Train" },
  { href: "/matches", label: "Match Lab" },
  { href: "/qa", label: "QA Console" },
  { href: "/architecture", label: "Architecture" },
];

export function TopNav() {
  const pathname = usePathname();
  const current = NAV_ITEMS.filter(({ href }) => pathname === href || pathname.startsWith(`${href}/`)).sort((a, b) => b.href.length - a.href.length)[0]?.href;
  const [open, setOpen] = useState(false);
  return (
    <header className="no-print sticky top-0 z-40 border-b border-border bg-canvas/90 backdrop-blur-xl">
      <div className="tricolor-bar" aria-hidden="true" />
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-6">
          <Link href="/" className="group flex items-center gap-2.5">
            <img src="/brand/gaffer-logo-animated.svg" alt="GAFFER Crest" width={32} height={32} className="h-8 w-8 transition-transform duration-200 group-hover:scale-105" />
            <span className="font-mono text-sm font-bold tracking-[0.22em] text-ink">GAFFER</span>
          </Link>
          <nav className="hidden items-center gap-1 md:flex" aria-label="Primary">
            {NAV_ITEMS.map((item) => (
              <Link key={item.href} href={item.href} aria-current={current === item.href ? "page" : undefined}
                className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${current === item.href ? "border border-gold/45 bg-surfaceAlt text-ink" : "text-muted hover:bg-surface/70 hover:text-ink"}`}>
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
        <div className="hidden items-center gap-2.5 md:flex">
          <Link href="/settings" className="inline-flex items-center gap-1.5 rounded-md border border-border px-2.5 py-1.5 text-xs text-ink" title="Workspace settings">
            <ShieldCheck className="h-3.5 w-3.5" />Settings
          </Link>
          <a href="https://github.com/ThaddeusHackz/GAFFER-THE-FOOTBALL-AI" target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 rounded-md border border-border px-3 py-1.5 text-xs font-medium text-muted hover:text-ink">GitHub <ArrowUpRight className="h-3.5 w-3.5" /></a>
          <Link href="/matches/new" className="inline-flex items-center rounded-md bg-crimson px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-gold hover:text-canvas">Analyze Footage</Link>
        </div>
        <button type="button" onClick={() => setOpen((v) => !v)} aria-expanded={open} aria-label="Toggle navigation" className="inline-flex items-center justify-center rounded-md border border-border bg-surface p-2 text-muted md:hidden">
          {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </div>
      {open && <nav aria-label="Mobile primary" className="flex flex-col gap-1 border-t border-border bg-surface px-4 py-3 md:hidden">
        {NAV_ITEMS.map((item) => <Link key={item.href} href={item.href} aria-current={current === item.href ? "page" : undefined} onClick={() => setOpen(false)} className={`rounded-md px-3 py-2 text-sm font-medium text-ink ${current === item.href ? "bg-surfaceAlt" : "hover:bg-surfaceAlt"}`}>{item.label}</Link>)}
      </nav>}
    </header>
  );
}
