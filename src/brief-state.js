import { validateReferenceIntelligence } from '../scraper/src/reference-intelligence.js';

const stages = new Set(['discovery', 'definition', 'architecture', 'direction', 'execution', 'iteration']);

function invalid(message) {
  const error = new Error(message);
  error.code = 'brief-state.invalid';
  throw error;
}

export function createBriefState({ brief, baseline = null, references = [], decisions = [] } = {}) {
  if (!brief || typeof brief !== 'object' || typeof brief.id !== 'string' || !brief.id ||
      typeof brief.brief !== 'string' || !brief.brief || !Array.isArray(brief.constraints) ||
      !brief.constraints.every((item) => typeof item === 'string')) {
    invalid('brief must include an id, text and string constraints');
  }
  if (!Array.isArray(references) || !references.every((record) => validateReferenceIntelligence(record).ok)) {
    invalid('references must be valid V2 records');
  }
  if (!Array.isArray(decisions) || !decisions.every((decision) =>
    decision && stages.has(decision.stage) && typeof decision.rationale === 'string' &&
    decision.rationale.length > 0 && Array.isArray(decision.constraints) &&
    decision.constraints.every((constraint) => brief.constraints.includes(constraint)))) {
    invalid('decisions must have a stage, rationale and unchanged brief constraints');
  }
  try {
    return structuredClone({ brief, baseline, references, decisions });
  } catch {
    invalid('brief state must be cloneable');
  }
}
