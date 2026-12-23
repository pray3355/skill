# B5 strict visual acceptance: plan, review and rehearsal schemas

Detail for [B5 optional strict visual acceptance](b5-visual-acceptance.md). Open this when writing or checking `scene/visual-plan.json`, the external `review.json`, `scene/preview-plan.json`, or `relay-rehearsal.json` for explicit strict QA. Ordinary previews do not need these records.

## `scene/visual-plan.json`

Times are final-video seconds; rectangles are `[left, top, width, height]` in the native frame. Use real values from the approved voice and candidate, never sample timestamps.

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

## External `review.json`

Uses `schema: 1`.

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

## `scene/preview-plan.json`

```json
{
  "schema": 1,
  "author_id": "actual-author-id",
  "speech": {"path": "approved-dry-speech.wav", "sha256": "ACTUAL_SHA256"},
  "action_cards": {"path": "action-cards.md", "sha256": "ACTUAL_SHA256"},
  "target_study": [
    {"id": "crazymei", "source_sha256": "ACTUAL_REFERENCE_SHA256", "observations": [{"at": 0.0, "detail": "Replace with actual observed motion at this time"}], "transfer_to_this_story": "Specific intended mechanism, not a gag copied by default"},
    {"id": "spiderman", "source_sha256": "ACTUAL_REFERENCE_SHA256", "observations": [{"at": 0.0, "detail": "Replace with actual observed motion at this time"}], "transfer_to_this_story": "Specific intended staging or motion mechanism"},
    {"id": "mei-event-relay", "source_sha256": "ACTUAL_REFERENCE_SHA256", "observations": [{"at": 0.0, "detail": "Actual latest-relay lead-visual change and handoff observed at this time"}], "transfer_to_this_story": "Specific main-visual representation, scale or timing mechanism transferred to this script"}
  ],
  "actions": [
    {"id": "SAME_ID_AS_VISUAL_PLAN", "kind": "physical", "before_state": "...", "anticipation": "...", "force": "...", "contact": "...", "consequence": "...", "secondary_motion": "...", "recovery": "...", "arms_task": "...", "composition": "...", "richness": "...", "hold_exit": "..."}
  ]
}
```

For a visual event, the corresponding preview action instead uses:

```json
{"id":"SAME_VISUAL_EVENT_ID","kind":"visual","before_state":"actual leading visual before","visual_change":"specific visible transformation and result","composition":"main visual scale/path and safe area","richness":"related secondary or graphic development","hold_exit":"readable result duration and next main visual"}
```

Visual preview/formal checks are `meaningful_change / composition / richness / effects / readability / pacing`; physical preview checks retain `causality / natural_limbs / composition / richness / pacing`. Do not switch a bodily collision to `visual` to evade contact/anatomy review.

Paths for speech and cards are relative to `scene/`. Replace all example content with real evidence. The action order/IDs and author must match `visual-plan.json`. `target_study` includes all three locked targets: `crazymei`, `spiderman` and `mei-event-relay`, with actual observations and truthful viewing mode in the study record. Do not claim a film was watched from its code or contact sheet. A file being nonempty is not creative approval.

## `relay-rehearsal.json`

Complete the generated file from the real independent storyboard review (see the [strict recipe](b5-visual-acceptance-recipe.md)); no additional CLI command is needed. Preserve failed reports separately.

| Fields | Record from the actual storyboard and review |
| --- | --- |
| `schema`, `project`, `author_id` | `1`, the absolute real project path and the actual plan author. |
| `reference_study_sha256`, `visual_plan_sha256`, `preview_plan_sha256` | Hashes of the current project study and the two `scene/` plans. |
| `storyboard.board`, `storyboard.images` | Board `{id: "board", path, sha256}` plus one image strip per action in plan order, each `{id, action_id, path, sha256}`. Paths are absolute image files; IDs are unique. A strip may show before/result/handoff together. |
| `reviewer` | The real distinct `id`, `independent: true`, `viewed_images: true`, only after actual inspection. |
| `image_first_reading` | The saved pre-intent record below, by the actual reviewer. Its neutral `image_id` values come from `storyboard.images`; cover at least the result image/strip of every event. |
| `first_read_dispositions` | A separate second-stage record for every initial `unknown` or `fail`, in image order; preserve the original reading and status. Use the mapping and evidence requirements below. |
| `target_comparison` | Latest relay `source_sha256` and `observations: [{at, detail}]` at actual source-film times. Describe visible comparison with the current storyboard. |
| `sequence_observations` | `[{detail, evidence_ids}]` citing the actual board ID, judging the whole dominant-picture succession. |
| `events` | Every `action_id` in order, actual `status` and `observations: [{detail, evidence_ids}]` citing that action's image ID. |
| `status`, `blocking_issues` | Set `pass` and `[]` only after a real passing review of the whole sequence and every event, with no unresolved issue. |

`image_first_reading` has this shape; replace the example content and status with actual observations:

```json
{"reviewer_id":"actual-reviewer-id","recorded_before_intent":true,"images":[{"image_id":"neutral-storyboard-image-id","subject":"observed subject","relation":"observed ownership/support/contact","visible_action":"observed action or state","alternate_readings":[],"status":"unknown"}]}
```

Image status is `pass`, `fail` or `unknown`. An empty `alternate_readings` is valid only when none was actually observed. In the existing `events[].observations` and `sequence_observations`, record the second-stage comparison and any correction to this initial reading. Recognition, relay, visible state/action change and target richness each need their own concrete observation; one passing dimension cannot stand in for another.

For every original nonpassing image, the same reviewer fills a separate `first_read_dispositions` item: `{image_id, initial_status, previous_image_id, next_image_id, status, observations: [{detail, evidence_ids}]}`. Keep `image_id` and `initial_status` identical to the saved reading; nearest neighbors follow `storyboard.images` order and are `null` at boundaries. Its concrete observations must cite the current image, the overview board and both available nearest neighbors. Distinguish uncertainty about withheld wording or an unseen fact from an actual unclear silhouette, ownership or contact. Context can establish that an unspecified question was intentionally open, for example; it cannot repair a genuinely ambiguous principal picture by naming the intended subject. Explain the actual pictured evidence and preserve both the original reading and this later judgment. Do not overwrite the initial statuses to satisfy the validator. An all-`pass` initial reading needs no dispositions; it still needs the full second-stage review.
