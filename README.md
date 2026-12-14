<div align="center">

<img src="apps/web/public/brand/gaffer-logo-animated.svg" alt="GAFFER Football AI Operating System Crest" width="128" />

# GAFFER: The Next-Generation Football Intelligence Operating System

**Video in. Player strengths & weaknesses spotted. Cited tactical gameplan out. 100% Free & Open Source.**

[![Pilot Validation](https://img.shields.io/badge/Pilot%20Pack-30%2F30%20Passing-006B3F?style=for-the-badge)](./evals/pilot_match_pack)
[![19 AI Agents](https://img.shields.io/badge/Backroom%20Workforce-19%20Unique%20AI%20Agents-CE1126?style=for-the-badge)](./config/roles.yaml)
[![Free Forever](https://img.shields.io/badge/Pricing-100%25%20Free%20%26%20Open%20Source-FCD116?style=for-the-badge&labelColor=0B0F14)](./LICENSE)
[![Apache-2.0](https://img.shields.io/badge/License-Apache%202.0-FFFFFF?style=for-the-badge&labelColor=0F1319)](./LICENSE)
[![Medical Gate](https://img.shields.io/badge/FEATURE__MEDICAL-Fail%20Closed-006B3F?style=for-the-badge)](./docs/05a-tool-permissions-contract.md)

[Live OS](https://gaffer-web-dusky.vercel.app) · [Interactive 3D Pilot Match](https://gaffer-web-dusky.vercel.app/demo) · [19 Dedicated Agent Rooms](https://gaffer-web-dusky.vercel.app/agents) · [Upload Match / Film / Records](https://gaffer-web-dusky.vercel.app/matches/new) · [Next-Gen Vision Spec](docs/19-next-gen-football-os-vision.md)

</div>

---

## Why GAFFER Exists

Elite Champions League clubs deploy 19+ full-time analysts, tactical coaches, set-piece specialists, scouts, and sports scientists. Grassroots, academy, semi-pro, and ambitious professional clubs rarely have that budget.

**GAFFER** gives **every coach, analyst, player, and club** a complete **19-agent AI Football Operating System** for free:
- **Watch & Dissect Match Film:** Upload match videos, clips, CSV/JSON match records, scouting documents, or tactical screenshots. Spot micro-details human eyes miss: body orientation under press, half-space rest-defense gaps, goalkeeper near-post blind spots, pressing trigger delays, and individual player strengths & weaknesses.
- **19 Dedicated Interactive Agent Command Rooms:** Click any of the 19 backroom staff members (`/agents/[roleId]`) to enter their own specialized room with role-specific telemetry, tactical checklists, live AI coaching chat, and ElevenLabs voice briefings.
- **Interactive 3D 105x68m Tactical Pitch:** Real-time WebGL pitch with live pass networks, xT threat surfaces, shot maps, pressure contours, and clickable inline evidence citations.
- **Always-On Floating AI Side Copilot:** Stuck on `xT`, `PPDA`, `VAEP`, or how to counter a high 4-3-3 press? Click the persistent side crest on any screen to ask GAFFER live.
- **Zero Pricing. Zero Paywalls. Apache-2.0 Open Source.**

---

## Core Engineering Laws

**Computer vision measures. Deterministic math computes. Language models interpret, and every single claim must cite verifiable evidence.**

| Pillar | Guarantee |
|---|---|
| **Zero Traceability = Zero Claim** | Every tactical statement cites `[E:event_id]`, `[M:scope.metric_key]`, `[C:clip_id @ mm:ss]`, or `[S:url]`. |
| **Confidence Gating** | Unconfirmed events `< 0.70` are blocked from reports and routed to the Analyst QA Console; `0.70-0.90` carry explicit hedging. |
| **Default-Deny Tool Contract** | Runtime enforces `config/tools.yaml ∩ config/roles.yaml` across all 19 roles and 23 contracted tools. |
| **Multi-Tenant Isolation** | PostgreSQL `FORCE ROW LEVEL SECURITY` with `NULLIF(current_setting('app.current_org_id', true), '')` on every tenant table. |
| **Compliance & Ethics** | Mandatory rights attestation before upload, `FEATURE_MEDICAL=false` fail-closed, FIFA RSTP Art. 19 U16 minor protection, zero betting tips. |

---

## The 19 Unique AI Backroom Agents

| Department | Dedicated AI Agent Workspaces |
|---|---|
| **Coaching & Tactical Command** | Head Coach · Assistant Manager · Attacking Coach · Defensive Coach · Goalkeeping Coach · Set Piece Coach |
| **Analysis & Match Intelligence** | Performance Analyst · Data Analyst |
| **Recruitment & Pathway** | Chief Scout · Scout · Loan Manager |
| **Performance, Science & Player Care** | Fitness Coach · Sports Scientist · Sports Nutritionist · Soft Tissue Therapist · Player Liaison · Head of Sports Science *(gated)* · Club Doctor *(gated)* · Physiotherapist *(gated)* |

---

## Monorepo Architecture

```text
apps/
  web/                     # Next.js 15 OS on Vercel (3D Pitch, 19 Agent Rooms, Upload/Train Studio, Live Copilot)
  api/                     # FastAPI Core Gateway (RLS middleware, SSE, Tool Gateway, Cost Ledger)
services/
  ingest/                  # FFmpeg 720p proxy, full-match hover sprites, Whisper STT
  cv/                      # 14-stage GPU CV pipeline: TVCalib, YOLO11-x, ByteTrack, OSNet ReID
  analytics/               # Deterministic xG, 12x8 xT, VAEP, PPDA, Field Tilt, Pass Networks, 64d Style Vectors
  agents/                  # 19-Role Backroom Workforce + Citation/Numeric/Confidence Validators
  delivery/                # PDF reports, SHA-256 cached ElevenLabs voice briefs, clip reels
config/
  roles.yaml               # Canonical 19-agent registry
  tools.yaml               # Default-deny 23-tool permissions contract
evals/
  pilot_match_pack/        # Runnable Metrica Sample Game 2 benchmark (1,941 events, 30/30 passing)
  red_team/                # Automated security, medical gate, minor protection & hallucination suite
```

---

## Design: White Theme + Motion Engine

The web OS uses a clean **white theme** with the Crimson / Gold / Pitch-Green tricolor and a global motion engine:
scroll-reveal with stagger, route transitions, 3D card tilt & spotlight, magnetic CTAs, animated gradient headlines,
scroll progress, cursor spotlight, click ripples, count-up stats and floating particles - all **disabled automatically
under `prefers-reduced-motion`**. See [docs/20-design-system-white-theme-and-motion.md](docs/20-design-system-white-theme-and-motion.md).

---

## Documentation Index

| Doc | Purpose |
|---|---|
| [05a Tool Permissions Contract](docs/05a-tool-permissions-contract.md) | Default-deny tool matrix for all 19 roles |
| [10a Agreed MVP Schedule](docs/10a-agreed-mvp-schedule.md) | Delivery plan |
| [17 Master AI Build Prompt](docs/17-master-ai-build-prompt.md) | Platform build spec |
| [18 Master AI Website Build Prompt](docs/18-master-ai-website-build-prompt.md) | Website spec (colour tokens superseded by doc 20) |
| [19 Next-Gen Vision](docs/19-next-gen-football-os-vision.md) | Product vision |
| [20 Design System & Motion](docs/20-design-system-white-theme-and-motion.md) | White theme tokens + animation engine |

---

## Environment

```bash
cp .env.example .env          # fill in the keys you need
python3 scripts/check_env.py  # validates required variables
```

Deploy targets: `apps/web` on **Vercel**, API/services via [`render.yaml`](render.yaml), database migrations in [`db/migrations`](db/migrations) (Supabase/Postgres).

---

## Run Verification Locally

```bash
# 1. Canonical Metrica Sample Game 2 benchmark (30/30 gates)
python3 evals/pilot_match_pack/run_pilot_validation.py

# 2. Security, medical gate & hallucination red-team suite
pytest

# 3. Web OS (Next.js 15)
cd apps/web && npm install && npm run dev

# 4. Web typecheck + production build (same as CI)
cd apps/web && npm run typecheck && npm run build
```

---

<div align="center">

Built by **Thaddeus Tagoe**, Founder of **TTECHNOLOGIES** · Apache-2.0 Open Source

</div>
