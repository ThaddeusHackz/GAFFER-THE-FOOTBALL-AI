import { NextResponse } from "next/server";
import { pilotBundle } from "@/lib/pilot";

export async function GET() {
  return NextResponse.json({
    match: pilotBundle.meta.match,
    teams: pilotBundle.meta.teams,
    metrics: pilotBundle.metrics,
    clips: pilotBundle.clips,
    qa_events: pilotBundle.qaEvents,
    total_events: pilotBundle.totalEventCount,
    report: pilotBundle.report,
  });
}
