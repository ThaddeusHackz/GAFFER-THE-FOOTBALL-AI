import rawPilot from "@/data/pilotBundle.json";
import rawRegistry from "@/data/agentsRegistry.json";

export interface PilotEvent {
  id: string;
  period: number;
  ts_ms: number;
  video_ms: number;
  team_id: string;
  player_id: string | null;
  type: string;
  outcome: string | null;
  start_x: number | null;
  start_y: number | null;
  end_x: number | null;
  end_y: number | null;
  body_part: string | null;
  under_pressure: boolean | null;
  play_pattern: string | null;
  confidence: number;
  source: string;
  review_status: string;
  attributes: Record<string, unknown>;
}

export interface PilotClip {
  id: string;
  org_id: string;
  match_id: string;
  event_id: string;
  start_ms: number;
  end_ms: number;
  duration_ms: number;
  storage_key: string;
  rights_source_type: string;
  tags: string[];
  narrative: string;
}

export interface ReportClaim {
  id: string;
  claim_type: string;
  confidence: number;
  hedged?: boolean;
  text: string;
}

export interface ReportSection {
  id: string;
  ordinal: number;
  agent_id: string;
  heading: string;
  output_schema: string;
  confidence: number;
  claims: ReportClaim[];
  lineup_options?: Array<{
    option_id?: string;
    label: string;
    formation: string;
    rationale?: string;
    summary?: string;
    trade_offs: string;
    citations?: string[];
  }>;
  data_gaps?: string[];
}

export interface AgentRole {
  id: string;
  name: string;
  department: string;
  mission: string;
  autonomy: string;
  approver: string;
  mvp_core: boolean;
  medical_gated: boolean;
  model: string;
  tools: string[];
  outputs: string[];
  guardrails: string[];
}

export interface ToolContract {
  id: string;
  tier: string;
  min_autonomy: string;
  feature_flags: string[];
  allowed_agents: string[];
  tenant_isolation: string;
  description: string;
}

export const pilotBundle = rawPilot as unknown as {
  meta: {
    org: { id: string; name: string; region: string };
    teams: Array<{ id: string; name: string }>;
    match: {
      id: string;
      competition: string;
      season: string;
      home_score: number;
      away_score: number;
      duration_ms: number;
      status: string;
    };
    players: Array<{ id: string; team_id: string; display_name: string }>;
  };
  metrics: {
    as_of: string;
    confidence: number;
    model_version: string;
    teams: Record<string, Record<string, number>>;
    players: Record<string, Record<string, number | string>>;
  };
  clips: PilotClip[];
  loanPolicyTestClips: Array<{
    id: string;
    org_id: string;
    rights_source_type: string;
    active_loan_link: boolean;
    expected_loan_manager_access: string;
  }>;
  report: {
    report: {
      id: string;
      title: string;
      summary: string;
      status: string;
      model_version: string;
      feature_medical: boolean;
      published_at: string;
      human_review: {
        status: string;
        approver_role: string;
        reviewer_name: string;
        human_edit_rate: number;
        rubric_scores: Record<string, number>;
        coach_notes: string;
      };
    };
    sections: ReportSection[];
  };
  rightsAttestation: Record<string, unknown>;
  totalEventCount: number;
  shots: PilotEvent[];
  qaEvents: PilotEvent[];
  timelineEvents: PilotEvent[];
  passNetworks: Record<
    string,
    {
      team_id: string;
      nodes: Array<{ player_id: string; avg_x: number; avg_y: number; touches: number }>;
      edges: Array<{ source: string; target: string; passes: number }>;
    }
  >;
  xtGrids: Record<string, { total_xt: number; grid_12x8: number[][] }>;
};

export const agentsRegistry = rawRegistry as unknown as {
  agents: AgentRole[];
  tools: ToolContract[];
};

export function formatMatchClock(ms: number): string {
  const totalSec = Math.max(0, Math.floor(ms / 1000));
  const m = Math.floor(totalSec / 60);
  const s = totalSec % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

export function playerDisplayName(playerId: string | null): string {
  if (!playerId) return "Team";
  const found = pilotBundle.meta.players.find((p) => p.id === playerId);
  return found ? found.display_name : playerId;
}

export function findEventById(id: string): PilotEvent | undefined {
  return (
    pilotBundle.timelineEvents.find((e) => e.id === id) ||
    pilotBundle.shots.find((e) => e.id === id) ||
    pilotBundle.qaEvents.find((e) => e.id === id)
  );
}

export function findClipById(id: string): PilotClip | undefined {
  return pilotBundle.clips.find((c) => c.id === id);
}
