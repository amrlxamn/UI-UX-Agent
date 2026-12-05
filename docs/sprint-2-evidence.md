# Sprint 2 review evidence

Reviewed 2026-12-04. This is an exploratory pilot, not the controlled evaluation in `.planning/sprint-2/ISSUE-13-PROTOCOL.md`. The completed record is `.planning/sprint-2/results/2026-12-04T07-19-54.519Z/run.json`; the separate post-change record is `.planning/sprint-2/decision-validation/2026-12-04T09-18-26.278Z/run.json`. Both contain prompts and raw responses and should be reviewed for publication before inclusion in a PR. The recorded source hashes and dirty-tree flag do not preserve the full dirty source snapshot.

## Completed comparison

Six fixture briefs, five arms and one randomized trial per cell produced 27 completed and 3 failed cases out of 30. Completion means the pipeline accepted a model response, not that generated code built, satisfied the brief, or worked. Each arm had six cases:

| Arm | Completed | Failed | Calls | Input tokens | Cached input tokens | Output tokens |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Baseline | 6 | 0 | 6 | 116,598 | 104,576 | 22,258 |
| Rules | 6 | 0 | 6 | 121,417 | 112,512 | 21,788 |
| Contextual | 3 | 3 | 9 | 177,725 | 153,856 | 15,318 |
| Impeccable heuristic | 6 | 0 | 6 | 116,784 | 103,808 | 25,093 |
| Emil heuristic | 6 | 0 | 6 | 116,796 | 110,592 | 22,965 |
| Total | 27 | 3 | 33 | 649,320 | 585,344 | 107,422 |

Usage is summed from all 33 recorded call responses; cached input is included in input, not additional to it. These are CLI-reported usage totals, including provider context, not a measurement of brief or reference tokens alone. Cost, actual server model snapshot, seed, temperature and output budget are unavailable or uncontrolled. Contextual includes six decision calls and three generation calls; failures for brand, form and motion occurred at decision validation because the parsed response nested required sibling fields within specifications. The baseline is derived from a local HTML fixture, and references were empty. Impeccable and Emil are short heuristic adaptations, not executions of those tools. Guidance and an extra decision call confound the arms.

In the form case, static inspection of generated `src/App.jsx` shows required controls, media queries and reduced-motion CSS in each of the four completed arms; the contextual case produced no generation. The form brief does not supply its required fields, so preservation cannot be verified. This is a code-only observation: artifacts were not executed or rendered, and no independent human visual ratings, preference scores, accessibility results or quality uplift exist. One trial per cell, incomplete assets and constraints, no safe artifact checks, and no blinded reviewers prevent quality conclusions.

## Decision-only check and running work

The later schema-constrained decision-only check completed 6/6 briefs with six calls, 118,949 input tokens (55,680 cached) and 2,871 output tokens. It has no generation calls and is a separate post-change reliability check, not a replacement for the failed cases or a comparable rerun. Validation enforces structure, known evidence IDs and exact ordered constraints; it cannot establish that a cited principle supports a proposal or that all conflicts were found.

The `09-26-55.475Z` 30-case run was observed in progress: at the time of inspection one case was running and 29 pending. Its state may change; it is not included in the completed-run counts and must be evaluated from its final record separately.

## Implementation and research review

The opt-in model path preserves exact constraints and validates response structure and evidence ID membership; reference selection is a coarse component-word match. The Codex client ignores the temperature option supplied by the decision API, so the requested value is not controlled. Its timeout sends SIGTERM without a subsequent forced termination if the child does not exit, so a stuck child can outlive the intended timeout. These are review limitations; offline tests do not establish live reliability or semantic grounding. The generation adapter injects guidance in the brief while retaining the existing generation template; it does not isolate the effect of a single design principle.

`.planning/sprint-2/VISUAL-PILOT.md` records provisional model observations of eight local Linear and Framer screenshots. They are not human ratings, verified excellence examples, or permission to redistribute assets. The Studio Null candidate has no successful rendering or verified award attribution. The V2 contract requires an actual valid fingerprint, source and evidence alongside analysis; neither observed site has a verified extracted fingerprint. The fixture fingerprint is unrelated. Therefore no real V2 record can yet be supported. Remaining work: capture and validate each site's own fingerprint and provenance; establish screenshot rights; verify interactions and motion; collect a matched, verified excellence specimen and consented rejection examples; document unknowns and keep quality unrated until supported. A complete study also needs held-out material, repeated trials, safe artifact checks, calibrated blinded independent reviewers, and recorded costs.

## Verification and PR scope

`npm test` passed on Node 26.8.1: 97 scraper tests and 19 root tests, including fixture fingerprint validation. These are offline tests; no live calls were made for this review.

Candidate implementation files: `src/codex-client.js`, `src/model-decisions.js`, `src/comparison-adapter.js`, `src/pipeline.js`, `test/codex-client.test.mjs`, `test/model-decisions.test.mjs`, `test/comparison-adapter.test.mjs`, `test/codex-pilot.test.mjs`, `package.json`, and `README.md`. Evaluation materials include this report, `.planning/sprint-2/ISSUE-13-PROTOCOL.md`, `DESIGN-RESEARCH.md`, `VISUAL-PILOT.md`, `BENCHMARK-READINESS.md`, `DECISION-VALIDATION.md`, frozen inputs and rubric, and the completed result records after content review. The pilot and validation scripts are supporting runner files; review their provenance separately and preserve any in-flight result files. Other untracked planning and tool configuration files are not implicitly part of this PR. The timeout limitation and publication review remain open before declaring the whole increment ready to merge.
