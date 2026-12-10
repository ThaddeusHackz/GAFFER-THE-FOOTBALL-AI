"use client";

import { PilotEvent, pilotBundle, playerDisplayName } from "@/lib/pilot";

interface Pitch2DProps {
  mode: "shots" | "network" | "xt" | "single";
  teamFilter?: "all" | "tm_pilot_home" | "tm_pilot_away";
  selectedEvent?: PilotEvent | null;
  onSelectEvent?: (event: PilotEvent) => void;
}

export function Pitch2D({
  mode,
  teamFilter = "all",
  selectedEvent = null,
  onSelectEvent,
}: Pitch2DProps) {
  const shots = pilotBundle.shots.filter(
    (s) => teamFilter === "all" || s.team_id === teamFilter
  );

  const activeNetTeam = teamFilter === "tm_pilot_away" ? "tm_pilot_away" : "tm_pilot_home";
  const net = pilotBundle.passNetworks[activeNetTeam];
  const nodeLookup = new Map((net?.nodes || []).map((n) => [n.player_id, n]));

  const xtGrid = pilotBundle.xtGrids[activeNetTeam]?.grid_12x8 || [];
  const maxXt = Math.max(0.05, ...xtGrid.flat().map((v) => Math.max(0, v)));

  return (
    <div className="w-full overflow-hidden rounded-lg border border-border bg-[#0E2418]">
      <svg
        viewBox="-4 -4 113 76"
        className="h-auto w-full select-none"
        role="img"
        aria-label={`105 by 68 metre tactical pitch diagram showing ${mode}`}
      >
        <rect x="-4" y="-4" width="113" height="76" fill="#0E2418" />
        <rect x="0" y="0" width="105" height="68" fill="#153B26" />
        {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => (
          <rect
            key={i}
            x={i * 10.5}
            y="0"
            width="5.25"
            height="68"
            fill="rgba(255,255,255,0.025)"
          />
        ))}

        {mode === "xt" &&
          xtGrid.map((row, r) =>
            row.map((val, c) => {
              const norm = Math.max(0, val) / maxXt;
              const x = (c * 105) / 12;
              const y = (r * 68) / 8;
              return (
                <g key={`${r}-${c}`}>
                  <rect
                    x={x}
                    y={y}
                    width={105 / 12}
                    height={68 / 8}
                    fill={
                      activeNetTeam === "tm_pilot_home"
                        ? `rgba(34, 197, 94, ${0.06 + norm * 0.62})`
                        : `rgba(59, 130, 246, ${0.06 + norm * 0.62})`
                    }
                    stroke="rgba(255,255,255,0.08)"
                    strokeWidth="0.18"
                  />
                  {val > 0.02 && (
                    <text
                      x={x + 105 / 24}
                      y={y + 68 / 16 + 0.9}
                      textAnchor="middle"
                      fontSize="2.1"
                      fill="#F5F1E8"
                      fontFamily="monospace"
                    >
                      {val.toFixed(2)}
                    </text>
                  )}
                </g>
              );
            })
          )}

        <g stroke="rgba(245,241,232,0.52)" strokeWidth="0.35" fill="none">
          <rect x="0" y="0" width="105" height="68" />
          <line x1="52.5" y1="0" x2="52.5" y2="68" />
          <circle cx="52.5" cy="34" r="9.15" />
          <circle cx="52.5" cy="34" r="0.45" fill="rgba(245,241,232,0.8)" />
          <rect x="0" y="13.84" width="16.5" height="40.32" />
          <rect x="0" y="24.84" width="5.5" height="18.32" />
          <rect x="88.5" y="13.84" width="16.5" height="40.32" />
          <rect x="99.5" y="24.84" width="5.5" height="18.32" />
          <circle cx="11" cy="34" r="0.4" fill="rgba(245,241,232,0.8)" />
          <circle cx="94" cy="34" r="0.4" fill="rgba(245,241,232,0.8)" />
          <rect x="-1.6" y="30.34" width="1.6" height="7.32" strokeOpacity="0.85" />
          <rect x="105" y="30.34" width="1.6" height="7.32" strokeOpacity="0.85" />
        </g>

        {mode === "shots" &&
          shots.map((shot) => {
            if (shot.start_x == null || shot.start_y == null) return null;
            const isHome = shot.team_id === "tm_pilot_home";
            const isGoal = shot.outcome === "goal";
            const xg = Number((shot.attributes as { xg?: number })?.xg ?? 0.05);
            const r = Math.max(1.2, Math.min(3.5, 1.1 + xg * 3.8));
            const isSelected = selectedEvent?.id === shot.id;
            const fill = isGoal ? "#C8963E" : isHome ? "#22C55E" : "#3B82F6";

            return (
              <g
                key={shot.id}
                onClick={() => onSelectEvent?.(shot)}
                className="cursor-pointer"
              >
                {shot.end_x != null && shot.end_y != null && (
                  <line
                    x1={shot.start_x}
                    y1={shot.start_y}
                    x2={Math.max(-1.5, Math.min(106.5, shot.end_x))}
                    y2={Math.max(0, Math.min(68, shot.end_y))}
                    stroke={fill}
                    strokeOpacity={isGoal || isSelected ? 0.9 : 0.35}
                    strokeWidth={isGoal ? 0.55 : 0.3}
                    strokeDasharray={isGoal ? undefined : "1 0.8"}
                  />
                )}
                {isHome ? (
                  <circle
                    cx={shot.start_x}
                    cy={shot.start_y}
                    r={r}
                    fill={fill}
                    fillOpacity={0.85}
                    stroke={isSelected ? "#F5F1E8" : "#0B0F14"}
                    strokeWidth={isSelected ? 0.8 : 0.35}
                  />
                ) : (
                  <rect
                    x={shot.start_x - r}
                    y={shot.start_y - r}
                    width={r * 2}
                    height={r * 2}
                    fill={fill}
                    fillOpacity={0.85}
                    stroke={isSelected ? "#F5F1E8" : "#0B0F14"}
                    strokeWidth={isSelected ? 0.8 : 0.35}
                  />
                )}
                <title>
                  {`${shot.id} · ${playerDisplayName(shot.player_id)} · ${shot.outcome} · xG ${xg.toFixed(3)}`}
                </title>
              </g>
            );
          })}

        {mode === "network" && net && (
          <g>
            {net.edges
              .filter((e) => e.passes >= 4)
              .map((edge, idx) => {
                const s = nodeLookup.get(edge.source);
                const t = nodeLookup.get(edge.target);
                if (!s || !t) return null;
                return (
                  <line
                    key={`${edge.source}-${edge.target}-${idx}`}
                    x1={s.avg_x}
                    y1={s.avg_y}
                    x2={t.avg_x}
                    y2={t.avg_y}
                    stroke={edge.passes >= 14 ? "#C8963E" : activeNetTeam === "tm_pilot_home" ? "#22C55E" : "#3B82F6"}
                    strokeOpacity={Math.min(0.92, 0.25 + edge.passes * 0.032)}
                    strokeWidth={Math.min(1.6, 0.25 + edge.passes * 0.06)}
                  >
                    <title>{`${playerDisplayName(edge.source)} -> ${playerDisplayName(edge.target)}: ${edge.passes} passes`}</title>
                  </line>
                );
              })}

            {net.nodes.map((node) => {
              const r = Math.max(1.6, Math.min(3.4, 1.4 + (node.touches / 90) * 1.9));
              const num = node.player_id.split("_").pop();
              const isHome = activeNetTeam === "tm_pilot_home";
              return (
                <g key={node.player_id}>
                  {isHome ? (
                    <circle
                      cx={node.avg_x}
                      cy={node.avg_y}
                      r={r}
                      fill="#0B0F14"
                      stroke="#22C55E"
                      strokeWidth="0.55"
                    />
                  ) : (
                    <rect
                      x={node.avg_x - r}
                      y={node.avg_y - r}
                      width={r * 2}
                      height={r * 2}
                      fill="#0B0F14"
                      stroke="#3B82F6"
                      strokeWidth="0.55"
                    />
                  )}
                  <text
                    x={node.avg_x}
                    y={node.avg_y + 0.9}
                    textAnchor="middle"
                    fontSize="2.2"
                    fill="#F5F1E8"
                    fontFamily="monospace"
                    fontWeight="600"
                  >
                    {num}
                  </text>
                  <title>{`${playerDisplayName(node.player_id)} · ${node.touches} touches (${node.avg_x.toFixed(1)}m, ${node.avg_y.toFixed(1)}m)`}</title>
                </g>
              );
            })}
          </g>
        )}

        {mode === "single" && selectedEvent && selectedEvent.start_x != null && selectedEvent.start_y != null && (
          <g>
            {selectedEvent.end_x != null && selectedEvent.end_y != null && (
              <line
                x1={selectedEvent.start_x}
                y1={selectedEvent.start_y}
                x2={Math.max(-2, Math.min(107, selectedEvent.end_x))}
                y2={Math.max(-2, Math.min(70, selectedEvent.end_y))}
                stroke="#C8963E"
                strokeWidth="0.7"
              />
            )}
            <circle
              cx={selectedEvent.start_x}
              cy={selectedEvent.start_y}
              r="3.2"
              fill="rgba(200,150,62,0.22)"
              stroke="#C8963E"
              strokeWidth="0.5"
            />
            <circle cx={selectedEvent.start_x} cy={selectedEvent.start_y} r="1.35" fill="#F5F1E8" />
          </g>
        )}
      </svg>
    </div>
  );
}
