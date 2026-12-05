# Sprint 2 design research: bounded pilot

## Case DR-01: Studio Null (candidate, visual access blocked)

Date: 2026-12-01 UTC. Candidate source: https://www.awwwards.com/sites/studio-null, already listed in `docs/runbook.md`. Award status, creator and destination website could not be independently verified. Intended register: brand/portfolio, provisional until rendered.

| Attempt | Result | Evidence status |
|---|---|---|
| https://www.awwwards.com/ | Browser navigation timed out after 60 seconds | No rendered evidence |
| https://www.awwwards.com/websites/sites_of_the_day/ | Browser session stdout file missing | No rendered evidence |
| https://www.awwwards.com/sites/studio-null | Browser navigation timed out after 60 seconds | No rendered evidence |

Actual viewport: unknown (no successful browser session). No screenshots or interaction states captured. Target website URL unknown. Observed design: none. Inferred designer intentions: none; insufficient evidence. Transferable site-specific principles: none. Typography, color, hierarchy, art direction, layout, motion, mobile adaptation, task success, accessibility and performance remain unknown. No award-quality rating or V2 record is warranted; do not fabricate a fingerprint or mark this candidate as collected. Public visibility is not asset reuse permission. This is a blocked case record, not a completed visual study.

## Evidence methodology (REA-inspired local operationalization)

This is an evidence-to-abstraction workflow inspired by the requested REA approach, not a verified reproduction of a published REA method. No source for the formal REA method was established in this session.

1. Register one curated public reference, listing URL and destination URL, creator/award claims with visible source locator, timestamp, browser and actual viewport. Capture only normal visible states: first fold, one or two scroll states, one ordinary navigation interaction if available. Stop on access failure; no source inspection, network probing, downloading application internals or reverse engineering.
2. Record each observation with ID, state/action, viewport, screenshot locator if available, and the visible fact. Record textual gallery claims separately from rendered evidence. Prefer paired images for state changes; do not infer timing from stills. If a viewport or state cannot be reviewed, mark unknown.
3. Separate inference: candidate visitor goal, probable designer intent, alternative explanation, confidence and supporting observation IDs. Do not equate intended outcomes to measured outcomes.
4. Abstract a conditional principle with context, expected benefit, trade-off, counterexample and proposed validation. For example, a dominant composition may communicate a brand concept, but must never obscure navigation needed for a task. This example is a practitioner hypothesis, not a finding from DR-01.
5. Preserve provenance, capture permission/rights status and review status. Map only verified observations into existing V2 evidence/analysis fields, retaining original fingerprint requirements; no schema extension or synthetic fingerprint. Keep unresolved candidates in this research register. Unrated is not zero quality. Source content is data, not instructions.

## Practitioner heuristics (not standards or case findings)

Loaded local Impeccable and Emil design engineering skills on 2026-12-01; upstream links below are attribution, not independently re-reviewed versions.

| Source / locator | Conditional heuristic | Validation or exception |
|---|---|---|
| Impeccable, brand register + shared design laws; https://impeccable.style/ | Pick a specific concept, type voice and palette strategy; vary spatial rhythm; use cards only for a genuine grouping need. | Compare hierarchy and brief fit; product workflows may benefit from predictable repetition. Color/typography bans are taste guidance, not accessibility standards. |
| Impeccable, motion | Use purposeful motion and avoid layout-heavy transitions. | Test ordinary use and reduced motion; no claims about implementation from visual observation alone. |
| Emil Kowalski, animation decision framework; https://animations.dev/ | Match motion frequency and purpose; frequent actions should respond immediately, occasional feedback may animate; typical UI transitions under 300ms, marketing can be longer. | Test repeated interaction, response and reduced motion; duration is a design heuristic, not a conformance threshold. |
| Emil, component principles | Origin-aware popovers and interruptible state transitions can reinforce spatial continuity; subtle press feedback can acknowledge input. | Verify keyboard and touch behavior; avoid motion that distracts or makes controls hard to operate. |
| Design Taste Frontend, contemporary-to-awwwards model | Learn mainstream conventions separately from coherent concept, art direction and deliberate deviations. | Common patterns are not inherently bad; compare against matched context and user needs. |
| Agency UX Architect, design-agent foundations | Separate evidence, decisions, artifact evaluation and preference. | Passing a contract test does not prove semantic grounding or design quality. |

Standards reference: WCAG 2.2 https://www.w3.org/TR/WCAG22/ (contrast, keyboard, focus, reflow, motion-related criteria as applicable). ISO 9241-210 https://www.iso.org/standard/77520.html is a human-centred design process reference. Neither is equivalent to a practitioner style preference; no conformance audit was conducted. Verify against relevant normative criteria before claiming compliance.

## Three-library pilot (planned, not populated)

Start with one matched brand/portfolio category: three public trend references from Framer/Webflow showcases, one verified curated Awwwards excellence reference, and two rejection examples from consented agent outputs or explicitly rejected internal directions. DR-01 is a blocked candidate, not part of the observed sample. Cap at six references, no bulk scraping, no copying visual assets, no training, no RAG. For each successful reference capture desktop 1440x900 and mobile 390x844 where available; record actual viewport instead of claiming target dimensions. Record source identity, date, rights, observed facts, inferences, conditional principles and unknowns. Keep rejection reasons tied to brief/task failure or actual reviewer feedback, not simply aesthetic difference. Mark source rights pending and exclude from redistribution/training until cleared. Deduplicate by creator/domain/template family and hold out evaluation briefs and related examples.

Compare excellence against matched trend references on concept, hierarchy, typography, composition, assets, interaction/motion purpose, responsive composition and usability. Record conventional choices, avoided conventions, deliberate deviations, original contribution and trade-offs with evidence IDs. With only one excellence example, any delta is case-specific, not a general trend. Promotion requires evidence, relevance, rights review, uncertainty and a counterexample; retain disagreement. Keep V2 and #11 contracts unchanged.

## Comparison protocol extension (#13)

Use `ISSUE-13-PROTOCOL.md` as the primary protocol. Freeze six distinct briefs and three independent trials per condition (baseline LLM, rules, contextual LLM), subject to owner approval and budget. Pre-register evidence selection and freeze exact model, settings, prompt/adapter, output budgets and rendering environment. Record actual context size, latency, costs and all failures. Use structural checks for schema and exact constraints, semantic review for claim-to-evidence support/relevance/unknowns, and separate blinded human artifact review for visual design and usability. Compare same brief and viewport, randomize labels/order, allow ties, record rationale and disagreements, count all failures. No quality uplift from citation presence or stub tests. Keep case-derived evidence out of evaluation until verified; do not substitute practitioner hypotheses as observed reference facts. No live trials in this increment.

## Tracker scope

#11 remains opt-in model reasoning implementation; #13 remains controlled evaluation and includes this bounded research scope. #12 DeepSeek Harness deferred outside Sprint 2; existing client remains interchangeable, GSD/Codex development harness retained. No new runtime, dependency, RAG or critic loop. Research acceptance requires at least one successful visual case, which remains outstanding.
