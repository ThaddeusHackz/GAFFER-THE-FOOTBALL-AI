"use client";

import { useState } from "react";
import Link from "next/link";
import { MessageSquare, Send, Volume2, X, Sparkles } from "lucide-react";

interface Msg {
  role: "user" | "assistant";
  content: string;
  audioUrl?: string;
  meta?: string;
}

const QUICK_ASKS = [
  "Explain xG, xT, VAEP & PPDA simply",
  "Which of the 19 agents helps beat a 4-3-3 high press?",
  "How do I upload match film & CSV records?",
  "Spot weak points in the Metrica pilot match",
];

export function GafferCopilot() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [voiceOn, setVoiceOn] = useState(false);
  const [messages, setMessages] = useState<Msg[]>([
    {
      role: "assistant",
      content:
        "Welcome to GAFFER OS. Click any quick question below or ask me anything about tactics, metrics, uploading your footage/records, or which of the 19 backroom AI agents to open.",
    },
  ]);

  async function ask(promptText?: string) {
    const q = (promptText ?? input).trim();
    if (!q || busy) return;
    setInput("");
    const nextHistory = [...messages, { role: "user" as const, content: q }];
    setMessages(nextHistory);
    setBusy(true);
    try {
      const res = await fetch("/api/agents/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          copilotMode: true,
          message: q,
          voice: voiceOn,
          history: nextHistory.slice(-6).map((m) => ({ role: m.role, content: m.content })),
        }),
      });
      const data = await res.json();
      if (!data.ok) {
        setMessages((cur) => [...cur, { role: "assistant", content: data.error || "Could not reach GAFFER AI right now." }]);
      } else {
        setMessages((cur) => [
          ...cur,
          { role: "assistant", content: data.reply, audioUrl: data.audioUrl, meta: `${data.provider} · ${data.model}` },
        ]);
      }
    } catch {
      setMessages((cur) => [...cur, { role: "assistant", content: "Network error reaching /api/agents/chat." }]);
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="no-print fixed bottom-5 right-5 z-50">
      {!open ? (
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label="Open GAFFER Live AI Assistant"
          className="group flex items-center gap-2.5 rounded-full border border-gold/60 bg-charcoal/95 px-4 py-2.5 text-white shadow-2xl backdrop-blur-xl transition-transform hover:scale-105 hover:border-gold"
        >
          <span className="relative flex h-8 w-8 items-center justify-center rounded-full bg-surface">
            <img src="/brand/gaffer-logo-animated.svg" alt="" width={26} height={26} />
            <span className="absolute -right-0.5 -top-0.5 h-2.5 w-2.5 rounded-full bg-emeraldAccent ring-2 ring-charcoal" />
          </span>
          <div className="text-left">
            <div className="font-mono text-[11px] font-bold tracking-wider text-gold">ASK GAFFER AI</div>
            <div className="text-[11px] text-muted">Live tactical &amp; OS guide</div>
          </div>
          <MessageSquare className="h-4 w-4 text-crimson transition-transform group-hover:translate-x-0.5" />
        </button>
      ) : (
        <aside
          aria-label="GAFFER Live AI Side Assistant"
          className="gaffer-glass flex h-[540px] w-[360px] max-w-[92vw] flex-col overflow-hidden rounded-2xl border border-gold/40 shadow-2xl"
        >
          <div className="tricolor-bar" />
          <div className="flex items-center justify-between border-b border-border bg-charcoal/90 px-4 py-3">
            <div className="flex items-center gap-2.5">
              <img src="/brand/gaffer-logo-animated.svg" alt="GAFFER" width={28} height={28} />
              <div>
                <div className="flex items-center gap-1.5 font-mono text-xs font-bold tracking-wider text-white">
                  <span>GAFFER COPILOT</span>
                  <Sparkles className="h-3 w-3 text-gold" />
                </div>
                <div className="text-[11px] text-emeraldAccent">Live AI guide · 19-agent router</div>
              </div>
            </div>
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => setVoiceOn((v) => !v)}
                title="Toggle ElevenLabs voice readout"
                className={`rounded-md border px-2 py-1 font-mono text-[10px] ${
                  voiceOn ? "border-gold bg-gold/20 text-gold" : "border-border text-muted hover:text-white"
                }`}
              >
                <Volume2 className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close GAFFER assistant"
                className="rounded-md p-1.5 text-muted hover:bg-surface hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div className="flex-1 space-y-3 overflow-y-auto p-3.5 text-xs">
            {messages.map((m, idx) => (
              <div key={idx} className={`flex flex-col ${m.role === "user" ? "items-end" : "items-start"}`}>
                <div
                  className={`max-w-[88%] whitespace-pre-wrap rounded-xl px-3 py-2 leading-relaxed ${
                    m.role === "user"
                      ? "bg-crimson text-white"
                      : "border border-border bg-surface text-ink"
                  }`}
                >
                  {m.content}
                </div>
                {m.audioUrl && <audio controls src={m.audioUrl} className="mt-1.5 h-8 w-full" />}
                {m.meta && <span className="mt-1 font-mono text-[10px] text-muted">{m.meta}</span>}
              </div>
            ))}
            {busy && <div className="font-mono text-[11px] text-gold">Analyzing match intelligence...</div>}
          </div>

          <div className="border-t border-border bg-charcoal/80 px-3 py-2">
            <div className="mb-2 flex flex-wrap gap-1.5">
              {QUICK_ASKS.map((q) => (
                <button
                  key={q}
                  type="button"
                  onClick={() => ask(q)}
                  className="rounded-full border border-border bg-surface px-2.5 py-1 text-[10.5px] text-muted hover:border-gold/50 hover:text-white"
                >
                  {q}
                </button>
              ))}
            </div>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                ask();
              }}
              className="flex gap-1.5"
            >
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask anything about football, tactics, or GAFFER..."
                className="flex-1 rounded-lg border border-border bg-canvas px-3 py-2 text-xs text-white outline-none focus:border-gold"
              />
              <button
                type="submit"
                disabled={busy || !input.trim()}
                className="inline-flex items-center justify-center rounded-lg bg-gold px-3 py-2 text-canvas transition-opacity hover:opacity-90 disabled:opacity-40"
                aria-label="Send question"
              >
                <Send className="h-3.5 w-3.5" />
              </button>
            </form>
            <div className="mt-1.5 flex items-center justify-between font-mono text-[10px] text-muted">
              <Link href="/agents" onClick={() => setOpen(false)} className="hover:text-gold">
                Open 19 Agent Rooms →
              </Link>
              <Link href="/matches/new" onClick={() => setOpen(false)} className="hover:text-emeraldAccent">
                Upload Film / Records →
              </Link>
            </div>
          </div>
        </aside>
      )}
    </div>
  );
}
