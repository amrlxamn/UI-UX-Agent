import { generate as defaultGenerate } from './pipeline.js';
import { decideBrief } from './design-decisions.js';
import { decideWithModel } from './model-decisions.js';

const arms = ['baseline', 'rules', 'contextual', 'impeccable', 'emil'];
const guidance = {
  impeccable: 'Choose a specific concept, type voice and palette; vary spatial rhythm and group content only where useful. Treat these as conditional design heuristics.',
  emil: 'Use motion when it serves feedback or spatial continuity; account for repeated use, touch, keyboard and reduced motion. Treat these as conditional design heuristics.',
};

export async function compareCase({ brief, baseline, references = [], settings, generate = defaultGenerate, decideModel = decideWithModel, selectedArms = arms }) {
  const results = [];
  for (const arm of selectedArms) {
    let stage = 'decision';
    try {
      let direction;
      if (arm === 'rules') direction = decideBrief({ brief, baseline, references });
      if (arm === 'contextual') direction = await decideModel({ brief, baseline, references }, settings);
      if (arm in guidance) direction = guidance[arm];
      stage = 'generation';
      const input = { brief: arm === 'baseline' ? brief : { ...brief, guidance: direction }, baseline, targetStack: 'react-vite' };
      const output = await generate(input, settings);
      results.push({ arm, status: output.ok ? 'completed' : 'failed', stage, input, output });
    } catch (error) {
      results.push({ arm, status: 'failed', stage, error: { message: error.message, code: error.code || null } });
    }
  }
  return results;
}
