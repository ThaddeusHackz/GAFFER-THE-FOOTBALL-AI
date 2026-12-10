# Contributing to GAFFER

1. Read `docs/17-master-ai-build-prompt.md`, `docs/05a-tool-permissions-contract.md`, and `docs/10a-agreed-mvp-schedule.md`.
2. Branch off `main` using descriptive names (`feat/...`, `fix/...`, `docs/...`).
3. Every pull request must pass:
   - `python3 evals/pilot_match_pack/run_pilot_validation.py`
   - `pytest -v` (analytics, tool gateway, citation validators, and red-team compliance suite)
   - `cd apps/web && npm run typecheck && npm run build`
4. Keep `config/roles.yaml` and `config/tools.yaml` in strict 1:1 parity.
