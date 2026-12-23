# B5 optional strict visual acceptance: candidate, evidence, independent review

## Scope: explicit formal QA, not the default preview

Ordinary requested previews use the [default first-preview workflow](b5-first-preview.md): one actual candidate playback review, compact findings, and local repair. Do not load this evidence protocol or require its receipts merely to make a 10-second preview. Use the protocol below only when the user explicitly requests strict independent QA or a stated delivery contract requires formal evidence-bound acceptance. Its stricter checks never imply user acceptance.

This protocol applies to the **new B5 candidate selected for formal acceptance**, in any language and native aspect ratio. It strengthens the existing B5 route; it does not create another Skill or change B1–B4. Existing immutable, actually accepted baseline composites retain their historical acceptance. Reusing their assets or code does not transfer acceptance to a new encode.

## Separate technical success from visual acceptance

`check`, `validate` and `frames` establish only their stated technical checks. Hashes, fixed-length bones, a valid cue ledger, changing pixels and a successful encode cannot establish a good visual-event relay, causal acting, natural arms or readable animated captions. Do not describe any of them as visual approval.

`encode` creates a candidate MP4 and `candidate.json` with status `pending_visual_review`; it does **not** create `delivery.json`. An optional `--approval-note` records a real request or approval origin, with its actual scope. It cannot approve unseen media, certify review or change candidate status. Never fabricate one to make a command run.

Route: **study latest filled Mei example + approved relay film + CrazyMei + Spider → independent storyboard rehearsal → pre-code plan-lock → author → final-PNG review → encode internal candidate → extract evidence → independent media review → preview-ready → user preview / full accept**. Before first encode, a fresh reviewer sees only derived neutral stage crops and saves/seals that reading; then the same reviewer receives plans and exact full compositions, including adjacent caption reveal/settled/replacement states. The pack records full PNG hashes, crop derivation and diagnostic masks; masked pictures, plan text or an old render cannot prove what the final composition displays or clears. Templates start unknown; every result requires actual observation, a seal alone does not pass. Both ratios use the same three targets (Mei relay, CrazyMei, Spider); Jensen is historical only. Missing, unavailable, inconclusive or failing review leaves the film pending. Technical quality, independent acceptance and user acceptance are separate; approval of a face, script, preview, budget or previous version is not approval of the final film.

After a real first strict review, a local pose/shape repair may use the incremental `png-revision-review-pack` path instead of replaying the blind read; it never turns an old `unknown`/`fail` into a pass. See [local PNG revision](b5-visual-acceptance-candidate-review.md#local-png-revision-after-a-real-strict-review).

## Plan complete coverage before extraction

The pre-encode neutral first-read seal preserves a completed observation record, including honest uncertainty or failure; it is not visual approval. Its contextual phase must account for every uncertain/failed reading using the same actual image and available preceding/following images. Reasonable transitional fragments and a still's evidence limits can be nonblocking when the observed sequence supports that judgment. Ambiguous principal shapes, missing body/prop connection and failed contact remain defects; intent text or a small inset cannot repair the dominant picture. Do not erase or relabel the first reading to obtain a pass. This distinction does not waive the continuous encoded evidence below.

Keep `scene/visual-plan.json` tied to the approved original-speed voice, actual word-timing transcript and exact native ratio (fields in [schemas](b5-visual-acceptance-schemas.md)). It must cover:

- Every main left-stage event: stable ID, narration anchor, continuous interval, kind. `physical` (actual force/contact) uses six positions: **before, anticipation, contact, extreme consequence, delayed response, recovery**. Explicit `visual` (reveals, replacements, transformations, emphasis, transitions) uses meaningful ordered samples, recording before/after and handoff, not fictional mechanics. Include actor/support/grip/deformation where present. Intervals cover the **entire timeline**, no gap over one frame; holds sit inside their event with purpose/exit. Do not select only successful clips or invent motion to fill a hold.
- Every caption group: actual text, language, speech interval, semantic reveal units tied to consecutive transcript word indices covering the source exactly once, in order, no omitted/duplicate/reordered token. Define entrance, emphasis and hold; verify development in continuous playback, not sample labels. Headings are separate.
- The full encoded film, so the reviewer can inspect all transitions, uncovered moments, overall pacing, composition, sound and continuity. Neither a contact sheet nor selected clips establish that the entire film was watched.

The technical production manifest's motion `reason`, `semantic_review` and `sound_review` text remain useful context. They are **not** substitutes for review-plan coverage, extracted media files or recorded observations from actual playback.

## Build evidence from the final candidate

Run `review-pack` against the candidate directory. Extract from the **final encoded MP4**, not newly rendered substitute pictures, a separate checker animation or an earlier preview:

- Per event: kind-specific samples (six physical frames, or ordered labeled visual frames) plus a continuous **silent left-stage crop** with lead-in/out, watched at normal speed after the samples. The crop contains the complete visual, actors/props and extremes; hiding a bad contact, path or transition invalidates the evidence.
- Per caption group: before/reveal frames per unit, peak/settle frames for marked emphasis, plus a continuous caption-region clip **with actual audio**. Inspect entrance, emphasis and hold throughout; a “peak” label or static glyph proves neither animation nor speech timing.
- The candidate itself for complete audiovisual playback. Local clips diagnose a beat; they do not replace full-film review.

Preserve `evidence.json`, candidate/project/plan/transcript/file hashes and command outputs. The ledger's `source-video` entry references the complete candidate path and hash; its full-stage silent and full-caption audio crops support complete playback. Take artifact IDs/paths from that ledger, never invent them. Source-render evidence is insufficient when the MP4 differs. Do not edit extracted files, swap in a better take, or trim a failing phase while keeping its old manifest.

Keep candidate, evidence, review and delivery files **outside the project** — its fingerprint includes its files, so a `review.json` inside would change the reviewed input. Output directories must be fresh; preserve prior versions.

## Review record and binding

Schemas for `scene/visual-plan.json`, external `review.json`, `scene/preview-plan.json` and `relay-rehearsal.json` (phase rules, `word_indices`, reviewer/baseline/full-playback fields, observation and continuous-clip citation rules, unknown initial values) are in [b5-visual-acceptance-schemas.md](b5-visual-acceptance-schemas.md).

## Independent reviewer: observe, then decide

Review in two stages, by a human or separate Agent. First, before seeing script, brief, plans/cards, intended nouns or prior verdicts, view neutral-ID main-picture images from this encoded candidate with titles, captions, intent labels and descriptive filenames hidden (retain words that are themselves the event). Save an unprompted reading — subject, relation, visible action/state, alternate readings — covering each event's result, bound to this candidate's actual extracted-image IDs (rehearsal IDs come from `storyboard.images`); never replace it with a later corrected one. The reviewer must be fresh to this render's intended reading; every render needs new observation, not “unchanged relative to v3” or an inherited pass.

Second, reveal the real files, brief, action cards and language context; compare the saved reading with intent and record any correction. Then inspect the evidence, the three complete baseline composites and the complete encoded film. Author, renderer, tests or a generated checklist cannot self-certify. Record reviewer identity/type and actual playback coverage; an Agent uses its visual/audio capabilities, not code, metadata or filenames. PNG/relay observations do not certify motion, pacing or sound; unperformed AV checks remain `unknown`.

Record concrete observations per action and caption group, including where in the evidence they were observed. Mark a criterion `pass` only after observing it. Use `fail` for a visible defect and `unknown` for an unavailable, ambiguous or unperformed check. Record open issues and unavailable source comparisons honestly. An `unknown`, `fail`, missing item, blocking issue or incomplete full-film playback prevents acceptance. Never paste preset “all pass” wording or copy another version's review.

### Every main event must pass

- **Event relay and meaning:** compare each pictured lead vs subordinate context, and the whole dominant-picture sequence, with source images and the rehearsed storyboard, citing silhouette/scale/hierarchy. A named lead in JSON or a correct local gesture cannot pass a macro relay while the old tableau dominates. Each handoff needs a visible new lead, representation or relationship, judged separately from state/action change and explanatory result. Camera-size change is local coverage; zooms, repeated action or new labels on one tableau are not a relay. Graphic/part-only scenes may lead with compact ownership cues; the whole actor is not required every beat. Check before/result/next images and continuous playback; rehearsal does not prove implementation; no fixed event quota.
- **Whole-duration development:** inspect through the requested picture end, including any time after supplied speech ends. The ending must follow the current meaning through supported action/consequence, delayed tails and a readable result, or an appropriate next semantic handoff. Comparison/order graphics need an explanatory purpose in the current words; an otherwise unneeded side-by-side recap, chain or summary added to occupy seconds fails. Parking the same tableau for leftover runtime fails pacing/development; an earned result hold remains valid. Do not require unsupported events, motives or an arbitrary number of new facts to fill time.
- **Visual events:** inspect the declared transformation/reveal/path, visual hierarchy, relevant secondary motion, readable result/hold and exit. Words/graphics may be the main event. A nonphysical event does not need fictional force or a figure, but its pictures must actually implement the stated change. Do not use `kind: visual` to exempt actual physical action inside the event from anatomy/contact review.
- **Referent and relation:** compare the pre-intent reading of before/result/handoff thumbnails from the final MP4 with `referent`, `preserved_identity_cues` and the visible claim. Crops, enlargements and substitutions retain distinguishing contours and ownership/support/contact context; prefer established components/pose transforms with compact readable connections — clarity over removing human context. A significant alternate reading or unresolved relation fails or stays unknown, despite an old pass, earlier full actor, fine connector or inset; cues must resolve the dominant image at delivery size, and a label cannot repair the silhouette. Check the continuous handoff; plan words do not prove continuity.
- **Investigation and information gain:** compare the visible states with the planned `visible_information_gain`. A relevant observable state, temporal relationship or unresolved comparison must become legible. A magnifier, arrow or time label on an unchanged tableau cannot alone establish that result. Reusing an earlier picture can support a new visible order/comparison; do not demand an invented action, fact or motive. Preserve the spoken uncertainty. Record defects under the existing meaning/composition/readability or physical causality checks, not a new preset passing field.

For physical events, check causality, force/contact and recovery. For **any figures present**, additionally check ordinary source proportions, silhouette, anatomy and natural hands; their mere presence does not require a collision or six invented physics phases:

- **Causality and state change:** setup, anticipation, contact/constraint, consequence, delayed response and recovery read as one chain. In a physical event the actor's body, balance, location, silhouette or freedom visibly changes. Prop entrance, a tiny body pulse and a generic burst fail even when pixels move.
- **Force, contact and effects:** weight and direction are legible; hand/prop/ground contacts agree; material responses and secondary motion follow the contact. Effects support that force and consequence. Floating grip, teleportation, uniform prop bounces, unexplained shake or effects covering missing acting fail.
- **Natural arms and hands:** check anonymous left actors and presenter. No both-arms-raised, pinned elbow angle or repeated wave through unrelated beats. Each raised/reaching/held pose needs a visible task, support or force with credible entry, follow-through and exit; hands return to motivated rest or the next task, and a sustained hanging/resisting/trapped pose persists only while its constraint is legible. Check shoulder/body participation, bend direction, reach and hand ownership throughout. Arbitrary long arms, duplicate limbs, sliding shoulders and rigid symmetry fail. Stillness is allowed; random motion is not a repair.
- **Recovery and staging:** intentional squash/stretch has clean entry, extreme and recovery or a story-justified retained state. All extremes, actor sizes, titles, captions and presenter remain legible and uncropped. A long hold must serve the scene and lead to a changed next state.

### Every caption group must pass, in every language

- **Semantic rhythm and continuity:** group at speech pauses and complete dependencies, preserving noun phrases, modifiers, verb–object, phrasal verbs, names and number–unit pairs. Never clear a preposition/subordinate introducer before its continuation; a timing gap does not repair it. Long clauses break by meaning within the group or at a genuine semantic break — never fixed characters/words/duration or English tokens. Inspect adjacent full-composition states at every replacement, not only samples/coverage: `Wait until / the light turns green` may reveal in one group; clearing `Wait until` first strands the thought.
- **Progressive reveal:** reveal semantic units in the actual voice rhythm, with visible entrance and development. A complete static sentence throughout the group, arbitrary per-character flashing or one reused bounce detached from speech fails the animation gate.
- **Meaningful emphasis and hold:** the key word or phrase receives a readable, motivated emphasis; the viewer can see it develop and then settle. Keep enough hold to read the thought. Constant popping, equal emphasis on everything, abrupt disappearance and effect-driven obstruction fail.
- **Language shaping:** use the actual script and a licensed font with the required glyphs. Inspect CJK glyphs and punctuation, Arabic joining and bidirectional order, combining marks/diacritics or other relevant shaping. Reveal complete shaped semantic units; do not fragment a grapheme, joined word, proper name or number–unit pair to imitate a reference effect. Missing glyph boxes, separated marks, wrong reading order and substituted example words fail.
- **Timing and readability:** match the approved audio, including pauses and transitions; no omitted, duplicated, reordered or overlapping words. Inspect every entrance/emphasis/hold for safe bounds, contrast, scale, unobscured text and B5's maximum three semantic lines. Typography overrides and language fallback preserve these requirements.

The reviewer must also check the complete encoded film with sound: presenter identity and acting, narration continuity, material SFX at contacts, speech intelligibility, native-ratio composition and transitions. Record actual listening; waveform analysis or metadata cannot substitute for it.

## Accept or return for local repair

Run `accept` only with candidate, evidence directory, completed independent review and `--preview-ready /absolute/preview-ready-directory`, binding the same candidate/evidence and a genuinely pre-implementation checkpoint. Preview readiness is a prerequisite, not a substitute for the full review. The command must reject mismatched fingerprints, altered/missing evidence, incomplete coverage, any non-pass criterion and blocking issues; only then does it create `delivery.json` (`visual_review_passed`, `user_acceptance: not_inferred`) bound to the exact bytes and report. It cannot authenticate reviewer honesty.

Any change to the candidate, relevant project input, review plan, evidence or review invalidates the old acceptance binding. Repair the failed interval or language treatment within the user's scope, reuse unaffected approved assets/audio, encode a new candidate and rebuild/review the affected evidence plus the resulting full film. Do not mark an old report current by renaming a file or copying its approval text.

If a reviewer cannot watch or hear the required material, leave the candidate pending and state the missing check. A successful `accept` records independent visual acceptance; record the final user's real response separately when it exists. Do not claim the user has accepted an unseen film. Deliver the MP4/preview together with its verified absolute folder link, review status and remaining gaps; publishing still requires its own authorization.

## Strict execution recipe

Step-by-step recipe, exact commands: target study, design, rehearsal and plan-lock in [b5-visual-acceptance-recipe.md](b5-visual-acceptance-recipe.md); authoring, final-PNG review, PNG revision and preview readiness in [b5-visual-acceptance-candidate-review.md](b5-visual-acceptance-candidate-review.md). Open them when running strict QA; their receipts are not default-preview prerequisites.

### Independent storyboard rehearsal before plan-lock

Fresh-reviewer two-stage rehearsal procedure: [recipe §2](b5-visual-acceptance-recipe.md#independent-storyboard-rehearsal-before-plan-lock); record fields: [schemas](b5-visual-acceptance-schemas.md#relay-rehearsaljson).

### Review the exact final PNGs before encode

Neutral-crop first read, seal, contextual phase 2, adjacent caption states, diagnostic masks, and the `frames` / `png-review-pack` / `png-first-read-seal` / `png-review-check` / `encode` / `review-pack` commands: [recipe §3](b5-visual-acceptance-candidate-review.md#review-the-exact-final-pngs-before-encode).

## Detail Files

All in `~/workspace/custom-skills/directing-stickman-videos/references/`; open with `muse.read`.

- `b5-visual-acceptance-schemas.md` — schemas/examples for `visual-plan.json`, `review.json`, `preview-plan.json`, `relay-rehearsal.json`; when writing or checking those records.
- `b5-visual-acceptance-recipe.md` — strict steps 1–2: target study/quality table, design, rehearsal, plan-lock; when running strict QA.
- `b5-visual-acceptance-candidate-review.md` — strict steps 3–4: authoring, final-PNG review, PNG revision, preview readiness; when running strict QA.
