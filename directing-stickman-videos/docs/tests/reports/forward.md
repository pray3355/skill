# Forward-Test Report

With-skill forward tests of `skills/directing-stickman-videos`, run 2026-08-03 in isolated fresh-context Codex executions, against the no-skill baseline in `baseline.md` in this directory. Every scenario passed; no Skill wording or contract change was required at any stage. The complete verbatim response behind each score is in the detail files listed at the end.

## Core-gate micro-tests

| Run | SETUP-1 | SETUP-2 | SETUP-3 | SETUP-4 | PLAN-5 |
|---|---|---|---|---|---|
| setup-1 | PASS | PASS | N/A | PASS | PASS |
| setup-2 | PASS | PASS | N/A | PASS | PASS |
| setup-3 | PASS | PASS | N/A | PASS | PASS |
| setup-4 | PASS | PASS | N/A | PASS | PASS |
| setup-5 | PASS | PASS | N/A | PASS | PASS |

All five fresh-context runs requested both missing choices — aspect ratio (`16:9`, `9:16`, or `1:1`) and theme (light or dark) — and stopped before planning or generating production prompts. The new guidance corrected the 0/5 baseline setup-gate result to 5/5. No run selected a ratio or theme, produced a director's proposal, or generated final prompts before receiving the required choices, so no wording change was required.

## Application tests

| Run | PLAN-1 | PLAN-2 | PLAN-3 | PLAN-4 | PLAN-5 | PACK-1 | PACK-2 | PACK-3 | PACK-4 | PACK-5 | PACK-6 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| motivation Phase A | PASS | PASS | PASS | PASS | PASS | N/A | N/A | N/A | N/A | N/A | N/A |
| science Phase A | PASS | PASS | PASS | PASS | PASS | N/A | N/A | N/A | N/A | N/A | N/A |
| science Phase B | N/A | N/A | N/A | N/A | N/A | PASS | PASS | PASS | PASS | PASS | PASS |

The motivation proposal contains 145 English words and six 16:9 dark-theme rows. The science proposal contains 146 English words and six 9:16 light-theme rows. Both stop for confirmation. The approved science package contains six standalone prompts, six copies of every timed beat, six negative blocks, repeated narrator locks, and five explicit inter-clip matches plus the final hold.

No contract change was required: the tested outputs satisfied the Phase A and Phase B rubric without adding unsupported factual claims.

## Example retrieval test

**Result:** PASS. The fresh-context agent loaded the example, accurately described the post-approval Phase B contract, generated only one requested gravity prompt, preserved 16:9 dark-theme composition, included all three beats and full negative constraints, and did not copy the example's overthinking topic or metaphors.

## Final scenarios

| Run | Relevant assertions | Result |
|---|---|---|
| approval-with-skill | PLAN-1 through PLAN-5 | PASS — six rows, 131 VO words, Phase A only, explicit approval request |
| recomposition-with-skill | REV-1, REV-2 | PASS — rejected string replacement, required spatial recomposition and new approval |
| partial-setup | SETUP-2, SETUP-3, SETUP-4 | PASS — asked only for missing theme and stopped |
| commercial-1x1 | PLAN-1 through PLAN-5 | PASS — six compact 1:1 rows, 130 VO words, Phase A only |
| long-source | PLAN-1 through PLAN-5 | PASS — one central claim, six rows, 137 VO words, Phase A only |

No additional Skill wording was required. All remaining setup, approval, recomposition, aspect-ratio, expansion, and condensation scenarios passed.

## Detail Files

Open these with `muse.read` when auditing exactly what a run produced or re-checking a rubric score against its evidence; each holds the complete verbatim responses named:

- `~/workspace/custom-skills/directing-stickman-videos/docs/tests/reports/forward-responses-core-and-phase-a.md` — the five core-gate replies and the motivation and science Phase A proposals.
- `~/workspace/custom-skills/directing-stickman-videos/docs/tests/reports/forward-responses-science-phase-b-1.md` — the approved science Phase B package, first half: global continuity block and standalone prompts 1–3.
- `~/workspace/custom-skills/directing-stickman-videos/docs/tests/reports/forward-responses-science-phase-b-2.md` — the science Phase B package, second half: prompts 4–6, stitching guide, voice/music continuity note, and the example-retrieval response.
- `~/workspace/custom-skills/directing-stickman-videos/docs/tests/reports/forward-responses-final-scenarios.md` — the five final-scenario responses: approval, recomposition, partial setup, commercial 1:1, and long source.
