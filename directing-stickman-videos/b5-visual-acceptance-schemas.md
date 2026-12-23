# B5 strict visual acceptance — schemas

Detail for [b5-visual-acceptance.md](skills/directing-stickman-videos/references/b5-visual-acceptance.md). Open when writing or checking `scene/visual-plan.json` or the external `review.json` for explicitly requested strict QA. The main document governs scope; this file holds the field-by-field schema.

## Review record and binding

`scene/visual-plan.json` uses these fields. Times are final-video seconds; rectangles are `[left, top, width, height]` in the native frame. Use real values from the approved voice and candidate, never sample timestamps:

| Field | Required content |
| --- | --- |
| `schema`, `author_id` | `1` and the actual author identity, kept distinct from the independent reviewer. |
| `transcript` | `{path, sha256}` locking the actual word-timing source, with `path` relative to `scene/` (for example `word-timings.json`). Its `words` carry `text`/`screen` text and `start`/`end` times; keep the actual accepted narration. |
| `stage_region` | The left-stage review crop, including all relevant bodies, props, contact points and extremes. |
| `actions[]` shared fields | Unique `id`, `start`, `end`, `intent`; intervals cover the entire film. `kind` is `physical` or `visual`. Omitted `kind` remains legacy `physical`. |
| Physical action | `actor_region` and `phases`: strictly increasing actual times for `before`, `anticipation`, `contact`, `consequence`, `delayed_response`, `recovery`, mapping to six distinct final-video frames. `consequence` is the extreme. Keep real force/body/contact checks. |
| Visual event | `kind: "visual"`, `event_region`, concrete `movement`, and `visual_change: {before, after}` with distinct actual visible states. `visual_phases` is an ordered array of `{label, at}`, at least two samples, first label `before`, last `after`; meaningful labels are unique, 1–64 safe ASCII letters/digits/hyphen/underscore, start alphanumeric and cannot be `continuous`. Times stay inside the event and map to distinct final-video frames. Add peak/handoff samples when useful; no invented contact/arms. A hold belongs to the event whose before/after change it lets us read. |
| `captions.language`, `captions.region` | Actual language/script context and the complete caption-region crop. |
| `captions.groups[]` | Unique `id`, `start`, `end`, and semantic `units`. Include every group in the film. |
| `captions.groups[].units[]` | `text`, `start`, `end`, `emphasis` (boolean), and `word_indices` for consecutive actual transcript tokens. The text must match those source tokens after NFC/whitespace normalization; all flattened indices must equal the complete source order exactly. Reveal start must match the first source word within one frame, and end must cover the final source word while remaining inside its group. |

The external `review.json` uses `schema: 1` and:

| Field | Required content |
| --- | --- |
| `reviewer` | Actual `id`, `kind` (`human` or `agent`), actual inspection `method`, `independent: true`. The reviewer ID must differ from `author_id`; distinct labels alone do not make a self-review independent. |
| `video_sha256`, `evidence_sha256` | Hashes of the actual candidate MP4 and exact `evidence.json` bytes. |
| `baseline_comparisons[]` | All three actually inspected primary films: `id` (`mei-event-relay`, `crazymei` and `spiderman`), `source_path`, `source_sha256`, and concrete `observations`. Record unavailable additional comparisons honestly. |
| `full_playback` | `silent_stage`, `complete_mix`, `captions_with_audio`, each with `status`, actual playback `observations` and `viewed_ranges: [{start, end}]`. Each item's merged viewed ranges must cover `0` through the candidate duration at project-frame precision; selected moments do not establish complete playback. |
| `actions[]` | Every planned event `id`. Physical checks: `causality`, `body_motion`, `arms_pose`, `contact`, `effects`, `recovery`, `pacing`. Visual checks: `meaningful_change`, `composition`, `richness`, `effects`, `readability`, `pacing`. Use the matching kind, not fake physical observations for graphics. |
| `captions[]` | Every planned group `id`, with `checks` for `segmentation`, `reveal`, `emphasis`, `shaping`, `timing`, `readability`. |
| `blocking_issues` | Actual unresolved blockers. It must be empty to accept. |

Every result has `status` and `observations`; each observation has `at` (actual candidate seconds), `detail` (what was seen/heard) and `evidence_ids` (existing artifact IDs from `evidence.json`). Action/group observations must belong to their actual intervals. Every action criterion must include an observation referencing its `action-<id>-continuous` clip, and every caption criterion its `caption-<id>-continuous` clip; phase PNGs may provide additional evidence but cannot alone establish pacing, reveal or continuous behavior. Use the exact artifact IDs in the ledger. Pure status words such as “pass”, “ok”, “通过”, “正常” or “已检查” are rejected as observations; describe the actual visible/audible result, without padding to an arbitrary word count.

To prepare a review, initialize an unperformed action/caption check as `{"status":"unknown","observations":[]}` and each unperformed full-playback item as `{"status":"unknown","observations":[],"viewed_ranges":[]}`. Replace them only after real inspection; an empty or preset passing report cannot be accepted. Do not copy another film's timestamps, source hash, artifact IDs, viewed ranges or observations.

`review-pack` supplies `review-template.json` with unknown results and empty observations. Copy it to an external `review.json` for the independent reviewer to complete; do not edit the hashed evidence files or mistake the template's existence for a pass.

## Detail Files

- [b5-visual-acceptance.md](skills/directing-stickman-videos/references/b5-visual-acceptance.md) — governing scope, evidence, review and acceptance rules; open with `muse.read` first.
- [b5-strict-execution-recipe.md](b5-strict-execution-recipe.md) — full strict recipe and commands; open with `muse.read` only for explicit strict QA.
- [b5-visual-acceptance-criteria.md](b5-visual-acceptance-criteria.md) — full review criteria; open with `muse.read` when reviewing.
