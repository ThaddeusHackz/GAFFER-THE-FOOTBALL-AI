import { NextResponse } from "next/server";
import { agentsRegistry, pilotBundle } from "@/lib/pilot";
import { runGafferLLM, synthesizeVoiceBrief } from "@/lib/llm";

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as {
      agentId?: string;
      message?: string;
      history?: Array<{ role: "user" | "assistant"; content: string }>;
      contextNote?: string;
      voice?: boolean;
      copilotMode?: boolean;
    };

    const userMessage = String(body.message || "").trim();
    if (!userMessage) {
      return NextResponse.json({ ok: false, error: "Message is required." }, { status: 400 });
    }

    const featureMedical = process.env.FEATURE_MEDICAL === "true";
    const agent = body.copilotMode
      ? null
      : agentsRegistry.agents.find((a) => a.id === body.agentId);

    if (!body.copilotMode && !agent) {
      return NextResponse.json({ ok: false, error: `Unknown GAFFER role: ${body.agentId}` }, { status: 404 });
    }

    if (agent?.medical_gated && !featureMedical) {
      return NextResponse.json(
        {
          ok: false,
          gated: true,
          error: `${agent.name} is strictly locked (FEATURE_MEDICAL=false) until GDPR Art. 9 DPIA & Responsible Clinician sign-off. Non-diagnostic workload summaries remain available via Fitness Coach and Sports Scientist.`,
        },
        { status: 403 }
      );
    }

    const teamMetrics = JSON.stringify(pilotBundle.metrics.teams);
    const clipIndex = pilotBundle.clips.map((c) => `[C:${c.id} @ ${Math.floor(c.start_ms / 60000)}:${String(Math.floor((c.start_ms % 60000) / 1000)).padStart(2, "0")}] ${c.narrative}`).join("\n");
    const extraContext = body.contextNote ? `\nUploaded club context / records:\n${String(body.contextNote).slice(0, 3200)}` : "";

    const systemPrompt = body.copilotMode
      ? `You are GAFFER Side Copilot, the live assistant inside GAFFER: The Football Intelligence Operating System built by Thaddeus Tagoe (TTECHNOLOGIES).
Help coaches, analysts, scouts, and players understand every screen, metric (xG, xT, VAEP, PPDA, Field Tilt, ACWR), tactical pattern, and which of the 19 backroom AI agents to consult.
Rules: Be concise, practical, grounded in football craft, cite pilot metrics like [M:tm_pilot_home.xg] when referencing the demo match, never give betting predictions, and never use em-dashes.
Live Demo Match (${pilotBundle.meta.match.home_score}-${pilotBundle.meta.match.away_score}) metrics: ${teamMetrics}`
      : `You are the ${agent!.name} (${agent!.department}) inside GAFFER: The Football Intelligence Operating System.
Mission: ${agent!.mission}
Autonomy: ${agent!.autonomy} | Approver: ${agent!.approver}
Contracted Tools: ${agent!.tools.join(", ")}
Guardrails: ${agent!.guardrails.join(" | ")}
STRICT LAWS:
1. Speak as an elite UEFA Pro / Champions League specialist in this exact role. Never sound generic.
2. Spot subtle tactical details: player strengths, exploitable weaknesses, pressing triggers, body orientation, half-space rest-defense, set-piece zones, and concrete training drills.
3. Cite real evidence tags inline wherever referencing match data: [M:tm_pilot_home.xg], [M:tm_pilot_away.ppda], [C:clp_pilot_001 @ 07:45], etc.
4. Never predict betting outcomes, never make clinical medical diagnoses, and never use em-dashes.
Live Pilot Match (${pilotBundle.meta.match.home_score}-${pilotBundle.meta.match.away_score}) telemetry:
${teamMetrics}
Verified Match Clips:
${clipIndex}${extraContext}`;

    const historyMsgs = (body.history || []).slice(-8).map((m) => ({
      role: m.role,
      content: String(m.content).slice(0, 1600),
    }));

    const out = await runGafferLLM({
      messages: [
        { role: "system", content: systemPrompt },
        ...historyMsgs,
        { role: "user", content: userMessage },
      ],
    });

    if (!out.ok) {
      return NextResponse.json({ ok: false, error: out.error || "AI inference failed." }, { status: 502 });
    }

    let audioUrl: string | undefined;
    if (body.voice) {
      const tts = await synthesizeVoiceBrief(out.text);
      if (tts.ok) audioUrl = tts.audioUrl;
    }

    return NextResponse.json({
      ok: true,
      agentId: agent?.id || "gaffer_copilot",
      agentName: agent?.name || "GAFFER Copilot",
      provider: out.provider,
      model: out.model,
      reply: out.text,
      audioUrl,
      provenance: "AI-generated · pending coach review",
    });
  } catch (err) {
    return NextResponse.json(
      { ok: false, error: err instanceof Error ? err.message : "Unexpected error" },
      { status: 500 }
    );
  }
}
