import Link from "next/link";
import { Check } from "lucide-react";

export const metadata = {
  title: "Pricing & Unit Economics — GAFFER OS",
};

const TIERS = [
  {
    name: "Open / Demo",
    price: "$0",
    cadence: "forever",
    desc: "Self-host under Apache-2.0 or explore open-dataset matches immediately.",
    cta: "Launch Pilot Explorer",
    href: "/demo",
    featured: false,
    features: [
      "Full Apache-2.0 source code & migrations",
      "Metrica / StatsBomb Open Data match explorer",
      "Compliant YouTube Demo Mode (0.62 cap)",
      "30/30 Pilot Validation & Red-Team CI harness",
    ],
  },
  {
    name: "Pro Analyst",
    price: "$99",
    cadence: "/ month",
    desc: "For individual analysts, semi-pro coaches, and academy match workflows.",
    cta: "Upload Club Footage",
    href: "/matches/new",
    featured: false,
    features: [
      "Up to 12 club fixed-camera matches / month",
      "6 MVP Core Backroom Agents + Cited PDF Briefs",
      "Analyst QA Console (<2 min/match review)",
      "Cached ElevenLabs 3-min match voice briefs",
    ],
  },
  {
    name: "Club OS",
    price: "$499",
    cadence: "/ month",
    desc: "Complete multi-staff operating system for academies and professional clubs.",
    cta: "Inspect 19-Role OS",
    href: "/agents",
    featured: true,
    features: [
      "Up to 60 matches / month across squads",
      "12 -> 19 Backroom Roles with RBAC & FORCE RLS",
      "64-dim pgvector style similarity & shortlists",
      "Watermarked HLS clips (15-min TTL) & EU residency",
    ],
  },
  {
    name: "Enterprise",
    price: "Custom",
    cadence: "annual",
    desc: "Bring-your-own licensed Opta, Wyscout, SkillCorner, or Catapult feeds.",
    cta: "Review Legal & DPA",
    href: "/legal",
    featured: false,
    features: [
      "Customer-licensed tracking & event adapters",
      "GDPR Art. 9 DPIA & clinician-gated Medical Suite",
      "Dedicated VPC / EU deployment & SOC 2 controls",
      "Custom SLA & multi-club group tenancy",
    ],
  },
];

export default function PricingPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="max-w-2xl">
        <p className="font-mono text-xs uppercase tracking-widest text-brass">
          Transparent Unit Economics
        </p>
        <h1 className="mt-2 font-serif text-4xl font-medium text-parchment">
          Built to run under $2.00 per 90-minute match.
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-muted">
          Hard cost ceilings are enforced in code (`MAX_LLM_COST_PER_MATCH_USD=0.75`, zero-egress
          Cloudflare R2 storage, SHA-256 voice brief caching, and 24-hour Redis research caching).
        </p>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
        {TIERS.map((tier) => (
          <div
            key={tier.name}
            className={`flex flex-col justify-between rounded-xl border p-6 ${
              tier.featured
                ? "border-brass bg-surfaceAlt"
                : "border-border bg-surface"
            }`}
          >
            <div>
              <div className="flex items-center justify-between">
                <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-parchment">
                  {tier.name}
                </h2>
                {tier.featured && (
                  <span className="rounded bg-brass/20 px-2 py-0.5 font-mono text-[10px] text-brass">
                    CLUB STANDARD
                  </span>
                )}
              </div>
              <div className="mt-4 flex items-baseline gap-1">
                <span className="font-serif text-4xl font-medium text-parchment">{tier.price}</span>
                <span className="font-mono text-xs text-muted">{tier.cadence}</span>
              </div>
              <p className="mt-3 text-xs leading-relaxed text-muted">{tier.desc}</p>
              <ul className="mt-5 space-y-2.5 border-t border-border pt-5 text-xs text-ink">
                {tier.features.map((f) => (
                  <li key={f} className="flex items-start gap-2">
                    <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emeraldAccent" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </div>

            <Link
              href={tier.href}
              className={`mt-6 block rounded-md px-4 py-2.5 text-center text-xs font-semibold transition-colors ${
                tier.featured
                  ? "bg-parchment text-charcoal hover:bg-brass"
                  : "border border-border bg-canvas text-parchment hover:border-muted"
              }`}
            >
              {tier.cta}
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
