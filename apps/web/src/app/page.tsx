import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Cpu,
  Database,
  FileCheck2,
  Lock,
  ShieldCheck,
  Terminal,
} from "lucide-react";
import { TacticalPitch3D } from "@/components/TacticalPitch3D";
import { agentsRegistry, pilotBundle } from "@/lib/pilot";

const PIPELINE_STAGES = [
  {
    index: "01",
    title: "Rights-Attested Media Ingest",
    runtime: "Cloudflare R2 EU · FFmpeg · Groq Whisper",
    detail:
      "Every club camera upload (Veo, Pixellot, Spiideo) requires a signed rights_attestation before presigned PUT issuance. Generates 720p/25fps proxies, full-match hover sprites, and chunked commentary transcripts.",
  },
  {
    index: "02",
    title: "14-Stage Optical Perception",
    runtime: "Modal / RunPod GPU · TVCalib · YOLO11-x · ByteTrack",
    detail:
      "Shot classification, pitch homography calibration onto a 105×68m coordinate grid, player & high-resolution ball tracking, kit clustering, and normalized events.v1 extraction.",
  },
  {
    index: "03",
    title: "Deterministic Football Math",
    runtime: "Python · LightGBM xG · 12×8 xT · VAEP · pgvector",
    detail:
      "Computer vision measures and deterministic code computes. xG, Expected Threat, PPDA, Field Tilt, Pass Networks, and 64-dim player style vectors are calculated reproducibly — never guessed by a language model.",
  },
  {
    index: "04",
    title: "19-Role Cited Backroom OS",
    runtime: "Default-Deny ToolGateway · Citation & QA Confidence Gates",
    detail:
      "Six MVP core specialists (scaling to 19 club roles) interpret verified tool outputs only. Every claim carries [E:], [M:], or [C:] provenance; events below 0.70 confidence are routed to Analyst QA.",
  },
];

export default function HomePage() {
  const home = pilotBundle.metrics.teams.tm_pilot_home;
  const away = pilotBundle.metrics.teams.tm_pilot_away;
  const mvpAgents = agentsRegistry.agents.filter((a) => a.mvp_core);

  return (
    <div className="bg-canvas text-ink">
      <section className="relative border-b border-border bg-grid-architectural">
        <div className="mx-auto max-w-7xl px-4 pb-16 pt-12 sm:px-6 lg:px-8 lg:pb-24 lg:pt-16">
          <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <div className="inline-flex items-center gap-2 rounded border border-border bg-surface/90 px-3 py-1 font-mono text-[11px] text-muted">
                <span className="h-1.5 w-1.5 rounded-full bg-emeraldAccent" />
                <span>OPEN-SOURCE FOOTBALL INTELLIGENCE OS</span>
                <span className="text-border">|</span>
                <span className="text-brass">APACHE-2.0</span>
              </div>

              <h1 className="mt-5 font-serif text-4xl font-medium leading-[1.08] tracking-tight text-parchment sm:text-5xl lg:text-6xl">
                The backroom operating system for football clubs.
              </h1>

              <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
                Turn club camera footage and licensed match data into calibrated{" "}
                <span className="font-mono text-parchment">105&times;68m</span> events,
                reproducible xG/xT/PPDA analytics, and evidence-cited match plans.{" "}
                <span className="text-ink">Zero unverified claims. Zero black-box numbers.</span>
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <Link
                  href="/demo"
                  className="inline-flex items-center gap-2 rounded-md bg-parchment px-5 py-2.5 text-sm font-semibold text-charcoal transition-colors hover:bg-brass"
                >
                  Open Live Pilot Match
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/matches/new"
                  className="inline-flex items-center gap-2 rounded-md border border-border bg-surface px-5 py-2.5 text-sm font-medium text-parchment transition-colors hover:border-muted"
                >
                  Upload Club Footage
                </Link>
                <a
                  href="https://github.com/ThaddeusHackz/GAFFER-THE-FOOTBALL-AI"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-md border border-border/70 px-4 py-2.5 font-mono text-xs text-muted transition-colors hover:border-muted hover:text-parchment"
                >
                  <Terminal className="h-3.5 w-3.5" />
                  ThaddeusHackz/GAFFER-THE-FOOTBALL-AI
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-4">
              <div className="rounded-lg border border-border bg-charcoal/95 p-4 font-mono text-xs">
                <div className="flex items-center justify-between border-b border-border pb-2.5 text-[10px] uppercase tracking-wider text-muted">
                  <span>FOUNDER &amp; STEWARDSHIP</span>
                  <span className="text-brass">TTECHNOLOGIES</span>
                </div>
                <p className="mt-3 font-sans text-sm font-medium text-parchment">
                  Made by Thaddeus Tagoe
                </p>
                <p className="mt-0.5 text-[11px] text-muted">
                  Founder of TTECHNOLOGIES
                </p>
                <div className="mt-3 grid grid-cols-2 gap-2 border-t border-border pt-3 text-[11px]">
                  <div>
                    <span className="block text-[10px] text-muted">PILOT BENCHMARK</span>
                    <span className="text-emeraldAccent">30 / 30 PASS</span>
                  </div>
                  <div>
                    <span className="block text-[10px] text-muted">RED-TEAM SUITE</span>
                    <span className="text-emeraldAccent">11 / 11 PASS</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-10">
            <TacticalPitch3D initialMode="shots" />
          </div>

          <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {[
              { label: "PILOT EVENTS", value: pilotBundle.totalEventCount.toLocaleString(), sub: "Metrica Sample #2" },
              { label: "HOME / AWAY xG", value: `${home.xg} / ${away.xg}`, sub: "Deterministic LightGBM" },
              { label: "PPDA PRESSING", value: `${home.ppda} / ${away.ppda}`, sub: "Field Tilt 56.6%" },
              { label: "CITATION COVERAGE", value: "100%", sub: "19 / 19 claims verified" },
              { label: "POSTGRES RLS", value: "49 Tables", sub: "FORCE RLS · EU-Central" },
              { label: "MEDICAL GATE", value: "Fail-Closed", sub: "FEATURE_MEDICAL=false" },
            ].map((stat) => (
              <div
                key={stat.label}
                className="rounded-lg border border-border bg-surface/90 px-3.5 py-3"
              >
                <span className="block font-mono text-[10px] uppercase tracking-wider text-muted">
                  {stat.label}
                </span>
                <span className="mt-1 block font-mono text-lg font-semibold text-parchment">
                  {stat.value}
                </span>
                <span className="mt-0.5 block text-[11px] text-muted">{stat.sub}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-border bg-charcoal/50 py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="font-mono text-xs uppercase tracking-widest text-brass">
              Architectural Discipline
            </p>
            <h2 className="mt-2 font-serif text-3xl font-medium text-parchment sm:text-4xl">
              Computer vision measures. Math computes. Backroom agents interpret.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
              Sending 90 minutes of match video directly to a language model guarantees fabricated
              pass counts and hallucinated tactical narratives. GAFFER enforces a strict four-layer
              separation of concerns backed by contract tests on every commit.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
            {PIPELINE_STAGES.map((stage) => (
              <div
                key={stage.index}
                className="flex flex-col justify-between rounded-lg border border-border bg-surface p-5"
              >
                <div>
                  <div className="flex items-center justify-between font-mono text-xs">
                    <span className="text-brass">{stage.index}</span>
                    <span className="rounded border border-border bg-canvas px-2 py-0.5 text-[10px] text-muted">
                      CONTRACTED
                    </span>
                  </div>
                  <h3 className="mt-4 text-base font-semibold text-parchment">
                    {stage.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-muted">{stage.detail}</p>
                </div>
                <p className="mt-5 border-t border-border/80 pt-3 font-mono text-[10px] text-muted">
                  {stage.runtime}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-border py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-emeraldAccent">
                Backroom Workforce &middot; 6 MVP Core / 19 Total Roles
              </p>
              <h2 className="mt-2 font-serif text-3xl font-medium text-parchment">
                Modeled on a Champions League technical staff.
              </h2>
            </div>
            <Link
              href="/agents"
              className="inline-flex items-center gap-1.5 font-mono text-xs text-parchment hover:text-brass"
            >
              Inspect all 19 roles &amp; default-deny tool matrix
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {mvpAgents.map((agent) => (
              <div
                key={agent.id}
                className="rounded-lg border border-border bg-surface p-5 transition-colors hover:border-muted/60"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] font-semibold text-parchment">
                    {agent.name}
                  </span>
                  <span className="rounded border border-emeraldAccent/30 bg-emeraldAccent/10 px-2 py-0.5 font-mono text-[10px] text-emeraldAccent">
                    {agent.autonomy}
                  </span>
                </div>
                <p className="mt-2.5 text-xs leading-relaxed text-muted">{agent.mission}</p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {agent.tools.slice(0, 4).map((t) => (
                    <span
                      key={t}
                      className="rounded border border-border bg-canvas px-2 py-0.5 font-mono text-[10px] text-muted"
                    >
                      {t}
                    </span>
                  ))}
                </div>
                <div className="mt-4 flex items-center justify-between border-t border-border/70 pt-3 font-mono text-[10px] text-muted">
                  <span>Model: {agent.model}</span>
                  <span>Approver: {agent.approver}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-border bg-charcoal/70 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            <div className="rounded-lg border border-border bg-surface p-6">
              <div className="flex items-center gap-2 font-mono text-xs text-emeraldAccent">
                <ShieldCheck className="h-4 w-4" />
                <span>ZERO TRACEABILITY = ZERO CLAIM</span>
              </div>
              <h3 className="mt-3 text-base font-semibold text-parchment">
                Click any number to inspect raw coordinates &amp; video windows.
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-muted">
                Claims lacking verifiable `[E:]`, `[M:]`, `[C:]`, or `[S:]` tags fail validation.
                Events under `0.70` confidence are blocked from coach reports and queued for analyst QA.
              </p>
              <Link
                href="/qa"
                className="mt-4 inline-flex items-center gap-1 font-mono text-xs text-parchment hover:text-brass"
              >
                Open Analyst QA Console <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            <div className="rounded-lg border border-border bg-surface p-6">
              <div className="flex items-center gap-2 font-mono text-xs text-brass">
                <Lock className="h-4 w-4" />
                <span>FAIL-CLOSED REGULATORY GATES</span>
              </div>
              <h3 className="mt-3 text-base font-semibold text-parchment">
                GDPR Art. 9 Medical Lock &amp; FIFA RSTP Art. 19 U16 Protection.
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-muted">
                Medical tools return HTTP 403 while `FEATURE_MEDICAL=false`. U16 scouting queries are
                refused without verified guardian consent. PostgreSQL `FORCE ROW LEVEL SECURITY` isolates every club.
              </p>
              <Link
                href="/agents"
                className="mt-4 inline-flex items-center gap-1 font-mono text-xs text-parchment hover:text-brass"
              >
                Test Live Policy Gateway <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            <div className="rounded-lg border border-border bg-surface p-6">
              <div className="flex items-center gap-2 font-mono text-xs text-cobalt">
                <FileCheck2 className="h-4 w-4" />
                <span>CLUB-OWNED &amp; LICENSED RIGHTS ONLY</span>
              </div>
              <h3 className="mt-3 text-base font-semibold text-parchment">
                Zero broadcast scraping. Built for Veo, Pixellot, Spiideo &amp; open feeds.
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-muted">
                Every upload requires signed rights attestation before presigned R2 URL issuance.
                YouTube Demo Mode is explicitly capped at `0.62` confidence with optical tracking disabled.
              </p>
              <Link
                href="/matches/new"
                className="mt-4 inline-flex items-center gap-1 font-mono text-xs text-parchment hover:text-brass"
              >
                Inspect Upload Rights Gate <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-6 rounded-xl border border-border bg-surface p-8 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] text-muted">
                <span className="inline-flex items-center gap-1"><Cpu className="h-3.5 w-3.5 text-brass" /> Vercel Next.js 15 OS</span>
                <span className="inline-flex items-center gap-1"><Database className="h-3.5 w-3.5 text-emeraldAccent" /> Supabase EU + pgvector</span>
                <span className="inline-flex items-center gap-1"><CheckCircle2 className="h-3.5 w-3.5 text-cobalt" /> Render FastAPI &amp; Workers</span>
              </div>
              <h2 className="mt-3 font-serif text-2xl font-medium text-parchment sm:text-3xl">
                Inspect a complete 90-minute cited match report right now — no login required.
              </h2>
              <p className="mt-2 text-sm text-muted">
                Explore Metrica Sports Sample Game 2 (`Home 3–2 Away`) across 1,941 normalized events,
                interactive 2D/3D pitch maps, keyboard timeline controls, and clickable Evidence Drawers.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/demo"
                className="inline-flex items-center gap-2 rounded-md bg-parchment px-5 py-2.5 text-sm font-semibold text-charcoal hover:bg-brass"
              >
                Launch Pilot Explorer
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/architecture"
                className="inline-flex items-center gap-2 rounded-md border border-border bg-canvas px-4 py-2.5 text-sm font-medium text-ink hover:border-muted"
              >
                Read Architecture
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
