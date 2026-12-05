# UI/UX Designer AI Agent (P1)

A multi-agent design assistant. P1 ships a single-reference stub:
one awwwards URL in -> one React/Vite + screenshot out, anchored to
a 1-reference baseline.

Source plan: `../.claude/plans/ui-ux-designer-agent.md` (P1-P5).
Locked decisions: `docs/decisions.md` (mirror of `../.claude/plans/DECISIONS.md`).

## Layout

```
ui-ux-agent/
  scraper/         # Fastify service: awwwards search + scrape + fingerprint
    src/
      awwwards.ts  # search + site fetch (URL only, no live calls in CI)
      extract.ts   # palette/type/grid/motion fingerprint from HTML+CSS
      screenshot.ts# Playwright screenshot capture
      serve.ts     # Fastify entrypoint: POST /scrape, GET /healthz
    fixtures/      # offline HTML+CSS used by the smoke test
    test/          # node --test smoke tests
  n8n/
    workflows/     # exported n8n workflow JSON (v0.1)
  schema/          # fingerprint, baseline, and reference-intelligence JSON Schemas
  scripts/         # helper scripts (offline smoke, ollama probe)
  docs/            # runbook, decisions, P1 acceptance gate
  .env.example
  docker-compose.yml
  AGENTS.md        # coding conventions
```

## What runs in P1

- `docker compose up` brings up n8n, postgres, qdrant, scraper.
- n8n exposes a chat webhook that accepts `{ mode: "B", brief, targetStack }`.
- Scraper service hits awwwards once, extracts a fingerprint, returns it.
- n8n sends fingerprint + brief to Ollama (cloud or local) and renders a
  React/Vite stub. Output: code bundle + screenshot.

## What does NOT run in P1

- 3-reference baseline merge (P2).
- Mode A clone pipeline (P3).
- Critic loop (P2 / P4).
- Figma export, 3D primitives, multi-LLM routing (P4-P5).

These are stubbed but the seams are in place.

## Quick start (outside this sandbox)

```bash
cd ui-ux-agent
cp .env.example .env             # fill OLLAMA_API_KEY, POSTGRES_PASSWORD
docker compose up -d
curl -fsS http://localhost:3000/healthz
# Open n8n at http://localhost:5678, import n8n/workflows/uiux-p1-modeB.json
# Trigger via the chat webhook.
```

## Reference Intelligence v2 foundation

`schema/reference-intelligence.schema.json` defines records for three separate reference libraries:

- `trend`: contemporary Framer, Webflow, and comparable production work
- `excellence`: deeply analyzed award-level work and its Awwwards delta
- `rejection`: generic, unsuccessful, or deliberately rejected patterns

`scraper/src/reference-intelligence.js` creates and validates deterministic records while preserving the complete schema-v1 fingerprint. Records support identity, design, motion, taste, canonical quality dimensions, screenshots, motion traces, videos, and source-material provenance. Collection and AI analysis are not part of this foundation.

## Offline test suite

```bash
npm test
```

This runs the extractor, Reference Intelligence, pipeline, and Ollama-client tests against deterministic fixtures. No Docker, Ollama, or network access is required.

### Opt-in model design decisions

`decideBrief` remains the offline rules path. To request structured model proposals explicitly, call `decideWithModel({ brief, baseline, references }, { model, ...clientOptions })` from `src/model-decisions.js`. The brief has `id`, `brief`, and `constraints`; references must be valid V2 records. This opt-in path uses the authenticated Codex CLI with ChatGPT, in an ephemeral read-only session, and ignores user configuration. Install and authenticate Codex separately; no credentials are passed by this project. The older Ollama pipeline and n8n workflow are legacy and are not the Sprint 2 model path. This API does not change the CLI generator or automatically feed decisions into generated files.

The response includes proposed user flows, information architecture, art direction, typography, layout and interaction, with rationales and evidence IDs, exact constraints, unknowns and conflicts. It rejects malformed responses, altered constraints and unknown evidence IDs. Reference selection uses an exact component-word overlap with the brief, at most five records, and exposes only constrained structural fields; reference prose, URLs and font names are excluded. This is a coarse relevance heuristic, and evidence IDs validate provenance rather than the truth or relevance of a proposed decision. Review decisions, unresolved requirements and conflicts before use. Model failures are returned as errors; there is no automatic fallback.

### Sprint 2 comparison pilot

The frozen one-brief pilot uses `node scripts/codex-pilot.mjs` and records prompts, responses or errors, input hashes and timing under `.planning/sprint-2/results/`. It uses the ChatGPT Codex CLI for all three conditions, while leaving the legacy baseline generation prompt unchanged. The frozen configuration records requested model alias and unsupported controls; CLI authentication and a usable sandbox are required. This pilot is not a visual evaluation or a quality claim. See `.planning/sprint-2/ISSUE-13-PROTOCOL.md` and `.planning/sprint-2/INCREMENT-RESULTS.md`.
