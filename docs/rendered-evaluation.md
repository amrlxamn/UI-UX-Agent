# Paired rendered evaluation protocol

This is a proposed protocol, not a completed evaluation or quality claim. Freeze briefs, assets, prompts, versions, model/provider, sampling settings, budgets, viewport sizes, and scoring criteria before running. Use separate clean workspaces and independent trials for each condition. For each brief, pair a baseline implementation with an agency implementation under the same generation and preview conditions; record every failure, retry, elapsed time, token usage and cost where available. The agency uses two calls, so disclose its additional cost and do not attribute a difference to a single component. Avoid leaking condition labels to reviewers; randomize A/B order independently for each pair and keep the key separate until ratings are complete.

Reviewers should inspect desktop (1440x900) and mobile (390x844) renders, interaction and keyboard behavior with the same browser and settings. Record artifact hashes, screenshots, browser and environment, objective checks for each exact constraint, visual hierarchy, content and interaction, and each reviewer's preference (A, B, tie or unable to judge), rationale and confidence. Record disagreements before discussion. Report completion and failure rates, paired wins/ties/losses, missing data, and cost per successful result; do not infer usability, accessibility compliance, statistical significance or uplift from an unrepresentative pilot. Retain prompts and outputs only where privacy and rights permit.

## Manual preview

Generated HTML is untrusted executable content. First inspect the JSON and source in a text editor, including scripts, links, forms, remote resources and requests. Never install or run generated package scripts. Use a disposable, offline virtual machine with no shared folders, credentials or sensitive files and a browser; disable networking at the VM level before transferring the inspected HTML into it. A browser can execute JavaScript even when opening a local file, so use the disposable VM even for static-looking content. Take screenshots inside the VM and export only reviewed screenshots. Delete the VM after use. This is a manual isolation procedure, not a guarantee of safety; VM escape and malicious content remain risks.

On the host, after reviewing `result.json`, extract the source to a new file without overwriting an existing file:

```sh
node --input-type=module -e 'import {readFileSync,writeFileSync} from "node:fs"; const r=JSON.parse(readFileSync("result.json","utf8")); writeFileSync("candidate.html",r.implementation.html,{flag:"wx"})'
shasum -a 256 result.json candidate.html
```

Transfer `candidate.html` into the offline disposable VM by the VM's approved one-way transfer method, open it there with the VM browser, and capture desktop and mobile screenshots. Repeat for the paired baseline using identical VM and browser settings. Record any external assets that fail offline as missing, not as a successful render. This repository does not automate VM creation, browser execution, screenshot capture, blinding, rating or security review. No live or rendered evaluation has been performed as part of this implementation.
