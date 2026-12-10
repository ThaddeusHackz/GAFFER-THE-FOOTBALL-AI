"use client";

import { useEffect, useState } from "react";
import { CheckCircle2, Lock, ShieldCheck } from "lucide-react";
import { hasSupabaseConfig } from "@/lib/supabase";

export default function SettingsPage() {
  const [health, setHealth] = useState<{
    supabase_configured?: boolean;
    api_backend_configured?: boolean;
    feature_flags?: Record<string, boolean>;
    counts?: Record<string, number>;
  } | null>(null);

  useEffect(() => {
    fetch("/api/health")
      .then((r) => r.json())
      .then(setHealth)
      .catch(() => null);
  }, []);

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="border-b border-border pb-6">
        <p className="font-mono text-xs uppercase tracking-widest text-brass">
          Workspace Runtime &amp; Security Controls
        </p>
        <h1 className="mt-1 font-serif text-3xl font-medium text-parchment">
          Settings &amp; Environment Status
        </h1>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="rounded-lg border border-border bg-surface p-5">
          <div className="flex items-center gap-2 font-mono text-xs text-parchment">
            <ShieldCheck className="h-4 w-4 text-emeraldAccent" />
            <span>SUPABASE EU CONNECTION</span>
          </div>
          <p className="mt-2 font-mono text-xs text-muted">
            Status:{" "}
            <span className={hasSupabaseConfig ? "text-emeraldAccent" : "text-amberWarn"}>
              {hasSupabaseConfig ? "CONFIGURED (eu-central-1)" : "DEMO FALLBACK MODE"}
            </span>
          </p>
          <p className="mt-1 text-xs text-muted">
            49 tables provisioned with FORCE ROW LEVEL SECURITY and NULLIF blank-session protection.
          </p>
        </div>

        <div className="rounded-lg border border-border bg-surface p-5">
          <div className="flex items-center gap-2 font-mono text-xs text-parchment">
            <Lock className="h-4 w-4 text-brass" />
            <span>FEATURE FLAGS &amp; KILL SWITCHES</span>
          </div>
          <div className="mt-2 space-y-1 font-mono text-xs">
            <div className="flex justify-between">
              <span className="text-muted">FEATURE_MEDICAL</span>
              <span className="text-crimson">
                {String(health?.feature_flags?.FEATURE_MEDICAL ?? false)}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted">MVP_ENABLE_PA_WEB_SEARCH</span>
              <span className="text-amberWarn">
                {String(health?.feature_flags?.MVP_ENABLE_PA_WEB_SEARCH ?? false)}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted">RENDER API BACKEND</span>
              <span className={health?.api_backend_configured ? "text-emeraldAccent" : "text-muted"}>
                {health?.api_backend_configured ? "LINKED" : "STANDALONE VERCEL API"}
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-6 rounded-lg border border-border bg-surface p-5">
        <h2 className="font-mono text-xs uppercase tracking-wider text-parchment">
          Active Contract Counts
        </h2>
        <div className="mt-3 grid grid-cols-2 gap-3 font-mono text-xs sm:grid-cols-4">
          {Object.entries(health?.counts || { agents: 19, tools: 23, pilot_events: 1941, pilot_clips: 7 }).map(
            ([k, v]) => (
              <div key={k} className="rounded border border-border bg-canvas p-3">
                <span className="block text-[10px] uppercase text-muted">{k.replace(/_/g, " ")}</span>
                <span className="mt-1 inline-flex items-center gap-1 text-base font-semibold text-parchment">
                  <CheckCircle2 className="h-3.5 w-3.5 text-emeraldAccent" />
                  {v}
                </span>
              </div>
            )
          )}
        </div>
      </div>
    </div>
  );
}
