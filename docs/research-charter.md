# Research charter — Sprint 0

Goal: a standalone professional UI/UX agent, not a screenshot-to-code generator. Preserve Reference Intelligence V2. DeepSeek Harness is a candidate runtime, not a proven quality improvement.

## Questions and sources

- Human-centered design: [ISO 9241-210](https://www.iso.org/standard/77520.html), [Double Diamond](https://www.designcouncil.org.uk/our-resources/the-double-diamond/), [Nielsen heuristics](https://www.nngroup.com/articles/ten-usability-heuristics/), [WCAG 2.2](https://www.w3.org/TR/WCAG22/). Map discovery, definition, architecture, creative direction, execution and iteration to evidence-backed decisions.
- Context: [Lost in the Middle](https://arxiv.org/abs/2307.03172), [Dense X Retrieval](https://arxiv.org/abs/2312.06648), [LLMLingua](https://arxiv.org/abs/2310.05736). Test selective retrieval and structured state against full context; preserve exact requirements.
- Tools: [ReAct](https://arxiv.org/abs/2210.03629), [Toolformer](https://arxiv.org/abs/2302.04761). Test observation-driven revision and selective tool exposure against single-shot generation and all-tools exposure.
- Runtime: [DeepSeek Harness](https://github.com/deepseek-ai/deepseek-harness). Pin a revision, inspect documented extension points and test isolated adapter compatibility; keep model and runtime comparisons separate.
- Reliability: [tau-bench](https://arxiv.org/abs/2406.12045). Repeat trials; score finished artifacts rather than completion claims.

These sources motivate hypotheses, not demonstrated improvements for this project. Record source/version, access date, evidence excerpt or locator, applicability, limitations and contrary findings before promoting any claim to a design rule.

## Dataset policy

Separate human design references, implementation examples, human preferences, and evaluation tasks. Use V2 trend/excellence/rejection records; retain evidence and unrated states. Record creator, URL, revision, license, asset rights, capture date, permitted uses, attribution and split. Quarantine ambiguous rights; public access is not training permission. Deduplicate by domain, template ancestry and brief; keep evaluation families out of retrieval and fine-tuning. No bulk collection or weight training in Sprint 0.

Candidate sources: [Frontier Design Benchmark](https://huggingface.co/datasets/contra-labs/Frontier-Design-Benchmark) for expert preferences; [Design2Code](https://huggingface.co/datasets/SALT-NLP/Design2Code) for implementation fidelity; [WebSight](https://huggingface.co/datasets/HuggingFaceM4/WebSight) for synthetic implementation examples only after rights and quality review. Freeze private unseen briefs for originality evaluation. Do not infer underlying asset licenses from dataset-level licenses.

## Experimental protocol (proposed, pre-run)

Pilot six frozen task briefs: original brand landing page, editorial site, product dashboard, responsive form, existing design-system edit, and motion-focused interaction. Use three independent trials per condition, reset workspace, same model/version, brief, assets, budget and grader. Record seed where supported, runtime revision, prompt/tool versions, tokens, latency, calls, failures, and rendered artifact paths. No cherry-picking. Hold a separate unseen set for final comparisons; expand sample before strong claims.

Baseline A: existing single-reference V1 pipeline. B: V2 retrieved principles. C: B plus rejection examples. D: C plus bounded render/validate/revise. Test context and tool ablations independently afterward. Compare Harness adapter with equivalent existing execution only after capability parity. Report failures and trade-offs; no claimed uplift without measurements.

Objective gates: builds, requested interactions, responsive layout, accessibility checks, preserved constraints. Human review: blind randomized pairwise comparisons, ties permitted, assess brief fit, originality, hierarchy, typography, composition, motion purpose, usability and polish independently; retain rationales and disagreement. AI judges are supplementary and calibrated against humans. Do not penalize a pattern merely because it is common; judge suitability. Report pass rate, preference win/tie/loss counts and cost per successful result. Synthetic users are not real user research.

## Baseline and definition of done

At commit 8afa860, local npm test passed 99 tests (91 scraper/V2, 8 CLI). Tests are offline; no live model or rendered artifact validation. V2 schema and validator exist but are not wired into generation or populated libraries. CI previously selected only V1 smoke and CLI tests. Sprint 0 changes CI to invoke the full suite. Remaining gaps: rendered reference analysis, rights-cleared corpus, retrieval, functional rendering and critic loop, isolated Harness adapter, calibrated human evaluation.

A sprint increment requires linked issue, reproducible evidence, tests, limitations and review; no automatic merge. Sprint 0 review must approve the pilot protocol and prioritize Sprint 1 before implementation claims.
