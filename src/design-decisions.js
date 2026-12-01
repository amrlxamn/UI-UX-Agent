import { createBriefState } from './brief-state.js';

export const principles = [
  { id: 'discovery', topic: 'UX discovery', stage: 'discovery', action: 'Identify affected users and their needs before settling the problem definition.', applicability: 'Projects with a problem to investigate.', caveat: 'A prompt for research, not evidence that research occurred.', source: { url: 'https://www.designcouncil.org.uk/resources/the-double-diamond/', locator: 'How to use the Double Diamond: Discover and Define' }, reviewStatus: 'agent-reviewed' },
  { id: 'structure', topic: 'information architecture', stage: 'architecture', action: 'Organize content into meaningful sections with logically nested headings.', applicability: 'Web pages and applications with structured content.', caveat: 'Heading structure alone does not establish accessible navigation.', source: { url: 'https://www.w3.org/WAI/tutorials/page-structure/headings/', locator: 'Overview and Heading ranks' }, reviewStatus: 'agent-reviewed' },
  { id: 'hierarchy', topic: 'visual hierarchy', stage: 'direction', action: 'Put the most relevant information first and use meaningful headings to show structure.', applicability: 'Content-led web interfaces.', caveat: 'Priority must be established with users and stakeholders.', source: { url: 'https://www.w3.org/WAI/tips/writing/', locator: 'Put the important information first; Use headings to convey meaning and structure' }, reviewStatus: 'agent-reviewed' },
  { id: 'typography', topic: 'typography', stage: 'execution', action: 'Plan for text to resize to 200 percent without losing content or functionality.', applicability: 'Web text and text controls.', caveat: 'WCAG 1.4.4 excludes captions and images of text; verify the full criterion.', source: { url: 'https://www.w3.org/WAI/WCAG22/Understanding/resize-text.html', locator: 'Success Criterion 1.4.4 Resize Text' }, reviewStatus: 'agent-reviewed' },
  { id: 'keyboard', topic: 'accessibility', stage: 'execution', action: 'Make functionality operable through a keyboard interface.', applicability: 'Web functionality.', caveat: 'The criterion has an exception; this decision does not establish WCAG conformance.', source: { url: 'https://www.w3.org/TR/2024/REC-WCAG22-20241212/#keyboard', locator: 'Success Criterion 2.1.1 Keyboard' }, reviewStatus: 'agent-reviewed' },
  { id: 'feedback', topic: 'interaction', stage: 'direction', action: 'Give timely, appropriate feedback about system status during user actions.', applicability: 'Interfaces with actions or changing status.', caveat: 'A heuristic, not a guarantee of usability.', source: { url: 'https://www.nngroup.com/articles/ten-usability-heuristics/', locator: '1. Visibility of System Status' }, reviewStatus: 'agent-reviewed' },
  { id: 'motion', topic: 'motion', stage: 'execution', action: 'Provide a way to disable nonessential motion triggered by interaction.', applicability: 'Interaction-triggered motion on the web.', caveat: 'WCAG 2.3.3 is Level AAA and has an essential-motion exception; automatic animation has different criteria.', source: { url: 'https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions', locator: 'Success Criterion 2.3.3 Animation from Interactions' }, reviewStatus: 'agent-reviewed' },
];

export function decideBrief({ brief, baseline = null, references = [] } = {}) {
  const state = createBriefState({ brief, baseline, references });
  const input = [brief.brief, ...brief.constraints].join(' ').toLowerCase();
  const known = /\b(brand|editorial|publication|dashboard|form|application|design system|interaction|motion|animation|website|web|page)\b/.test(input);
  const selected = known ? principles.filter((p) => p.reviewStatus === 'agent-reviewed' &&
    (p.id !== 'motion' || /\b(motion|animation|animated)\b/.test(input)) &&
    (p.id !== 'feedback' || /\b(dashboard|form|application|interaction|motion)\b/.test(input))) : [];
  const decisions = selected.map((p) => ({ stage: p.stage, principleId: p.id, action: p.action, rationale: `${p.applicability} Review for: ${brief.brief}`, constraints: [...brief.constraints], source: { ...p.source }, caveat: p.caveat, reviewStatus: p.reviewStatus }));
  const conflicts = [];
  for (const [index, constraint] of brief.constraints.entries()) {
    for (const other of brief.constraints.slice(index + 1)) {
      const normalize = (s) => s.toLowerCase().replace(/\b(do not|don't|no|never)\b/g, '').replace(/[^a-z0-9 ]/g, '').replace(/\s+/g, ' ').trim();
      const negated = (s) => /\b(do not|don't|no|never)\b/i.test(s);
      if (normalize(constraint) === normalize(other) && negated(constraint) !== negated(other)) conflicts.push({ constraints: [constraint, other], status: 'needs-review' });
    }
  }
  return { ...state, decisions, unknowns: ['Target users and research evidence are unspecified.', 'Platform and content priorities require confirmation.', ...(!known ? ['Brief type is not recognized; no principles selected.'] : [])], conflicts };
}
