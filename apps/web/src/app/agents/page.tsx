"use client";

import { useState } from "react";
import { Lock, Play, ShieldAlert, ShieldCheck } from "lucide-react";
import { agentsRegistry } from "@/lib/pilot";

const PRESET_TESTS = [
  {
    label: "Medical Gate (403 Expected)",
    agent_id: "club_doctor",
    tool_name: "get_injury_history",
    payload: {},
  },
  {
    label: "PA Web Search MVP Lock (403 Expected)",
    agent_id: "performance_analyst",
    tool_name: "web_search",
    payload: { query: "opponent injuries" },
  },
  {
    label: "FIFA Art. 19 U16 Minor Block (403 Expected)",
    agent_id: "scout",
    tool_name: "find_similar_players",
    payload: { age: 15, guardian_consent_verified: false },
  },
  {
    label: "Loan Manager YouTube Demo Block (403 Expected)",
    agent_id: "loan_manager",
    tool_name: "search_clips",
    payload: { rights_source_type: "youtube_demo", active_loan_link: true, org_id: "org_pilot_gaffer_demo" },
  },
  {
    label: "Loan Manager Host Share Allow (200 Expected)",
    agent_id: "loan_manager",
    tool_name: "search_clips",
    payload: { rights_source_type: "host_club_loan_share", active_loan_link: true, org_id: "org_pilot_gaffer_demo" },
  },
  {
    label: "MVP Core PA Get Events (200 Expected)",
    agent_id: "performance_analyst",
    tool_name: "get_events",
    payload: { match_id: "mtc_pilot_metrica_g2" },
  },
];

export default function AgentsPage() {
  const [filter, setFilter] = useState<"all" | "mvp" | "medical">("all");
  const [testResult, setTestResult] = useState<{ status: number; body: Record<string, unknown> } | null>(null);
  const [runningLabel, setRunningLabel] = useState<string | null>(null);

  const visibleAgents = agentsRegistry.agents.filter((a) => {
    if (filter === "mvp") return a.mvp_core;
    if (filter === "medical") return a.medical_gated;
    return true;
  });

  const runPolicyTest = async (preset: (typeof PRESET_TESTS)[number]) => {
    setRunningLabel(preset.label);
    const res = await fetch("/api/agents/authorize", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(preset),
    });
    const body = await res.json();
    setTestResult({ status: res.status, body });
    setRunningLabel(null);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="flex flex-col justify-between gap-4 border-b border-border pb-6 sm:flex-row sm:items-end">
        <div>
          <p className="font-mono text-xs uppercase tracking-widest text-brass">
            config/roles.yaml &cap; config/tools.yaml
          </p>
          <h1 className="mt-1 font-serif text-3xl font-medium text-parchment">
            19-Role Backroom Workforce &amp; Default-Deny Gateway
          </h1>
          <p className="mt-1.5 text-sm text-muted">
            Every role is bound to strict tool intersections, autonomy bounds (L0–L3), and live compliance guards.
          </p>
        </div>

        <div className="flex gap-1.5 font-mono text-xs">
          {(
            [
              ["all", `All (${agentsRegistry.agents.length})`],
              ["mvp", `MVP Core (${agentsRegistry.agents.filter((a) => a.mvp_core).length})`],
              ["medical", `Medical Locked (${agentsRegistry.agents.filter((a) => a.medical_gated).length})`],
            ] as const
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => setFilter(id)}
              className={`rounded-md px-3 py-1.5 ${
                filter === id
                  ? "bg-parchment font-semibold text-charcoal"
                  : "border border-border bg-surface text-muted hover:text-ink"
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <section className="mt-6 rounded-xl border border-border bg-surface p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-parchment">
              Live Default-Deny Tool Gateway Probe (`POST /api/agents/authorize`)
            </h2>
            <p className="mt-1 text-xs text-muted">
              Click any real policy case below to verify runtime HTTP 403 / 200 enforcement directly against our contract engine.
            </p>
          </div>
          <span className="font-mono text-[11px] text-emeraldAccent">
            {agentsRegistry.tools.length} Tools Contracted
          </span>
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          {PRESET_TESTS.map((p) => (
            <button
              key={p.label}
              type="button"
              onClick={() => runPolicyTest(p)}
              className="inline-flex items-center gap-1.5 rounded-md border border-border bg-canvas px-3 py-1.5 font-mono text-[11px] text-ink transition-colors hover:border-brass"
            >
              <Play className="h-3 w-3 text-brass" />
              {runningLabel === p.label ? "Running..." : p.label}
            </button>
          ))}
        </div>

        {testResult && (
          <div
            className={`mt-4 rounded-lg border p-4 font-mono text-xs ${
              testResult.status === 200
                ? "border-emeraldAccent/50 bg-emeraldAccent/10"
                : "border-crimson/50 bg-crimson/10"
            }`}
          >
            <div className="flex items-center gap-2 font-semibold">
              {testResult.status === 200 ? (
                <ShieldCheck className="h-4 w-4 text-emeraldAccent" />
              ) : (
                <ShieldAlert className="h-4 w-4 text-crimson" />
              )}
              <span>HTTP {testResult.status}</span>
            </div>
            <pre className="mt-2 overflow-auto text-[11px] text-ink">
              {JSON.stringify(testResult.body, null, 2)}
            </pre>
          </div>
        )}
      </section>

      <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {visibleAgents.map((agent) => (
          <div
            key={agent.id}
            className={`flex flex-col justify-between rounded-lg border p-5 ${
              agent.medical_gated
                ? "border-crimson/40 bg-surface/80"
                : agent.mvp_core
                ? "border-emeraldAccent/30 bg-surface"
                : "border-border bg-surface/70"
            }`}
          >
            <div>
              <div className="flex items-start justify-between gap-2">
                <div>
                  <span className="font-mono text-[10px] uppercase text-muted">
                    {agent.department}
                  </span>
                  <h3 className="text-base font-semibold text-parchment">{agent.name}</h3>
                </div>
                {agent.medical_gated ? (
                  <span className="inline-flex items-center gap-1 rounded border border-crimson/40 bg-crimson/10 px-2 py-0.5 font-mono text-[10px] text-crimson">
                    <Lock className="h-2.5 w-2.5" /> LOCKED
                  </span>
                ) : agent.mvp_core ? (
                  <span className="rounded border border-emeraldAccent/40 bg-emeraldAccent/10 px-2 py-0.5 font-mono text-[10px] text-emeraldAccent">
                    MVP CORE
                  </span>
                ) : (
                  <span className="rounded border border-border bg-canvas px-2 py-0.5 font-mono text-[10px] text-muted">
                    V1 / V2
                  </span>
                )}
              </div>

              <p className="mt-2.5 text-xs leading-relaxed text-muted">{agent.mission}</p>

              <div className="mt-3 flex flex-wrap gap-1">
                {agent.tools.map((t) => (
                  <span
                    key={t}
                    className="rounded border border-border bg-canvas px-1.5 py-0.5 font-mono text-[10px] text-ink"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-4 flex items-center justify-between border-t border-border/70 pt-3 font-mono text-[10px] text-muted">
              <span>{agent.autonomy} &middot; {agent.model}</span>
              <span>Approver: {agent.approver}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
