# Issue #13 comparison protocol (proposed, not run)

Freeze a versioned set of briefs and exact constraints, the V1 baselines, any V2 records, prompts, code revision and evaluation rubric before trials. Include distinct task types and held-out briefs; record the sampling and any exclusions. Do not use private or unapproved materials. Obtain owner approval before a live evaluation.

For each brief compare three conditions:

1. Baseline LLM: the existing `generate` call with brief, V1 baseline and target stack only.
2. Rules: `decideBrief` on the same brief and baseline, then provide its decisions to a fixed generation prompt.
3. Contextual LLM: `decideWithModel` on the same brief, baseline and frozen references, then provide its validated specifications to that same fixed generation prompt.

The existing generator does not accept either decision payload. Before running, implement and freeze an evaluation-only adapter and identical generation template for conditions 2 and 3, and document how its differences from condition 1 affect interpretation. Preserve the unmodified baseline prompt for condition 1. Record full prompts and inputs for each condition; do not silently alter the production baseline. Separate decision-stage model calls and their token/time costs from generation costs. Include failures and malformed outputs in the denominator; do not retry selectively or replace failures with stubs.

Use the same model and version, endpoint, temperature, target stack, output budget, reference assets, environment and generation settings for all conditions; record unsupported controls and actual API responses. Fix seeds if supported, otherwise record nondeterminism. Run the same prespecified number of independent trials per brief and condition in randomized order. Save timestamped input hashes, revision, settings, model identity, raw responses, validated decisions, generated artifacts, usage, latency and errors in a local results directory. Keep secrets out of records.

Apply the same automated artifact checks to every successful output and report failures separately. Blind and randomize artifact identities for independent reviewers, using a frozen rubric for brief and constraint adherence, flow and information architecture, visual direction, interaction, accessibility and usability. Record ties, reviewer rationales and disagreements. Summarize per-brief results, pass rates, pairwise wins/ties/losses, uncertainty appropriate to sample size, total and per-success cost, and limitations. Distinguish structural decision validation from demonstrated design quality or user outcomes. No uplift claim is justified by offline stubs or without measured results.

Current gaps: frozen evaluation set, adapter and common generation prompt, artifact checks, trial count, rubric calibration, independent reviewers, pricing and owner approval are not yet established. No live calls or comparisons have been performed for this protocol.

## One-brief attempt update

The user authorized a limited live attempt; see `INCREMENT-RESULTS.md` and the recorded run for its failures. Settings v2 freeze the requested Codex model alias, explicit CLI options, unsupported controls and the prespecified order. This exploratory attempt has one trial, no randomized order and no human ratings, so it does not satisfy the full comparative protocol above. The server snapshot, price and actual model availability remain unverified. Heuristic adaptations are separate from the three requested conditions and were not run.
