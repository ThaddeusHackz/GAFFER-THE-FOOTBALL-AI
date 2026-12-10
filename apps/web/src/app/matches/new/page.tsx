"use client";

import { useState } from "react";
import Link from "next/link";
import { AlertTriangle, CheckCircle2, Lock, ShieldCheck, Upload } from "lucide-react";

const SOURCES = [
  { id: "club_camera", label: "Club-Owned Camera (Veo / Pixellot / Spiideo)", cap: "1.00 (Full 14-Stage CV)" },
  { id: "user_owned", label: "User-Owned Match Recording", cap: "1.00 (Full 14-Stage CV)" },
  { id: "licensed_feed", label: "Licensed Provider Feed (Club Contract)", cap: "1.00 (Provider + Video)" },
  { id: "open_dataset", label: "Open Dataset (Metrica / StatsBomb Open)", cap: "1.00 (Deterministic Analytics)" },
  { id: "host_club_loan_share", label: "Host Club Loan Share (Active Loan Agreement)", cap: "1.00 (Watermarked HLS)" },
  { id: "youtube_demo", label: "Compliant YouTube Demo Mode", cap: "0.62 Cap · No Optical CV" },
];

const PIPELINE_STAGES = [
  "1. Rights Attestation & R2 Presigned PUT",
  "2. FFmpeg 720p/25fps Proxy & Full-Match Hover Sprites",
  "3. Groq Whisper Large v3 Turbo Commentary STT",
  "4. Scoreboard Clock & Period OCR Alignment",
  "5. 14-Stage GPU Perception (TVCalib · YOLO11-x · ByteTrack)",
  "6. Deterministic Analytics Engine (xG · 12×8 xT · PPDA · Field Tilt)",
  "7. 6 MVP Core Agents + Citation & Confidence Validators",
];

export default function NewMatchPage() {
  const [matchTitle, setMatchTitle] = useState("Academy XI vs Rival Rovers (Fixed Wide)");
  const [filename, setFilename] = useState("match_2026_12_10_veo_wide.mp4");
  const [sourceType, setSourceType] = useState("club_camera");
  const [licenceRef, setLicenceRef] = useState("CLUB-CAM-VEO-2026");
  const [attested, setAttested] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<Record<string, unknown> | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    setResult(null);
    try {
      const res = await fetch("/api/uploads/presign", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          match_title: matchTitle,
          filename,
          source_type: sourceType,
          licence_ref: licenceRef,
          attested,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(`${res.status} ${data.title || "ERROR"}: ${data.detail}`);
      } else {
        setResult(data);
      }
    } catch {
      setError("Network error while calling /api/uploads/presign.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="border-b border-border pb-6">
        <p className="font-mono text-xs uppercase tracking-widest text-brass">
          Ingest &amp; Media Rights Gate
        </p>
        <h1 className="mt-1 font-serif text-3xl font-medium text-parchment">
          Upload Match Footage
        </h1>
        <p className="mt-1.5 text-sm text-muted">
          GAFFER refuses to issue presigned Cloudflare R2 URLs or dispatch workers until a signed{" "}
          <span className="font-mono text-ink">rights_attestation</span> is recorded.
        </p>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
        <form
          onSubmit={handleSubmit}
          className="space-y-5 rounded-xl border border-border bg-surface p-6 lg:col-span-7"
        >
          <div>
            <label className="block font-mono text-[11px] uppercase tracking-wider text-muted">
              Match Title
            </label>
            <input
              type="text"
              value={matchTitle}
              onChange={(e) => setMatchTitle(e.target.value)}
              className="mt-1.5 w-full rounded-md border border-border bg-canvas px-3 py-2 text-sm text-parchment focus:border-brass focus:outline-none"
              required
            />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="block font-mono text-[11px] uppercase tracking-wider text-muted">
                Source Filename
              </label>
              <input
                type="text"
                value={filename}
                onChange={(e) => setFilename(e.target.value)}
                className="mt-1.5 w-full rounded-md border border-border bg-canvas px-3 py-2 font-mono text-xs text-parchment focus:border-brass focus:outline-none"
                required
              />
            </div>
            <div>
              <label className="block font-mono text-[11px] uppercase tracking-wider text-muted">
                Licence / Camera Reference
              </label>
              <input
                type="text"
                value={licenceRef}
                onChange={(e) => setLicenceRef(e.target.value)}
                className="mt-1.5 w-full rounded-md border border-border bg-canvas px-3 py-2 font-mono text-xs text-parchment focus:border-brass focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block font-mono text-[11px] uppercase tracking-wider text-muted">
              Rights Source Type
            </label>
            <div className="mt-2 space-y-2">
              {SOURCES.map((src) => (
                <label
                  key={src.id}
                  className={`flex cursor-pointer items-center justify-between rounded-md border px-3 py-2.5 text-xs transition-colors ${
                    sourceType === src.id
                      ? "border-brass bg-surfaceAlt text-parchment"
                      : "border-border bg-canvas text-muted hover:text-ink"
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    <input
                      type="radio"
                      name="sourceType"
                      value={src.id}
                      checked={sourceType === src.id}
                      onChange={() => setSourceType(src.id)}
                      className="accent-brass"
                    />
                    <span>{src.label}</span>
                  </span>
                  <span className="font-mono text-[10px] text-brass">{src.cap}</span>
                </label>
              ))}
            </div>
          </div>

          {sourceType === "youtube_demo" && (
            <div className="rounded-md border border-amberWarn/40 bg-amberWarn/10 p-3 text-xs text-amberWarn">
              <div className="flex items-center gap-2 font-mono text-[11px] font-semibold">
                <AlertTriangle className="h-4 w-4" />
                <span>YOUTUBE DEMO COMPLIANCE CAP (0.62)</span>
              </div>
              <p className="mt-1 text-amberWarn/90">
                Optical pixel tracking, optical event extraction, recruitment metrics, and loan
                clip sharing are strictly disabled in YouTube Demo Mode.
              </p>
            </div>
          )}

          <label className="flex items-start gap-3 rounded-lg border border-border bg-canvas p-3.5 text-xs">
            <input
              type="checkbox"
              checked={attested}
              onChange={(e) => setAttested(e.target.checked)}
              className="mt-0.5 h-4 w-4 accent-emeraldAccent"
            />
            <span className="leading-relaxed text-ink">
              I warrant that my organization owns or holds valid rights to process this footage
              for internal technical analysis, that no pirated broadcast stream is included, and
              that this attestation will be logged with org scope and timestamp.
            </span>
          </label>

          {error && (
            <div className="rounded-md border border-crimson/50 bg-crimson/10 p-3 font-mono text-xs text-crimson">
              {error}
            </div>
          )}

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="submit"
              disabled={submitting}
              className="inline-flex items-center gap-2 rounded-md bg-parchment px-5 py-2.5 text-xs font-semibold text-charcoal transition-colors hover:bg-brass disabled:opacity-60"
            >
              {attested ? <Upload className="h-4 w-4" /> : <Lock className="h-4 w-4" />}
              {submitting ? "Verifying Attestation..." : "Issue Presigned R2 Upload"}
            </button>
            <span className="font-mono text-[11px] text-muted">
              Try clicking unchecked to test HTTP 400 fail-closed rejection.
            </span>
          </div>
        </form>

        <div className="space-y-4 lg:col-span-5">
          {result ? (
            <div className="rounded-xl border border-emeraldAccent/40 bg-surface p-5">
              <div className="flex items-center gap-2 font-mono text-xs text-emeraldAccent">
                <CheckCircle2 className="h-4 w-4" />
                <span>ATTESTATION VERIFIED &middot; PRESIGN READY</span>
              </div>
              <pre className="mt-3 overflow-auto rounded border border-border bg-canvas p-3 font-mono text-[11px] text-ink">
                {JSON.stringify(result, null, 2)}
              </pre>
              <Link
                href="/demo"
                className="mt-4 inline-flex items-center gap-1.5 font-mono text-xs text-brass hover:underline"
              >
                Inspect Completed Pilot Match Output &rarr;
              </Link>
            </div>
          ) : (
            <div className="rounded-xl border border-border bg-surface p-5">
              <div className="flex items-center gap-2 font-mono text-xs text-parchment">
                <ShieldCheck className="h-4 w-4 text-brass" />
                <span>HONEST PIPELINE STAGE CHECKLIST</span>
              </div>
              <p className="mt-2 text-xs text-muted">
                No fake spinners. Real SSE stage telemetry streams from Render FastAPI &amp; Arq workers once R2 upload completes:
              </p>
              <ol className="mt-4 space-y-2 font-mono text-[11px]">
                {PIPELINE_STAGES.map((st, idx) => (
                  <li
                    key={st}
                    className="flex items-center justify-between rounded border border-border bg-canvas px-3 py-2 text-muted"
                  >
                    <span>{st}</span>
                    <span className={idx === 0 ? "text-brass" : "text-muted/60"}>
                      {idx === 0 ? "AWAITING SIGN" : "QUEUED"}
                    </span>
                  </li>
                ))}
              </ol>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
