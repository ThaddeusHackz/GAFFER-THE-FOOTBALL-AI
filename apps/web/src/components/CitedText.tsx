"use client";

import React from "react";

export interface ParsedCitation {
  raw: string;
  kind: "E" | "M" | "C" | "S";
  target: string;
  timecode?: string;
}

const CITE_REGEX = /\[(E|M|C|S):([^\]]+)\]/g;

export function parseCitationToken(raw: string): ParsedCitation | null {
  const m = /^\[(E|M|C|S):([^\]]+)\]$/.exec(raw);
  if (!m) return null;
  const kind = m[1] as "E" | "M" | "C" | "S";
  const body = m[2].trim();
  if (kind === "C" && body.includes("@")) {
    const [clipId, tc] = body.split("@").map((s) => s.trim());
    return { raw, kind, target: clipId, timecode: tc };
  }
  return { raw, kind, target: body };
}

interface CitedTextProps {
  text: string;
  onSelectCitation: (citation: ParsedCitation) => void;
}

export function CitedText({ text, onSelectCitation }: CitedTextProps) {
  const safeText = typeof text === "string" ? text : "";
  const parts: Array<string | ParsedCitation> = [];
  let lastIdx = 0;
  let match: RegExpExecArray | null;
  const rx = new RegExp(CITE_REGEX.source, "g");

  while ((match = rx.exec(safeText)) !== null) {
    if (match.index > lastIdx) {
      parts.push(safeText.slice(lastIdx, match.index));
    }
    const parsed = parseCitationToken(match[0]);
    if (parsed) parts.push(parsed);
    lastIdx = rx.lastIndex;
  }
  if (lastIdx < safeText.length) {
    parts.push(safeText.slice(lastIdx));
  }

  return (
    <span>
      {parts.map((part, idx) => {
        if (typeof part === "string") return <React.Fragment key={idx}>{part}</React.Fragment>;
        const styleByKind: Record<ParsedCitation["kind"], string> = {
          E: "border-emeraldAccent/40 bg-emeraldAccent/10 text-emeraldAccent hover:bg-emeraldAccent/20",
          M: "border-cobalt/40 bg-cobalt/10 text-cobalt hover:bg-cobalt/20",
          C: "border-brass/50 bg-brass/15 text-brass hover:bg-brass/25",
          S: "border-border bg-surfaceAlt text-muted hover:text-ink",
        };
        return (
          <button
            key={`${part.raw}-${idx}`}
            type="button"
            onClick={() => onSelectCitation(part)}
            className={`mx-0.5 inline-flex items-center rounded border px-1.5 py-0.5 align-baseline font-mono text-[10px] font-medium transition-colors ${styleByKind[part.kind]}`}
          >
            {part.raw}
          </button>
        );
      })}
    </span>
  );
}
