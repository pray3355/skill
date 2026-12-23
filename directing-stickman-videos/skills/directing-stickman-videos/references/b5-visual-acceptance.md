# B5 optional strict visual acceptance: candidate, evidence, independent review

## Scope: explicit formal QA, not the default preview

Ordinary requested previews use the [default first-preview workflow](b5-first-preview.md): one actual candidate playback review, compact findings, and local repair. Do not load this whole evidence protocol or require its receipts merely to make a 10-second preview. Use the protocol below only when the user explicitly requests strict independent QA or a stated delivery contract requires formal evidence-bound acceptance. Its stricter checks never imply user acceptance.

It applies to the **new B5 candidate selected for formal acceptance**, in any language and native aspect ratio. It strengthens the existing B5 route; it does not create another Skill or change B1–B4. Existing immutable, actually accepted baseline composites retain their historical acceptance. Reusing their assets or code does not transfer acceptance to a new encode.

## Separate technical success from visual acceptance

`check`, `validate` and `frames` establish only their stated technical checks. Hashes, fixed-length bones, a valid cue ledger, changing pixels and a successful encode cannot establish a good visual-event relay, causal acting, natural arms or readable animated captions. Do not describe any of them as visual approval.

`encode` creates a candidate MP4 and `candidate.json` with status `pending_visual_review`; it does **not** create `delivery.json`. An optional `--approval-note` records a real request or approval origin, with its actual scope. It cannot approve unseen media, certify review or change candidate status. Never fabricate one to make a command run.

The route is **study latest filled Mei example + approved relay film + CrazyMei + Spider → independent storyboard rehearsal → pre-code plan-lock → author → final-PNG review → encode candidate → extract evidence → independent media review → preview-ready → user preview / full accept**. Before first encode, a fresh reviewer sees only neutral stage crops and seals that reading, then the same reviewer receives plans and exact full compositions including adjacent caption states (see [Review the exact final PNGs before encode](#review-the-exact-final-pngs-before-encode)). The pack records full PNG hashes, crop derivation and any diagnostic masks; masked pictures, plan text or an old render cannot prove what the final composition displays or clears. Templates start unknown; a seal alone does not pass. Both ratios use the same three targets (Mei relay, CrazyMei, Spider); Jensen is historical only. A film remains pending whenever review is missing, unavailable, inconclusive or failing. Technical quality, independent visual acceptance and user acceptance are separate records; approval of a face, script, preview, budget or previous version is not approval of the final film.

The first-read seal preserves the observation record, including uncertainty or failure — it is not approval. The contextual phase accounts for every uncertain/failed reading with the same and adjacent images: transitional fragments and a still's limits can be nonblocking when the sequence supports it, but ambiguous principal shapes, missing body/prop connection and failed contact remain defects that intent text or an inset cannot repair. Never erase or relabel the first reading to obtain a pass, and this distinction does not waive the continuous encoded evidence below.

## Strict first review and local repair

After strict mode is chosen, the first review runs the full independent image-first → seal → phase2 path in the [strict execution recipe](../../../b5-strict-execution-recipe.md). After a real review, a local pose or shape repair may instead run `png-revision-review-pack`, then pass `--png-revision REVISION_JSON` and the current `--png-evidence` to `png-review-check` or `encode`. A revision does not require replaying the blind read, and does not turn an old overall unknown/fail into a pass.

The tool verifies the current project, complete frame ledger, current evidence, and parent evidence/first-read/seal/phase2 file SHAs. An item (full image, neutral crop, necessary states, adjacent images) may be inherited only if it previously passed alone and its dependencies are unchanged; full-frame differences decide invalidation, not the author's declaration or samples. Script text, timing, plan, layout or crop changes require full re-review; an old pack records no arbitrary layout-source hash, so the reviewer must explicitly confirm the local scope. The pack generates a dependency/reuse table and confirmation template; the same independent reviewer references the canonical delta JSON by path+SHA, confirms semantic inputs unchanged and the original blocker resolved in current context, with delta full-image SHAs covering changed samples, boundary neighbors and each original unknown/fail context. Unknown/fail cannot be inherited or faked as re-viewed. A meaning-preserving detail may stay `unknown`, `blocking: false`; a key unknown (anatomy, support, action meaning, captions, insufficient evidence) still blocks.

A direct-export wrapper must run the updated `png-review-check ... --png-revision REVISION_JSON` as the last process command before FFmpeg; a nonzero check stops the export. This receipt permits only the current internal encode. It does not mean the old cold-start full chain passed, the user approved, or the current MP4 has been fully played or heard.

## Plan complete coverage before extraction

Keep `scene/visual-plan.json` tied to the approved original-speed voice, actual word-timing transcript and exact native ratio. It must cover:

- Every main left-stage event: stable ID, narration anchor, continuous interval, kind. `physical` (actual force/contact) uses six positions — **before, anticipation, contact, extreme consequence, delayed response, recovery**; explicit `visual` (reveals, replacements, transformations, emphasis, transitions) uses meaningful ordered samples and records before/after/handoff, not fictional mechanics. Include actor/support/grip/deformation where present. Intervals cover the **entire timeline** (no gap over one frame), including readable holds with purpose/exit; do not select only successful clips or invent motion to fill a hold.
- Every caption group: actual text, language, speech interval, semantic reveal units tied to consecutive transcript word indices covering the source exactly once in order. Define entrance, emphasis and hold; verify in continuous playback, not sample labels. Headings are separate.
- The full encoded film — transitions, pacing, composition, sound, continuity. A contact sheet or selected clips do not establish it was watched.

The technical production manifest's motion `reason`, `semantic_review` and `sound_review` text remain useful context. They are **not** substitutes for review-plan coverage, extracted media files or recorded observations from actual playback.

## Build evidence from the final candidate

Run `review-pack` against the candidate directory. Extract from the **final encoded MP4**, not newly rendered substitute pictures, a separate checker animation or an earlier preview:

- Every main event: kind-specific samples (six physical frames, or ordered visual frames) plus a continuous **silent left-stage crop** with lead-in/out, watched at normal speed after the samples. The crop contains the complete visual, actors/props and extremes; hiding a bad contact or failed transition invalidates it.
- Every caption group: before/reveal frames per unit, peak/settle frames for marked emphasis, plus a continuous caption clip **with actual audio** — a sample named “peak” or a static glyph image proves neither emphasis, reveal nor timing.
- The candidate itself for complete audiovisual playback; local clips do not replace full-film review.

Preserve `evidence.json`, exact hashes and command outputs; artifact IDs/paths come from its ledger, never invented; its `source-video` entry binds the complete candidate, and its full-stage silent and full-caption audio crops support complete playback. Source-render evidence is insufficient when the MP4 differs. Do not edit extracted files, swap in a better take, or trim a failing phase under its old manifest.

Keep candidate, evidence, review and delivery files **outside the production project directory**. In particular, write the independent `review.json` outside the project: the project fingerprint includes its files, so adding a review report there would change the reviewed input. All command output directories must be fresh; preserve prior versions rather than overwriting them.

## Review record and binding

Field-by-field schemas: [b5-visual-acceptance-schemas.md](../../../b5-visual-acceptance-schemas.md). In brief: times are final-video seconds, rectangles are `[left, top, width, height]` in the native frame, and real values come from the approved voice and candidate, never sample timestamps. The plan locks the transcript by path (relative to `scene/`) and SHA, names an `author_id` distinct from the reviewer, and gives every action/caption group a unique ID; physical phases map to six distinct frames, visual phases are ordered labeled samples from `before` to `after`, and caption units' `word_indices` cover the transcript exactly once in order. The review (`schema: 1`) binds the candidate and evidence hashes, the independent reviewer, all three baseline comparisons (`mei-event-relay`, `crazymei`, `spiderman`), complete `full_playback` coverage, every action's and caption group's kind-specific checks, and an empty `blocking_issues` to accept.

Every result has `status` and `observations` (`at`, `detail`, `evidence_ids` from `evidence.json`), inside its actual interval; every action/caption criterion must cite its `action-<id>-continuous` / `caption-<id>-continuous` clip — phase PNGs alone cannot establish pacing, reveal or continuous behavior. Pure status words (“pass”, “ok”, “通过”, “正常”, “已检查”) are rejected as observations. Unperformed checks start `unknown` with empty observations/`viewed_ranges` (`review-pack`'s `review-template.json`, copied to an external `review.json`) and change only after real inspection; never copy another film's timestamps, hashes, IDs, ranges or observations, and do not edit the hashed evidence files.

## Independent reviewer: observe, then decide

Full criteria: [b5-visual-acceptance-criteria.md](../../../b5-visual-acceptance-criteria.md). In brief:

Two stages, by a human or separate reviewing Agent. First, before script, brief, plans/cards, intended nouns or prior verdicts: view neutral-ID images from this encoded candidate (titles, captions, labels, descriptive filenames hidden; event words retained) and save an unprompted reading of subject, relation, action/state and alternate readings for each event's result. Never replace it with a corrected one; use a fresh reviewer, and give every render new observation — no “unchanged relative to v3” or inherited pass. Second, reveal the real files/brief/cards/language, record whether the reading needed correction, and inspect the evidence, all three target composites and the complete film. The author, renderer, tests or a checklist cannot self-certify; record reviewer identity/type and playback coverage, and judge from actual sight/sound, not code or metadata. PNGs do not certify motion, pacing or sound; unperformed AV checks remain `unknown`. `pass` only when observed, `fail` for a defect, `unknown` when unavailable/ambiguous/unperformed — any of the latter two, a missing item, blocking issue or incomplete playback prevents acceptance.

### Every main event must pass

- **Relay/meaning:** each handoff shows a visible new lead, representation or relationship (silhouette/scale/hierarchy in the pictures). A JSON name, local gesture, zoom, or same tableau with new labels is not a relay. Graphic/part-only scenes may lead with compact ownership cues; no event quota.
- **Whole duration:** through the picture end, including after speech — supported consequence, delayed tails and a readable result or next handoff. Filler recap/summary or a parked tableau fails; an earned hold is valid. Invent no unsupported events/motives.
- **Visual events:** declared change, hierarchy, secondary motion, result/hold and exit actually appear; `kind: visual` does not exempt physical action from anatomy/contact review.
- **Referent/relation:** crops/enlargements/substitutions keep distinguishing contours and ownership/support/contact context and resolve at delivery size; a significant alternate reading fails or stays unknown — a label cannot repair the silhouette.
- **Information gain:** an observable state, temporal relationship or unresolved comparison becomes legible; a magnifier/arrow/label on an unchanged tableau is not enough. Preserve spoken uncertainty.
- **Physical/figures:** causality chain, legible force/contact/effects, natural arms/hands (visible task, credible entry/exit), clean recovery/staging. Floating grips, teleportation, duplicate limbs, arms raised through unrelated beats, effects covering missing acting fail.

### Every caption group must pass, in every language

- **Semantic rhythm:** group at speech pauses/complete dependencies (noun phrases, verb+object, phrasal verbs, names, number–unit); never clear a preposition/subordinator before its continuation. Check adjacent full compositions across replacements; no fixed character/word/duration splits or English-token forcing.
- **Reveal/emphasis/hold:** semantic units reveal in voice rhythm, the key phrase develops, settles and holds to read. Static sentences, per-character flashing, reused bounces, constant popping, equal emphasis, abrupt disappearance fail.
- **Shaping/timing/readability:** actual script, licensed font, correct CJK/Arabic/combining-mark shaping, complete shaped units; match audio with no omitted/duplicated/reordered/overlapping words; safe, contrasted, unobscured, at most three semantic lines.

Also check the complete film with sound — presenter identity/acting, narration, material SFX at contacts, intelligibility, composition, transitions. Actual listening only; waveform/metadata cannot substitute.

## Accept or return for local repair

Run `accept` only with the candidate, its extracted evidence directory, the completed independent review and `--preview-ready /absolute/preview-ready-directory`. The receipt must bind the same candidate/evidence and a genuinely pre-implementation plan checkpoint. Preview readiness is a prerequisite, not a substitute for the full action/caption review. The command must reject mismatched fingerprints, altered/missing evidence, incomplete coverage, any non-pass criterion and unresolved blocking issues. Only then does it create `delivery.json` with `status: visual_review_passed` and `user_acceptance: not_inferred`, bound to the exact reviewed bytes and report. A technical command cannot authenticate a reviewer's honesty; truthful actual-media review remains mandatory.

Any change to the candidate, relevant project input, review plan, evidence or review invalidates the old acceptance binding. Repair the failed interval or language treatment within the user's scope, reuse unaffected approved assets/audio, encode a new candidate and rebuild/review the affected evidence plus the resulting full film. Do not mark an old report current by renaming a file or copying its approval text.

If a reviewer cannot watch or hear the required material, leave the candidate pending and state the missing check. A successful `accept` records independent visual acceptance; record the final user's real response separately when it exists. Do not claim the user has accepted an unseen film. Deliver the MP4/preview together with its verified absolute folder link, review status and remaining gaps; publishing still requires its own authorization.

## Strict execution recipe

The full step-by-step recipe — studying the targets, designing before code, the storyboard rehearsal, final-PNG review, and preview readiness, with exact commands and rehearsal, checkpoint and preview-review record shapes — is in [b5-strict-execution-recipe.md](../../../b5-strict-execution-recipe.md). Open it when strict QA is explicitly selected; its pre-encode and independent review receipts are not default-preview prerequisites. Its stages:

1. **Study the actual targets** before choosing choreography: the latest filled Mei example and its exact 11.37-second approved film (mandatory on first use and every new B5 story), the takeover mechanism implementation, CrazyMei and Spider complete composites, and the baseline/avatar/left-stage/sound contracts. Record what was actually observed and how mechanisms transfer; a contact sheet is not proof of watching or hearing.
2. **Design before implementing:** lock the ordinary actor model, plan the succession of main visuals and caption groups, write the scene template, action cards, `scene/visual-plan.json` and `scene/preview-plan.json`, then pass the independent storyboard rehearsal and `plan-lock` before code.

### Independent storyboard rehearsal before plan-lock

A fresh independent reviewer reads neutral-ID storyboard images before intent is revealed, saves that reading, then compares it with the brief, plans and target films. A significant alternate-object reading or lost ownership/contact must be repaired or remain `fail`/`unknown`; a failed, unknown or unperformed rehearsal blocks plan-lock and implementation. Changed plans, study or images invalidate the old binding and require re-review. Storyboard approval covers the planned still sequence only. Record shapes and disposition rules are in the recipe detail file.

3. **Author and inspect a candidate internally**, fixing weak staging before exposing the first render.

### Review the exact final PNGs before encode

One fresh two-stage review of the current final PNGs by the same independent reviewer: neutral main-stage crops first (sealed before intent is revealed), then exact full compositions including adjacent caption reveal/settled and replacement states. Neither view substitutes for the other; a copied storyboard pass or older render review cannot authorize this render. Commands (`frames`, `png-review-pack`, `png-first-read-seal`, `png-review-check`, `encode`, `review-pack`), diagnostic-mask rules and phase-2 record requirements are in the recipe detail file. PNG review does not establish full dynamics, listening or continuous audiovisual synchronization; those checks remain required on the encoded candidate, including its own fresh image-first reading.

4. **Pass internal preview readiness, then show the user:** a separate reviewer completes the image-first reading, inspects the candidate's complete silent stage and complete film with sound against all three targets, and only a passing `preview-ready` receipt makes the candidate eligible to show as the requested preview. User acceptance is still pending; if playback/listening is unavailable, disclose the missing capability and keep the result internal, or share an explicitly requested diagnostic honestly as incomplete. Never fabricate playback.

## Detail Files

- [b5-visual-acceptance-schemas.md](../../../b5-visual-acceptance-schemas.md) — `visual-plan.json`/`review.json` schemas; open with `muse.read` when writing or checking either.
- [b5-visual-acceptance-criteria.md](../../../b5-visual-acceptance-criteria.md) — full review protocol and event/caption criteria; open with `muse.read` when reviewing.
- [b5-strict-execution-recipe.md](../../../b5-strict-execution-recipe.md) — full recipe and commands; open with `muse.read` only for explicit strict QA.
