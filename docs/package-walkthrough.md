# Beginner package walkthrough

This unpublished Node 20+ package offers an offline rules API, model-assisted decisions, and an agency workflow that returns a proposed HTML implementation. Models and providers are interchangeable through an injectable chat function. Codex is the first skill integration tested here; other native skill integrations have not been tested. ChatGPT is used for this project's development and benchmarks, not required by the product.

From the repository, run `npm pack --pack-destination /tmp`. In a separate project install the resulting tarball with `npm install /tmp/ui-ux-agent-0.1.0.tgz`, then run `./node_modules/.bin/uiux --help`. npm must be able to obtain `css-tree` and its dependencies. No publication is needed.

For Codex skill guidance, run `./node_modules/.bin/uiux install-skills` in that project. It creates `.codex/skills/uiux-design` and refuses to overwrite a different skill. Repeating it with identical contents is safe. Restart Codex if necessary and invoke `$uiux-design`. This is guidance, not a service.

Create `brief.json`:

```json
{"brief":{"id":"studio","brief":"Design a small studio portfolio.","constraints":["Keyboard accessible navigation"]},"baseline":null,"references":[]}
```

For a custom provider create `provider.mjs` in your project. This example uses an OpenAI-compatible HTTP endpoint; configure your own endpoint, credentials, model, and response parsing for your provider. Provider modules are trusted local code and run with your user's permissions. Do not use an untrusted module.

```js
export async function chat({ model, messages, outputSchema }) {
  const response = await fetch(process.env.PROVIDER_URL, {
    method: 'POST',
    headers: { 'content-type': 'application/json', authorization: `Bearer ${process.env.PROVIDER_KEY}` },
    body: JSON.stringify({ model, messages, response_format: { type: 'json_schema', json_schema: { name: 'result', strict: true, schema: outputSchema } } })
  });
  if (!response.ok) throw new Error(`Provider returned ${response.status}`);
  const data = await response.json();
  return { content: data.choices[0].message.content, model: data.model, usage: data.usage };
}
```

Run `./node_modules/.bin/uiux design --input brief.json --provider ./provider.mjs --model YOUR_MODEL` for validated decisions, or `./node_modules/.bin/uiux agency --input brief.json --provider ./provider.mjs --model YOUR_MODEL > result.json` for decisions and generated HTML. Set `PROVIDER_URL` and `PROVIDER_KEY` in the environment first. The example is an adapter template, not a claim that every compatible service implements structured output identically. A provider can instead implement its own transport and validation; it receives `{model, messages, outputSchema, ...options}` and returns `{content: JSON_STRING, model, usage}`. Errors propagate. The schema and local validation still apply. Without `--provider`, the optional default uses an installed, authenticated Codex CLI; `--model` selects its model. Never invoke the CLI from inside a model provider.

Library use:

```js
import { runAgency } from 'ui-ux-agent/agency';
import { chat } from './provider.mjs';
const result = await runAgency(input, { chatImpl: chat, model: 'YOUR_MODEL' });
```

`decideWithModel` from `ui-ux-agent` accepts the same `chatImpl` and `model` options. `decideBrief` from `ui-ux-agent/decisions` is offline. Agency makes two sequential calls; the second receives the validated decisions and exact brief. The result includes constraints, evidence, unknowns, conflicts, source and notes. Exact constraint preservation is structural, not proof the generated page satisfies them. Check content, dependencies, external requests, accessibility, and code before any preview. Neither command runs generated HTML. See [evaluation protocol](rendered-evaluation.md) for a controlled manual preview and comparison. Legacy `uiux --brief ... --url ...` uses a separate older Ollama pipeline; it has different safety limitations and is not the agency workflow.
