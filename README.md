# GAFFER — The Football Intelligence Operating System

> **Video in. Cited tactical plan out.**  
> Turn club-owned match footage and open/licensed football data into deterministic `105×68m` events, xG/xT/VAEP/PPDA analytics, and evidence-cited reports from a 19-role backroom operating system.

[![Pilot Validation](https://img.shields.io/badge/pilot--pack-30%2F30%20passing-22C55E?style=flat-square)](#verification--benchmarks)
[![License: Apache-2.0](https://img.shields.io/badge/license-Apache--2.0-C8963E?style=flat-square)](./LICENSE)
[![Medical Gate](https://img.shields.io/badge/FEATURE__MEDICAL-false%20(fail--closed)-3B82F6?style=flat-square)](./docs/05a-tool-permissions-contract.md)

Created by **Thaddeus Tagoe** — Founder of **TTECHNOLOGIES**.

---

## Core Engineering Principle

**Computer vision measures. Deterministic math computes. Language models interpret — and every single claim must cite verifiable evidence.**

- **Zero Traceability = Zero Claim:** Every factual statement, inference, and lineup recommendation carries an inline citation (`[E:event_id]`, `[M:scope.metric_key]`, `[C:clip_id @ mm:ss]`, or `[S:url]`).
- **Confidence Gating:** Events with `confidence < 0.70` and `review_status != "confirmed"` are blocked from reports and routed to the Analyst QA Console. Events in `[0.70, 0.90)` require explicit uncertainty hedging.
- **Default-Deny Tool Contract:** Every agent run enforces `config/tools.yaml ∩ config/roles.yaml` inside `services/agents/tool_gateway.py`.
- **Multi-Tenant Isolation:** PostgreSQL `FORCE ROW LEVEL SECURITY` with `NULLIF(current_setting('app.current_org_id', true), '')` across all tenant tables.
- **Rights & Regulatory Hygiene:** Mandatory `rights_attestations` before media upload; `FEATURE_MEDICAL=false` fail-closed until GDPR Art. 9 DPIA & clinician sign-off; FIFA RSTP Art. 19 U16 minor protection gate; zero broadcast scraping, zero betting predictions, zero FIFA/UEFA affiliation claims.

---

## Monorepo Architecture

```text
apps/
  web/                     # Next.js 15 OS on Vercel (3D Tactical Pitch Landing, /demo Explorer, Club OS)
  api/                     # FastAPI Core Gateway on Render (RLS middleware, SSE, Tool Gateway, Cost Ledger)
services/
  ingest/                  # Arq CPU worker: FFmpeg 720p proxy, full-match hover sprites, Groq Whisper STT
  cv/                      # 14-stage GPU pipeline (Modal / RunPod): TVCalib, YOLO11-x, ByteTrack, OSNet ReID
  analytics/               # Deterministic xG, 12x8 xT, VAEP, PPDA, Field Tilt, Pass Networks, 64d Style Vectors
  agents/                  # 6 MVP Core -> 19-Role Backroom Workforce, Citation/Numeric/Confidence Validators
  delivery/                # Playwright PDF reports (<30s), SHA-256 cached ElevenLabs voice briefs, clip reels
packages/
  contracts/               # Shared JSON Schemas (events.v1, metrics.v1, clips.v1, report.v1)
config/
  roles.yaml               # Canonical 19-agent registry (v2.1 model pins, L0-L3 autonomy)
  tools.yaml               # Default-deny 23-tool permissions contract
db/
  migrations/              # 000_extensions.sql -> 001_core_schema.sql -> 002_complete_19_roles_tables.sql -> 003_rls.sql
  tests/                   # Cross-tenant FORCE RLS verification proof
evals/
  pilot_match_pack/        # Runnable Metrica Sample Game 2 benchmark (1,941 events, 30/30 assertions)
  red_team/                # Automated security, medical gate, minor protection & hallucination test suite
scripts/
  check_env.py             # Tier-0 + AI provider smoke check
```

---

## Verification & Benchmarks

```bash
# 1. Canonical Metrica Sample Game 2 benchmark (30/30 gates)
python3 evals/pilot_match_pack/run_pilot_validation.py

# 2. Backend analytics, ToolGateway & Red-Team compliance suite
pytest -v

# 3. Next.js 15 GAFFER AI OS local dev
cd apps/web && npm install && npm run dev

# 4. Environment & provider smoke test
python3 scripts/check_env.py
```

---

## Deployment Split

- **Vercel (`apps/web`):** Public 3D landing page, zero-login `/demo` Pilot Match Explorer, Supabase Auth SSR, and authenticated Club Intelligence OS workspace.
- **Render (`apps/api`, `services/*`):** FastAPI Core API, deterministic analytics, LangGraph agent orchestrator, and CPU media/delivery workers (`render.yaml`).
- **Supabase (`eu-central-1`):** PostgreSQL 16/17 + `pgvector` + `citext` + Auth + `FORCE ROW LEVEL SECURITY`.
- **Cloudflare R2 (`EU`) + Upstash Redis (`eu-central-1`):** Zero-egress media storage and Arq task queues / 24h search cache.

---

## Attribution & License

Built by **Thaddeus Tagoe** — Founder of **TTECHNOLOGIES**.  
Licensed under the [Apache License 2.0](./LICENSE). GAFFER is an independent open-source football intelligence operating system and is not affiliated with FIFA, UEFA, or any league or governing body.
