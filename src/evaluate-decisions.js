import { buildBaseline } from './pipeline.js';
import { createBriefState } from './brief-state.js';
import { decideBrief } from './design-decisions.js';

export async function evaluate(briefs, fingerprint) {
  const baseline = await buildBaseline(fingerprint);
  baseline.createdAt = fingerprint.extractedAt;
  return {
    method: 'Same frozen briefs and fingerprint; baseline retains inputs only, proposed adds rule-selected decisions.',
    limitations: ['Structural comparison only; no generated artifacts, independent raters, usability outcomes or uplift measured.', 'Keyword selection and conflict detection are incomplete and require human review.'],
    cases: briefs.map((brief) => ({ id: brief.id, baseline: createBriefState({ brief, baseline }), proposed: decideBrief({ brief, baseline }) })),
  };
}
