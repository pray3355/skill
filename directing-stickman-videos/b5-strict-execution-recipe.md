# B5 strict execution recipe

Detail for [b5-visual-acceptance.md](skills/directing-stickman-videos/references/b5-visual-acceptance.md). Open only for explicitly requested strict QA or a delivery contract requiring formal evidence-bound acceptance — never as a default-preview prerequisite; its pre-encode and independent-review receipts are not default-preview prerequisites either. Run the `node scripts/character-explainer.mjs …` commands below from `skills/directing-stickman-videos/` in this skill folder.

## 1. Study the actual targets before choosing choreography

The [latest user-approved filled Mei example](skills/directing-stickman-videos/references/b5-mei-filled-example.md) **and its [exact 11.37-second approved film](skills/directing-stickman-videos/assets/b5/local-baselines/mei-event-relay/approved-sample.mp4) are mandatory on first use and every new B5 story**. Read the example in full and visually study the actual encoded film before choosing the new choreography. It is the concrete effect target for successive main visuals; reading only the original prompt or blank template misses this step. The [approval record](skills/directing-stickman-videos/assets/b5/local-baselines/mei-event-relay/README.md) defines its scope and limits.

Before composing the current story, also read the [worked takeover mechanism/source entry](skills/directing-stickman-videos/examples/b5-mei-event-relay/README.md) and its linked actual implementation beside the corresponding reference images. Study how the former leading group exits or becomes subordinate while an independently composed lead takes over. Transfer that implementation mechanism to the current script; the phone gag and its exact choreography are not defaults. Code study does not replace viewing the actual film or certify a new output.

`init` returns `required_first_use` paths/hashes for the filled example, original prompt, latest film and approval record; its `approved-reference.mp4` is now the latest relay film. After initialization, run:

```sh
node scripts/character-explainer.mjs reference-study /absolute/project --output /absolute/reference-study-v1
```

This extracts twelve actual relay frames, a board and a manifest, and writes the project `reference-study.json` and unperformed `relay-rehearsal.json` templates. Read the complete filled example and inspect the actual reference evidence. Inspect the real reference's setup, decisive changes, results and handoffs—not only a poster or the code. Record actual timestamps, the leading visual/scale, movement versus read intervals, what result remains visible, and how the next leading visual takes over. State whether observations came from playback or decoded frames; a contact sheet is not proof of watching or hearing the complete movie. If playback is unavailable, perform the available decoded visual study, disclose that limit, and retain unknown AV results rather than skipping the latest reference or claiming a full pass.

Use the project's generated `reference-study.json` to record the study honestly. After actual inspection, set `status: observed`, select the real `viewing_mode` (`decoded_frames`, `continuous_playback` or `both`) and state `listening_performed` truthfully. Fill the six **source-reference** beat observations with observed `lead_visual`, `visual_change`, `timing` and `handoff`; those six source beats are not a required event count for the new film.

Transfer mechanisms, scale contrast, short decisive changes and readable results to the current-script plan. Complete `current_story_sequence` for every visual-plan action with `action_id`, `lead_visual`, `representation`, `change_from_previous`, `handoff`, `hold_reason`, `referent`, `preserved_identity_cues` and `visible_information_gain`. `referent` names the pictured subject/relation; `preserved_identity_cues` names the actual contours and connecting context that will keep it recognizable through a crop, enlargement or substitution, including ownership/support/contact where relevant. `visible_information_gain` names the actual state, temporal relationship or uncertainty the viewer will be able to see. Explain how spoken ideas hand the main stage to those representations and why a reading hold is needed. These are planned semantic claims, not proof that the pictures implement them; filling strings does not pass visual review. Keep every source/evidence binding unchanged. The command's generated files do not attest that the author inspected them; the plan lock checks the study record and its bindings before implementation.

Also read the [baseline registry](skills/directing-stickman-videos/references/b5-accepted-baselines.md), [left-stage action contract](skills/directing-stickman-videos/references/b5-left-stage-motion.md), [avatar contract](skills/directing-stickman-videos/references/b5-avatar-motion.md), [sound contract](skills/directing-stickman-videos/references/b5-sound-qa.md) and [acceptance protocol](skills/directing-stickman-videos/references/b5-visual-acceptance.md). Watch both [CrazyMei](skills/directing-stickman-videos/assets/b5/local-baselines/crazymei/approved-sample.mp4) and [Spider](skills/directing-stickman-videos/assets/b5/approved-sample.mp4), not only their posters; they remain the drawing, staging and physical-acting masters in both ratios. Read the verified original Mei prompt, then inspect implementation or physical strips where useful. Do not copy a reference account, identity, script, default voice or phone/coffee gag into an unrelated story.

Judge the same qualities in either ratio:

| Quality | What must be visible | Reject |
| --- | --- | --- |
| Drawing and staging | Warm paper, decisive dark contours, restrained red; actor/prop silhouettes read at normal viewing size; stage has a clear foreground action. | Tiny actors along the bottom of a mostly empty canvas; thin stock icons, crowded labels or UI cards standing in for acting. |
| Main visual sequence | Voice-aligned visual verbs lead from one major event to the next through reveal, transformation, replacement, physical gag or graphic path. | One extended minor-movement scene when an event relay is requested; unrelated icons surrounding an idle figure. |
| Physical acting where present | Setup → anticipation → contact/constraint → changed body/state → delayed response → recovery. | A prop appears, actor pulses, generic burst; contact has no consequence. |
| Richness | Main-visual handoffs, relevant secondary/material/graphic motion, varied silhouettes and shot scales; readable results and exits. | More unrelated objects, confetti, event counts, camera shake or the same jump replayed. |
| Timing | A readable preparation/hold, uneven acceleration, decisive contact, delayed follow-through and a motivated exit. | Constant even-speed tweening, frantic motion everywhere, or filler stillness. |
| Limbs and contact | Normal head/trunk/limb proportions and line weight match the chosen source model; ordinary bones stay stable; the wrist owns its prop; tasks motivate bends/reaches and rest; comic deformation is bounded and recovers. | Raised arms throughout unrelated beats, sliding grips, duplicate limbs or accidental elastic elbows. |
| Whole composition | Stage, editorial title, presenter and semantic animated captions share one readable frame; sound contacts reinforce the actual action. | Attractive presenter/captions masking weak left-stage animation, or a crop hiding the contact/extreme. |

These approved complete references are landscape. Historical portrait films/templates also exist, but do not transfer acceptance to a new portrait. Apply the **same quality standard**, author native geometry and review it independently. In portrait, use vertical trajectories/depth and reserve readable caption/presenter space; do not simply scale the landscape stage down or crop it. If both ratios are requested, reuse approved identity, narration and semantic event timing; author and review each layout separately.

## 2. Design before implementing the new stage

First lock the [actual ordinary actor model](skills/directing-stickman-videos/references/b5-avatar-motion.md#lock-the-anonymous-actor-model-before-new-choreography). Put source/new neutral and key task poses side by side at the same head diameter before tweening; preserve relative limb/trunk lengths, line weight, support and readable silhouette. Run the small source-rig demonstration if the drawing has not been studied. A new renderer must port the drawing, not only implement a fixed-bone solver. A wrong normal model is an internal failure before action richness is judged.

Read the [verified original Mei prompt](skills/directing-stickman-videos/references/b5-mei-original-prompt.md), fill the [Mei scene template](skills/directing-stickman-videos/references/b5-mei-scene-template.md), then apply the [directing structure](skills/directing-stickman-videos/references/b5-crazymei-directing-structure.md). Plan the succession of main visuals before refining local mechanics. Each scene has Voiceover / On-Screen Text / multi-step Animation Action / SFX. A new metaphor, graphic, transformation or prop can take over the stage; do not impose one occupied task and retained constraint across the film. The [V5 case](skills/directing-stickman-videos/references/b5-v5-causal-workflow.md) is optional for local contact/timing study, with historical proportions that are not the model master.

For each event, specify its semantic trigger, leading visual change, entrance/path/curve, readable result and handoff/exit. Add independently delayed tails when useful. Use six physical phases for actual force/contact acting; graphic reveals and transformations use meaningful visual samples. Put the choices in existing cards/plans, without another user approval form.

Before code, make small storyboard thumbnails of the principal before/result/handoff states. Use the two-stage image-first rehearsal below: save an unprompted reading before revealing the intended claim, then compare it with the plan. Hide explanatory titles, captions and diagnostic labels; retain words that are themselves the event. A cropped or enlarged referent must retain its distinguishing contours and enough connecting context to preserve the intended relation. Prefer reusing the established drawing components and pose transforms, with compact, readable body/ownership connections, over redrawing a part as an unrelated geometric symbol. Keep enough human context to make the picture clear; removing all of it is not a goal. Record corrections in the existing cards and `current_story_sequence`, rather than using their prose to excuse an ambiguous drawing.

Keep identity/ownership cues compact: an established part, object or graphic may become the dominant picture without retaining the whole actor and room. Any visible ordinary figure still uses the Mei drawing model. Camera scale alone is local coverage; at each conceptual handoff the picture must visibly change its lead, representation or relationship. A board dominated by the same actor/tableau, with zooms, repeated action or changing labels, has not established the requested relay.

Test actual hierarchy, not a declaration that something is “large”: which silhouette takes precedence at a delivery-size thumbnail, where does the eye land, and is the supposed new lead still a small detail inside the former main scene? At takeover, exit, replace or demote the former main group; use only the context fragments needed to identify a part or its ownership/contact. A full owner is not default context for every event. The new lead's scale, contrast and placement must carry its stated role in the actual picture.

For an investigation, rewind or time-order view, identify the relevant observable difference or relationship the picture will expose. It may clarify an already shown state, the order of events or an unresolved comparison; it need not add a new physical action. A magnifier, arrow or `BEFORE` label over an otherwise unchanged tableau does not establish new evidence by itself. Preserve the script's factual limits and uncertainty; do not invent a cause, motive or event just to make the reveal look busier.

Use actual approved speech and its word timing. If speech is not yet available, make a clearly provisional storyboard and resolve only the missing voice/cost choice under existing authorization; never invent actual timing or buy an audition automatically. Initialize the external project before editing its implementation. Default B5 `init` keeps the shared renderer infrastructure but installs the neutral [new-story stage API](skills/directing-stickman-videos/examples/b5-mei-event-relay/new-story-stage.cjs); its scene deliberately throws until the current story is authored after the planning gates. It supplies no sample choreography. The historical Spider scene is available only through explicit `init <project> --reference-scaffold` for inspection/fidelity work, not as the new-story default.

Plan caption groups at actual speech pauses and complete semantic dependencies. Preserve noun phrases, modifiers, verbs with necessary objects, phrasal verbs, names and number–unit pairs. Do not clear a preposition or subordinate introducer before its necessary continuation appears. For example, clearing `Check the seal before` and replacing it with `you open the lid` breaks the dependency; a single group can progressively reveal `Check the seal / before you open the lid`, with `/` a line break rather than a cleared group. Likewise, keep `pick up the glass` together rather than clearing `pick` before `up the glass`. Fit a long clause through a meaningful line/reveal break within its group or a genuine semantic break, never a fixed word, character or duration count. A small timing gap alone does not make an incomplete dependency a valid group.

Write the filled scene template, action cards, `scene/visual-plan.json` and `scene/preview-plan.json` before implementation. Cover every spoken idea and the whole timeline, including planned holds and transitions. Choose event developments by meaning, without a fixed quota. When successive effects are requested, the storyboard must show main-visual handoffs; one continuous task with small pose changes is an internal directing failure. A purposeful physical sequence may span a clause, but is not the default for the whole preview.

Mark the actual speech end separately from the requested picture end. Plan the last supported action, consequence, delayed tails and result read across that time while preserving the original voice speed. Unused seconds do not justify a new comparison, side-by-side summary or collected-object chain. Use such a relation only when it explains the current words, and a next semantic handoff only when it belongs in the requested excerpt. Do not append a passive same-scene hold merely because speech has finished. A purposeful result hold remains valid; there is no required number of new events or facts, and unsupported behavior or motives must not be invented to fill time.

Use the latest filled example to test the storyboard, not to swap its nouns. For each planned handoff, put **leading image before → leading image after → spoken meaning gained** in the cards. If the only difference is the same figure in the same furniture with another small pose, change the representation where the meaning allows it. Close-ups, object-only events, transformations and explanatory graphics can lead the whole stage. A second performance of an earlier action needs a new visible explanatory result; replaying it under a new heading does not create richness. Keep decisive results large enough to read; do not shrink the conclusion into a tiny row merely to fill leftover time. Choose event count and hold lengths from meaning, voice and reading need, not a quota.

For example, a signal can rush into frame, hand the stage to a magnified gaze, trigger a brief collision, then yield to a spill freeze and a graphic reordering of earlier/later events. Each visual carries the spoken explanation. Within a collision, preserve actual contact, force and consequence. Decorative icon entrances around an idle figure are insufficient, as is holding the same domestic scene for the entire script when the brief requests effect after effect.

`scene/preview-plan.json` schema:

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

Visual-plan fields and sample rules are in the [review schema](b5-visual-acceptance-schemas.md#review-record-and-binding). Visual preview/formal checks are `meaningful_change / composition / richness / effects / readability / pacing`; physical preview checks retain `causality / natural_limbs / composition / richness / pacing`. Do not switch a bodily collision to `visual` to evade contact/anatomy review.

Paths for speech and cards are relative to `scene/`. Replace all example content with real evidence. The action order/IDs and author must match `visual-plan.json`. `target_study` includes all three locked targets: `crazymei`, `spiderman` and `mei-event-relay`, with actual observations and truthful viewing mode in the study record. Do not claim a film was watched from its code or contact sheet. A file being nonempty is not creative approval.

### Independent storyboard rehearsal before plan-lock

Use an available collaboration tool to start a fresh independent reviewer with no authoring-chat history. Review in two ordered stages; do not supply a preferred verdict, prior diagnosis or extra director prompts.

1. **Initial read, before intent:** give the reviewer only the actual neutral-ID whole-sequence board and individual main-picture images, with explanatory titles, captions, intent labels and descriptive filenames hidden; retain words that are themselves the visual event. Do not reveal the script, brief, plans, intended nouns, action descriptions or old pass reports yet. The reviewer actually views the images and saves `image_first_reading` before receiving those materials. For each image, name the subject, visible ownership/support/contact relation, observed action or state, and plausible alternate readings. A still or strip supports only the states/changes it shows, not an inferred continuous action. Record unclear or competing readings as `fail` or `unknown`; never prefill `pass`. A clear first reading is not yet a match to author intent.
2. **Context and target comparison:** only after that record is saved, reveal the current user brief, plans/cards, action IDs/times and the same installed B5 references, including actual target images from the latest approved relay, CrazyMei and Spider. Compare the saved reading with the intended claim and record whether context required a correction, what changed, and whether the picture needs repair. Inspect **each event's pictured lead versus subordinate context** and the **whole sequence through the requested end**. Judge main-picture relay separately from the visible state/action change and explanatory result; a new scale, graphic or label cannot by itself prove that result. Cite actual silhouette/scale/hierarchy evidence. No fixed scene count is required.

A significant alternate-object reading or lost ownership/contact must be repaired or remain `fail`/`unknown`. An old pass, an earlier full actor, a fine connector or an inset is not an exemption: current visible context must actually resolve the dominant picture at delivery size. A readable part-only composition remains valid; do not force a whole actor into every event. Preserve the initial reading and any later correction instead of rewriting it as if recognition had been immediate.

Complete the generated `relay-rehearsal.json` from that real review; no additional CLI command is needed. Preserve failed reports separately. Its required bindings and observations are:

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

The reviewer must return critical `pass`, `fail` or `unknown` findings with concrete image evidence; restating the plan is insufficient. Only the final whole rehearsal, every event and every required disposition must pass, with no unresolved blocking issue. A final failed/unknown/unperformed rehearsal blocks plan-lock and implementation: revise the storyboard and its plans/study, then obtain an actual new review. Changed plans, study or images invalidate the old binding and require re-review. Do not invent a reviewer, rename the author as a second person or prefill a passing result. If independent review is unavailable, keep the rehearsal unperformed and the work internal; do not simulate a pass. The validator checks records and hashes, not beauty or honesty. Storyboard approval covers the planned still sequence only; it does not certify animation, listening or the eventual MP4.

Before changing choreography code, complete the required reference study and passing independent storyboard rehearsal, then run:

```sh
node scripts/character-explainer.mjs plan-lock /absolute/project --output /absolute/plan-v1
```

`init` records the initial code fingerprint. The first plan checkpoint must precede new implementation; existing code changes or stale render records cannot be retroactively called a pre-code plan. On a planned revision, first lock the revised plan with `--previous /absolute/plan-v1`, then edit the affected implementation. Keep checkpoints outside the project and preserve their chain. This records a local authoring sequence, not proof of honest watching or of visual quality.

For an older already-authored project, preserve the existing work, audio and media. Use it for diagnosis, then start a clean authoring receipt/checkpoint for the authorized changed implementation; do not replay paid calls or call a retrospective plan a first-use pass. Old candidates remain internal until they meet the current readiness requirements.

## 3. Author and inspect a candidate internally

Use the [internal repair loop](skills/directing-stickman-videos/references/b5-v5-causal-workflow.md#internal-repair-loop-the-agent-owns-it) to catch and fix weak staging before exposing the first render. Preserve first-attempt observations and changes; do not wait for the user to request more motion.

Follow [installed execution](skills/directing-stickman-videos/references/b5-character-explainer.md#installed-execution) and the [production manifest](skills/directing-stickman-videos/references/b5-production-gate.md). Reuse authorized assets/audio. Apply the planned succession of main visuals, story-specific physical acting where present, readable graphic/actor scale, secondary action, actual event-driven sound and semantic captions. Look at stills/strips to locate defects, then watch continuous playback. Fix the failed beat; more props and generic bursts are not a repair.

### Review the exact final PNGs before encode

Before the first encode, obtain one fresh two-stage review of the **current final PNGs**, with two evidence views and the same independent reviewer. The reviewer must not already know these pictures' intended reading. A copied storyboard pass, older render review or “no new issue relative to v3” cannot authorize this render. The first view is a neutral main-stage crop derived from the actual final PNG; the second is its exact native full composition. Neither view substitutes for the other.

Before the **first encode**, the contextual review must also inspect actual adjacent **full-composition rendered caption states** from the final PNG set: each group's reveal/settled state and the frames immediately before and after every group replacement. Read these with the locked actual speech text and timing, checking whether a necessary continuation survives the transition and remains readable with the stage, title and presenter. Masked main-stage images, `qualityFrame` output and plan text cannot establish caption grouping, clearing or composition. If the rendered sequence erases an unresolved dependency, repair it and review fresh final-PNG evidence before encoding. PNG inspection does not certify listening or continuous audiovisual synchronization; those checks remain required on the encoded candidate.

```sh
node scripts/character-explainer.mjs frames /absolute/project --output /absolute/frames-v1 --all --trusted-code --plan-lock /absolute/plan-v1
node scripts/character-explainer.mjs png-review-pack /absolute/project --frames-dir /absolute/frames-v1 --output /absolute/png-evidence-v1
```

1. Give the fresh reviewer **only** `png-evidence-v1/neutral-view/`, including its `image-first-template.json`. The images are neutral-ID crops from the validated `visual-plan.stage_region`, without external captions or presenter. Do not reveal the full compositions, script, plans, intended nouns or prior passes yet. The reviewer actually inspects the current images and saves a separate first-read JSON with observed subject, relation, visible action/state and plausible alternate readings for every image. Use `fail` or `unknown` for unclear readings. Preserve words that are themselves the visual event. If explanatory labels inside the stage would reveal intent, add `--diagnostic-masks /absolute/masks.json` to `png-review-pack` to record diagnostic concealment. The declaration has `schema: 1` and `masks: [{region: [x, y, width, height], reason}]`, using actual integer full-frame coordinates and a concrete reason inside `stage_region`; an overlapping external caption region must be concealed. Never call concealed pixels authentic final pixels or hide a visual defect. The full compositions remain untouched.
2. Set `completed: true` only after the reviewer has actually viewed and recorded every image. The overall and per-image `status` retain the reviewer's real `pass`, `unknown` or `fail`; completion does not mean approval. Seal that actual saved reading **before** revealing intent:

```sh
node scripts/character-explainer.mjs png-first-read-seal /absolute/project --frames-dir /absolute/frames-v1 --png-evidence /absolute/png-evidence-v1 --image-first-read /absolute/png-first-read-v1.json --output /absolute/png-seal-v1
```

The seal preserves the first-read path/hash and a read-only snapshot, binding the current frame directory, full `frames.json` hash, source PNGs and derived crop hashes. It seals a completed, concrete observation record, including honest `unknown` or `fail` readings; it does not require every isolated transition image to convey a complete event. An unviewed template, blank observation or missing image cannot be sealed. It then creates `png-seal-v1/phase2-template.json` with unperformed results; the seal alone does not pass the render. Keep both original reading and snapshot unchanged.

Now give the **same reviewer** the current brief/plans, source references and `png-evidence-v1/full-composition/`. Compare the saved initial reading with each intended referent, ownership cues, visible state/action change and information gain, then judge actual pictured leads versus subordinate context across the whole runtime. A planned lead still subordinate to the former tableau, a different-looking referent, lost ownership/contact or an investigation/tail without relevant state/order/comparison needs repair. Inspect actual caption dependencies and adjacent states as required above. Save a separate phase-2 JSON from the generated template; keep its `binding`, `evidence`, `first_read`, `image_first_receipt`, caption criterion and generated image maps intact. Both records require the actual `reviewer.id`, `kind` and `method`, with `independent` and `viewed_images` true only when performed. Complete `actions`, `full_composition`, `semantic_captions.cards` and **every** `semantic_captions.adjacent_cards` item with actual `status` and concrete `observations: [{detail, evidence_ids}]`, then record the overall status. Cite the mapped full-composition IDs, including each card's reveal/settled states and both sides of every replacement. Keep missing/unperformed checks `unknown`; no unresolved `blocking_issues` may be cleared by assertion.

Also complete **every** generated `first_read_dispositions` item for initial `unknown` or `fail` readings. Keep its `image_id`, `initial_status`, `previous_image_id` and `next_image_id` mapping intact; boundary neighbors are `null`. Its concrete `observations` must cite that actual full image and both available nearest preceding/following images, and its final `status` must reflect the actual judgment. Preserve the original reading. Distinguish an incomplete entrance/exit stroke or a still's inability to prove continuous motion from a genuinely ambiguous principal shape, body connection or physical contact. A reasonable transition can be nonblocking only when the pictured sequence supports that conclusion; explain what appears before, during and after it. Do not demand an unseen ownership fact or continuous-motion proof from one still. Conversely, the author's intended noun, an explanatory title, an inset or a former wide shot cannot repair an ambiguous dominant result image. Any unresolved visual defect keeps phase 2 non-pass. The CLI checks completeness and file bindings, not whether that perceptual judgment is true; encoded continuous review remains required.

```sh
node scripts/character-explainer.mjs png-review-check /absolute/project --frames-dir /absolute/frames-v1 --png-evidence /absolute/png-evidence-v1 --image-first-read /absolute/png-first-read-v1.json --image-first-seal /absolute/png-seal-v1 --png-review /absolute/png-phase2-v1.json
node scripts/character-explainer.mjs encode /absolute/project --frames-dir /absolute/frames-v1 --audio /absolute/approved-final-mix.wav --output /absolute/candidate-v1 --png-evidence /absolute/png-evidence-v1 --image-first-read /absolute/png-first-read-v1.json --image-first-seal /absolute/png-seal-v1 --png-review /absolute/png-phase2-v1.json
node scripts/character-explainer.mjs review-pack /absolute/project --candidate-dir /absolute/candidate-v1 --output /absolute/evidence-v1
```

All evidence, readings, seals and reviews stay outside the project fingerprint, with fresh output directories. Changed project inputs, frame directory/ledger, PNG bytes, derivation or reports invalidate their binding; repair and obtain a fresh actual review of the new render instead of relabeling an old pass. New-story `encode` validates this current review before creating its output or launching FFmpeg. A direct encoder wrapper must call `png-review-check` immediately before starting its encode; bare FFmpeg bypasses this CLI safeguard. Local receipts bind files, not honest viewing or blindness. PNG review does not establish full dynamics, listening or continuous audiovisual synchronization; retain those checks for the encoded candidate, including its own fresh image-first reading.

Missing a plan lock may still permit internal diagnostics, but does not qualify an output as the requested first preview. `encode` produces `pending_visual_review`, not a delivery. Keep the candidate/evidence/review/checkpoint outside the project; changing project inputs invalidates their hashes.

## 4. Pass internal preview readiness, then show the user

A separate reviewing Agent or human must first complete the fresh image-first reading above, then receive the real brief, action cards and evidence for context. It must inspect the **actual candidate's complete silent stage and complete film with sound**, compare the latest approved relay as well as CrazyMei and Spider, and assess each main event for meaningful change, composition, richness, readability and pacing, with force/contact/limb review where figures and physical action are present. The Agent arranges this internally; it is not another user permission step. Initialize from `preview-review-template.json`, which starts unknown; fill only after actual observation.

Compare actual encoded before/result/handoff frames with the latest relay's corresponding mechanisms: which principal image changed, how it takes over the stage, what visible explanatory result it leaves, and whether reading holds remain motivated. A plan's phase labels or scene names do not establish that these results appeared. Repeated near-identical poses, narrow main-visual variety, or a tiny static conclusion must be repaired internally where they fall below the approved effect, even if every technical check passes.

The preview review binds the candidate and evidence hashes plus `plan_checkpoint_sha256`. It records the actual independent reviewer, all three target comparisons, every action's kind-specific checks, complete `silent_stage` and `complete_mix` playback with covered `viewed_ranges`, concrete timestamped observations referencing the real continuous evidence IDs, and unresolved blocking issues. Still frames alone, empty/preset pass strings, partial playback, missing targets, self-review, fail or unknown do not pass. The gate verifies the records and byte bindings; it cannot authenticate a person's honesty or infer beauty from pixels.

```sh
node scripts/character-explainer.mjs preview-ready /absolute/project --candidate-dir /absolute/candidate-v1 --evidence-dir /absolute/evidence-v1 --review /absolute/preview-review-v1.json --output /absolute/preview-ready-v1
```

Only a passing receipt makes the candidate eligible to show as the **requested preview**; user acceptance is still pending. If playback/listening is unavailable, disclose the precise missing capability and keep the result internal. If the user explicitly requests the diagnostic artifact itself, share it honestly as an incomplete diagnostic, not as a finished preview. Never fabricate playback to avoid saying a check is missing.

For a full accepted delivery, additionally complete every caption/action/full-playback result under the [formal acceptance protocol](skills/directing-stickman-videos/references/b5-visual-acceptance.md), then pass `--preview-ready /absolute/preview-ready-v1` to `accept`. A preview-ready receipt is not the user's acceptance or a replacement for full delivery review. Deliver any video with its verified absolute output-folder link; publishing needs its own authorization.

## Detail Files

- [b5-visual-acceptance.md](skills/directing-stickman-videos/references/b5-visual-acceptance.md) — governing scope, evidence, review and acceptance rules; open with `muse.read` first.
- [b5-visual-acceptance-schemas.md](b5-visual-acceptance-schemas.md) — `visual-plan.json`/`review.json` schemas; open with `muse.read` when writing or checking either.
- [b5-visual-acceptance-criteria.md](b5-visual-acceptance-criteria.md) — full independent-review and event/caption criteria; open with `muse.read` when reviewing.
