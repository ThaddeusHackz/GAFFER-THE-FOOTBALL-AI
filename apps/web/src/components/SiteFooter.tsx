import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="no-print border-t border-border bg-charcoal text-muted">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          <div className="md:col-span-1">
            <div className="flex items-center gap-2">
              <span className="font-mono text-sm font-semibold tracking-[0.2em] text-parchment">
                GAFFER
              </span>
              <span className="rounded border border-border bg-surface px-1.5 py-0.5 font-mono text-[10px] text-brass">
                APACHE-2.0
              </span>
            </div>
            <p className="mt-3 text-xs leading-relaxed text-muted">
              Open-source football intelligence operating system. Deterministic 105&times;68m match
              events, analytical valuation, and evidence-cited backroom reports.
            </p>
            <p className="mt-4 border-l-2 border-brass/70 pl-3 text-xs font-medium text-parchment">
              Made by Thaddeus Tagoe &mdash; Founder of TTECHNOLOGIES
            </p>
          </div>

          <div>
            <h3 className="font-mono text-[11px] font-semibold uppercase tracking-wider text-parchment">
              Operating System
            </h3>
            <ul className="mt-3 space-y-2 text-xs">
              <li><Link href="/demo" className="hover:text-parchment">Pilot Match Explorer (/demo)</Link></li>
              <li><Link href="/matches" className="hover:text-parchment">Match Library (/matches)</Link></li>
              <li><Link href="/matches/new" className="hover:text-parchment">Rights-Attested Upload</Link></li>
              <li><Link href="/qa" className="hover:text-parchment">Analyst QA Console</Link></li>
              <li><Link href="/agents" className="hover:text-parchment">19-Role Backroom Registry</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-mono text-[11px] font-semibold uppercase tracking-wider text-parchment">
              Engineering
            </h3>
            <ul className="mt-3 space-y-2 text-xs">
              <li><Link href="/architecture" className="hover:text-parchment">System Architecture</Link></li>
              <li><Link href="/pricing" className="hover:text-parchment">Plans &amp; Unit Economics</Link></li>
              <li><Link href="/settings" className="hover:text-parchment">Runtime &amp; RLS Status</Link></li>
              <li>
                <a
                  href="https://github.com/ThaddeusHackz/GAFFER-THE-FOOTBALL-AI"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-parchment"
                >
                  GitHub Repository
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-mono text-[11px] font-semibold uppercase tracking-wider text-parchment">
              Governance &amp; Rights
            </h3>
            <ul className="mt-3 space-y-2 text-xs">
              <li><Link href="/legal" className="hover:text-parchment">Compliance &amp; Legal Boundaries</Link></li>
              <li className="font-mono text-[11px] text-emeraldAccent">FEATURE_MEDICAL = false</li>
              <li className="font-mono text-[11px] text-muted">FIFA RSTP Art. 19 U16 Gate: Active</li>
              <li className="font-mono text-[11px] text-muted">EU AI Act Provenance: Enforced</li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-border/80 pt-6 text-[11px] text-muted sm:flex-row sm:items-center">
          <p>
            &copy; 2026 TTECHNOLOGIES &middot; Thaddeus Tagoe. Compatible with club-owned cameras
            (Veo, Pixellot, Spiideo) and open/licensed data feeds.
          </p>
          <p className="font-mono text-[10px] text-muted/80">
            Independent open-source platform &middot; No FIFA/UEFA affiliation &middot; No betting tips
          </p>
        </div>
      </div>
    </footer>
  );
}
