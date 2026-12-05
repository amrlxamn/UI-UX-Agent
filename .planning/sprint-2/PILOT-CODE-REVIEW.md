# Preliminary code-only pilot comparison

Source: `results/2026-12-04T06-14-36.767Z/run.json`, form brief, one trial each for rules, baseline and contextual. All three returned parsed file arrays marked completed; that is not a build or functional check. The brief does not identify the required fields or application purpose. No artifact was executed, rendered, scored or assessed by independent reviewers. The following observations map to the frozen rubric but are not its human ratings or visual judgments.

| Rubric dimension | Static code observations and limits |
| --- | --- |
| Exact constraints and brief fit | All three include application forms and required controls. The supplied field list is absent, so preservation of required fields cannot be determined. All use invented application content. |
| Information hierarchy and flow | All define headings and a form. Rules groups fields into two named sections; contextual defines three sections; baseline uses a single application form heading. Reading order and actual usability remain untested. |
| Visual direction and composition | All include layout and styling code. CSS alone cannot establish rendered composition, font availability or visual quality. Unassessed. |
| Interaction and feedback | All contain submit state and status markup. Rules and baseline rely on native required validation; contextual adds custom error messages, an alert summary and focus management. These are code features, not verified behavior. |
| Responsive behavior | Each contains a 700px media query changing layout; actual overflow, scaling and operation remain untested. |
| Accessibility and usability | All contain labels and required controls. Contextual additionally defines error associations and focus handling; rules and contextual include reduced-motion CSS. Neither the absence of those features in another output nor their presence establishes accessibility or usability. Keyboard, contrast, screen reader and zoom behavior are untested. |

No preference, numerical score, uplift, or causal claim is warranted. Contextual includes an additional model decision call, and arms differ in supplied guidance; the fixture baseline is not a real visual reference. The order was fixed and sample size is one per arm. Impeccable and Emil were not run in this pilot.

The earlier `06-09-14.527Z` attempt had three initialization failures with model alias gpt-5.4. The `06-11-29.713Z` attempt used gpt-6.1-terra and had two completed generations and a contextual decision validation failure. They remain separate attempts, not retries to erase failures. The successful record has four calls, including contextual decision and generation; usage and duration are recorded per call, while prices and resolved model snapshot are unavailable.
