"use client";

import { useState } from "react";
import { AlertTriangle, CheckCircle2, ShieldAlert, XCircle } from "lucide-react";
import { PilotEvent, formatMatchClock, pilotBundle, playerDisplayName } from "@/lib/pilot";
import { Pitch2D } from "@/components/Pitch2D";

interface QaDecision {
  eventId: string;
  action: "confirmed" | "rejected" | "relabelled";
  newType: string;
  at: string;
}

export default function QaConsolePage() {
  const [events, setEvents] = useState<PilotEvent[]>(pilotBundle.qaEvents);
  const [selectedId, setSelectedId] = useState<string>(pilotBundle.qaEvents[0]?.id || "");
  const [audit, setAudit] = useState<QaDecision[]>([]);

  const selected = events.find((e) => e.id === selectedId) || events[0] || null;
  const blockedCount = events.filter((e) => e.confidence < 0.7 && e.review_status !== "confirmed").length;
  const hedgedCount = events.filter((e) => e.confidence >= 0.7 && e.confidence < 0.9 && e.review_status !== "confirmed").length;

  const decide = (id: string, action: "confirmed" | "rejected" | "relabelled", newType?: string) => {
    setEvents((prev) =>
      prev.map((ev) =>
        ev.id === id
          ? {
              ...ev,
              review_status: action === "relabelled" ? "confirmed" : action,
              type: newType || ev.type,
            }
          : ev
      )
    );
    const target = events.find((e) => e.id === id);
    setAudit((prev) => [
      {
        eventId: id,
        action,
        newType: newType || target?.type || "unknown",
        at: new Date().toISOString().slice(11, 19) + "Z",
      },
      ...prev,
    ]);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="flex flex-col justify-between gap-4 border-b border-border pb-6 sm:flex-row sm:items-end">
        <div>
          <p className="font-mono text-xs uppercase tracking-widest text-amberWarn">
            Confidence Gating &amp; Human-in-the-Loop QA
          </p>
          <h1 className="mt-1 font-serif text-3xl font-medium text-parchment">
            Analyst QA Console
          </h1>
          <p className="mt-1.5 text-sm text-muted">
            Events with <span className="font-mono text-crimson">confidence &lt; 0.70</span> are
            strictly blocked from coach reports until confirmed here. Target: &lt; 2 min/match review.
          </p>
        </div>

        <div className="flex items-center gap-3 font-mono text-xs">
          <div className="rounded border border-crimson/40 bg-crimson/10 px-3 py-2 text-crimson">
            Blocked (&lt;0.70): {blockedCount}
          </div>
          <div className="rounded border border-amberWarn/40 bg-amberWarn/10 px-3 py-2 text-amberWarn">
            Hedged (0.70–0.89): {hedgedCount}
          </div>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="space-y-2.5 lg:col-span-5">
          {events.map((ev) => {
            const isBlocked = ev.confidence < 0.7 && ev.review_status !== "confirmed";
            const isConfirmed = ev.review_status === "confirmed";
            const isRejected = ev.review_status === "rejected";
            return (
              <button
                key={ev.id}
                type="button"
                onClick={() => setSelectedId(ev.id)}
                className={`w-full rounded-lg border p-4 text-left transition-colors ${
                  selected?.id === ev.id
                    ? "border-brass bg-surfaceAlt"
                    : "border-border bg-surface hover:border-muted"
                }`}
              >
                <div className="flex items-center justify-between font-mono text-[11px]">
                  <span className="text-parchment">{ev.id}</span>
                  {isConfirmed ? (
                    <span className="rounded bg-emeraldAccent/15 px-2 py-0.5 text-emeraldAccent">
                      CONFIRMED
                    </span>
                  ) : isRejected ? (
                    <span className="rounded bg-crimson/15 px-2 py-0.5 text-crimson">
                      REJECTED
                    </span>
                  ) : isBlocked ? (
                    <span className="inline-flex items-center gap-1 rounded bg-crimson/15 px-2 py-0.5 text-crimson">
                      <ShieldAlert className="h-3 w-3" /> BLOCKED ({ev.confidence.toFixed(2)})
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 rounded bg-amberWarn/15 px-2 py-0.5 text-amberWarn">
                      <AlertTriangle className="h-3 w-3" /> HEDGED ({ev.confidence.toFixed(2)})
                    </span>
                  )}
                </div>
                <p className="mt-2 text-sm font-medium capitalize text-parchment">
                  {ev.type} &mdash; {playerDisplayName(ev.player_id)}
                </p>
                <p className="mt-1 font-mono text-[11px] text-muted">
                  Period {ev.period} &middot; {formatMatchClock(ev.ts_ms)} &middot; ({ev.start_x?.toFixed(1)}m,{" "}
                  {ev.start_y?.toFixed(1)}m)
                </p>
              </button>
            );
          })}
        </div>

        <div className="space-y-5 lg:col-span-7">
          {selected && (
            <div className="rounded-xl border border-border bg-surface p-5">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border pb-4">
                <div>
                  <span className="font-mono text-xs text-brass">{selected.id}</span>
                  <h2 className="text-lg font-semibold capitalize text-parchment">
                    {selected.type} &middot; {playerDisplayName(selected.player_id)}
                  </h2>
                </div>
                <span className="font-mono text-xs text-muted">
                  status: <strong className="text-parchment">{selected.review_status}</strong>
                </span>
              </div>

              <div className="mt-4">
                <Pitch2D mode="single" selectedEvent={selected} />
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => decide(selected.id, "confirmed")}
                  className="inline-flex items-center gap-1.5 rounded-md bg-emeraldAccent px-3.5 py-2 text-xs font-semibold text-charcoal"
                >
                  <CheckCircle2 className="h-3.5 w-3.5" /> Confirm &amp; Release to Report
                </button>
                <button
                  type="button"
                  onClick={() => decide(selected.id, "relabelled", selected.type === "pass" ? "carry" : "duel")}
                  className="rounded-md border border-brass/50 bg-brass/10 px-3.5 py-2 font-mono text-xs text-brass hover:bg-brass/20"
                >
                  Relabel ({selected.type === "pass" ? "-> carry" : "-> duel"})
                </button>
                <button
                  type="button"
                  onClick={() => decide(selected.id, "rejected")}
                  className="inline-flex items-center gap-1.5 rounded-md border border-crimson/50 bg-crimson/10 px-3.5 py-2 text-xs font-medium text-crimson hover:bg-crimson/20"
                >
                  <XCircle className="h-3.5 w-3.5" /> Reject False Positive
                </button>
              </div>
            </div>
          )}

          <div className="rounded-xl border border-border bg-surface p-5">
            <h3 className="font-mono text-xs uppercase tracking-wider text-parchment">
              Correction Audit Trail ({audit.length})
            </h3>
            {audit.length === 0 ? (
              <p className="mt-2 text-xs text-muted">
                No QA corrections recorded in this session yet. Confirm, relabel, or reject an event above to append an immutable audit row.
              </p>
            ) : (
              <div className="mt-3 space-y-1.5 font-mono text-[11px]">
                {audit.map((a, i) => (
                  <div
                    key={`${a.eventId}-${i}`}
                    className="flex items-center justify-between rounded border border-border bg-canvas px-3 py-2"
                  >
                    <span>
                      <strong className="text-parchment">{a.eventId}</strong> &rarr;{" "}
                      <span className="text-emeraldAccent">{a.action}</span> ({a.newType})
                    </span>
                    <span className="text-muted">{a.at}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
