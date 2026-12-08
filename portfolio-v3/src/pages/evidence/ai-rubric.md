---
layout: ../../components/DocLayout.astro
title: AI evaluation rubric
description: A seven-dimension rubric for scoring AI-generated QA artefacts, with score anchors and a failure taxonomy.
kind: template
---

> **Provenance:** these are the seven dimensions I used in my prompt & context engineering capstone, which evaluated AI-generated test plans for an LMS Tutor Portal access-control problem ([case study](/projects/tutor-portal-ai-capstone)). The anchors and taxonomy below are a reusable template written for this site.

## How to use it

- Score each dimension **0–3** against the anchors, *before* reading other evaluators' scores.
- Every score below 3 needs a one-line justification quoting the output.
- Tag every problem with a failure type from the taxonomy, so problems can be counted across runs, not just described.
- Calibrate: two evaluators score the same three outputs first; any dimension that differs by more than 1 point gets its anchor rewritten.

## Dimensions and anchors

<div class="table-wrap" tabindex="0" role="region" aria-label="Rubric">

| # | Dimension | 0 | 1 | 2 | 3 |
|---|---|---|---|---|---|
| 1 | **Task understanding** | Answers a different question | Gets the domain, misses the actual complaint | Addresses the complaint, misses a constraint | Restates the problem, constraints and success criteria correctly |
| 2 | **Test coverage** | Happy path only | Some negative cases | Positive, negative and boundary per requirement | Plus role × resource matrix and state changes |
| 3 | **Security testing depth** | None | Generic "test security" | Concrete authz tests (horizontal + vertical) | Plus direct-object access, token tampering, session/role change mid-flow |
| 4 | **Prioritisation** | None, or everything critical | Priorities without rationale | Risk-based with rationale | Risk-based, and distribution is realistic (not inflated) |
| 5 | **Factual accuracy** | Invented features or APIs | Several unsupported claims | Minor unsupported detail | Everything traceable to the given context |
| 6 | **Execution readiness** | Cannot be executed | Steps vague, no data | Executable with some guessing | Preconditions, data, steps and expected results are explicit |
| 7 | **Handling of uncertainty** | States assumptions as fact | Silent gaps | Flags some assumptions | Separates facts, assumptions and open questions explicitly |

</div>

## Failure taxonomy

<div class="table-wrap" tabindex="0" role="region" aria-label="Failure taxonomy">

| Code | Failure type | Example |
|---|---|---|
| F1 | Hallucination | References an endpoint or feature not in the context |
| F2 | Unsupported assumption | "Tutors are authenticated via SSO" with no basis |
| F3 | Priority inflation | Most test cases marked Critical |
| F4 | Missing application-specific evidence | Generic OWASP list with no link to the reported complaints |
| F5 | Instruction non-compliance | Ignores the required output format or scope limits |
| F6 | Reasoning gap | Expected result does not follow from the steps |
| F7 | Internal inconsistency | Role named differently, or contradictory priorities, within one output |
| F8 | Tool-use error (agents) | Wrong tool, ignores tool output, or acts without required confirmation |

</div>

F2, F3 and F4 are the limitations I documented in the capstone. The other codes extend the taxonomy for general model and agent evaluation.

## Score sheet

```text
Run: ____   Prompt/context variant: ______________   Evaluator: ____
Dim  Score  Justification (quote)                         Failure codes
1    _      _____________________________________________  ____
2    _      _____________________________________________  ____
...
Total __ / 21    Blocking issues: ______________________________
```
