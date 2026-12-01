# Sprint 1 local increment

Date: 2026-12-01

The parent fetched and verified acceptance criteria for issues #7, #8 and #9. Source passages and applicability are recorded in SOURCE-REVIEW.md. Seven agent-reviewed rules cover discovery, information architecture, visual hierarchy, typography, accessibility, interaction and motion; external review remains pending. No unverified source is activated.

`decideBrief` in `src/design-decisions.js` selects rules offline using bounded keyword matching and returns structured actions with sources, caveats, exact constraints, V1 baseline and validated V2 records. Unknowns and detectable direct negations are flagged for human review. Selection is heuristic, assumes possible web applicability when platform is unspecified, and cannot identify all conflicts or verify compliance. Existing generation remains unchanged; callers may use the returned baseline and decisions as inputs to their own integration.

Run `node scripts/evaluate-decisions.mjs` for a deterministic comparison using six frozen local briefs and one fixed fingerprint. Both conditions use the same inputs and V1 baseline; the proposed condition adds rule-selected decisions. This is a structural comparison, not a generated-artifact, human preference, usability or quality evaluation. It establishes no uplift. The fixtures are examples, not private unseen briefs, and the baseline timestamp is fixed to the fingerprint capture time for reproducibility.

Tests were added first and failed because the new modules did not exist. See the current `npm test` result for the final gate. The broader charter's independent trials, artifact checks, human comparisons and formal project-owner approvals remain outstanding; this increment does not claim them.
