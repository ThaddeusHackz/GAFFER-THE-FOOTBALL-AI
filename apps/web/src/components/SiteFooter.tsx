import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="no-print border-t border-border bg-charcoal text-muted">
      <div className="tricolor-bar" aria-hidden="true" />
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          <div className="md:col-span-1">
            <div className="flex items-center gap-2.5">
              <img src="/brand/gaffer-logo-animated.svg" alt="GAFFER Crest" width={28} height={28} />
              <span className="font-mono text-sm font-bold tracking-[0.2em] text-white">GAFFER</span>
              <span className="rounded border border-gold/40 bg-gold/10 px-1.5 py-0.5 font-mono text-[10px] text-gold">FREE OSS</span>
            </div>
            <p className="mt-3 text-xs leading-relaxed text-muted">
              Next-generation open-source football intelligence operating system. Match film &amp; club records in, deterministic 105x68m telemetry and 19-agent cited tactical plans out.
            </p>
            <p className="mt-4 border-l-2 border-crimson pl-3 text-xs font-medium text-white">
              Built by Thaddeus Tagoe · Founder of TTECHNOLOGIES
            </p>
          </div>

          <div>
            <h3 className="font-mono text-[11px] font-semibold uppercase tracking-wider text-gold">Operating System</h3>
            <ul className="mt-3 space-y-2 text-xs">
              <li><Link href="/demo" className="hover:text-white">3D Pilot Match Explorer</Link></li>
              <li><Link href="/agents" className="hover:text-white">19 Dedicated AI Agent Rooms</Link></li>
              <li><Link href="/matches/new" className="hover:text-white">Upload Film, Records &amp; Screenshots</Link></li>
              <li><Link href="/matches" className="hover:text-white">Match Library</Link></li>
              <li><Link href="/qa" className="hover:text-white">Analyst QA Console</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-mono text-[11px] font-semibold uppercase tracking-wider text-emeraldAccent">Engineering</h3>
            <ul className="mt-3 space-y-2 text-xs">
              <li><Link href="/architecture" className="hover:text-white">System Architecture</Link></li>
              <li><Link href="/settings" className="hover:text-white">Runtime &amp; RLS Status</Link></li>
              <li>
                <a href="https://github.com/ThaddeusHackz/GAFFER-THE-FOOTBALL-AI" target="_blank" rel="noreferrer" className="hover:text-white">
                  GitHub Repository (Apache-2.0)
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-mono text-[11px] font-semibold uppercase tracking-wider text-crimson">Governance &amp; Ethics</h3>
            <ul className="mt-3 space-y-2 text-xs">
              <li><Link href="/legal" className="hover:text-white">Compliance &amp; Legal Boundaries</Link></li>
              <li className="font-mono text-[11px] text-emeraldAccent">100% Free · Zero Pricing Tiers</li>
              <li className="font-mono text-[11px] text-muted">FEATURE_MEDICAL = false (fail-closed)</li>
              <li className="font-mono text-[11px] text-muted">FIFA RSTP Art. 19 U16 Gate: Active</li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-border/80 pt-6 text-[11px] text-muted sm:flex-row sm:items-center">
          <p>&copy; 2026 TTECHNOLOGIES · Thaddeus Tagoe. Compatible with club-owned cameras (Veo, Pixellot, Spiideo) and open/licensed data feeds.</p>
          <p className="font-mono text-[10px] text-muted/80">Independent open-source platform · No FIFA/UEFA affiliation · No betting tips</p>
        </div>
      </div>
    </footer>
  );
}
