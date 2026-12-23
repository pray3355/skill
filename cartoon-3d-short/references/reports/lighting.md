# Lighting: reference vs ours

Private study of 67 reference frames (20 videos, 720x1280, captions masked), 539 frames every 2 s for
grade stats, and 36 of our stills (540x960; pixel widths quoted as 720-wide equivalents). Scripts, CSVs
and crops are in `references/lighting/`. No stills were rendered for the study and nothing under the
Remotion project was edited. Recipe values are starting points from a numerical model of our render path
(`scripts/model.py`); calibrate them on the first real render (Calibration, below). Per-frame evidence
and full implementation code are in the detail files at the end.

## The rules that matter

- **Day shadow = about 0.5 x lit, in the surface's own hue, slightly more saturated.** Measured on wood
  shade/lit Y 0.49-0.52 (0.37-0.65 overall; per channel R .54-.56, G .46-.50, B .47-.50); warm on wood,
  saturation up +.02-.13 in shade; warm on wood, green on grass, bluish only on grey metal. Ours are Y 0.25-0.38, ~2x too dark, and lose colour: deck
  blue ratio .11-.18 (muddy orange), paving goes grey (sat .17 -> .07, hue 40° -> 176°).
- **Sunset shadow = a violet-blue replacement colour**, not dimmed orange: shade/lit Y 0.15-0.27, per
  channel R .08-.15, G .16-.30, **B 1.35-3.04** (orange ground #db9044 -> #5b5173). Additive light
  cannot do this. Interior light patches are colour replacements too (yellow patch on a green wall).
  Ratios like these need a shader mixing a lit colour and a shadow colour; intensities alone cannot.
- **We have no golden shadows at all**: our golden ground is V .30-.47, sat .74-.95 dark olive/brown
  everywhere with no light/shadow pattern (modelled ground shade/lit about (.55, .64, .81)), because the 14.5° sun adds little to horizontal ground and
  the ground sits at shade level. Our day shade is hemisphere + fill only, physically (0.28, 0.36, 0.50)
  of lit, and the PBR-Neutral toe (`x - 6.25x²` where the channel minimum is below 0.08) then crushes
  the small blue channel of warm shadows and greys the stone.
- **Key direction** (az from the view axis: 0° sun straight ahead = backlight, 90° side, 180° behind
  camera; estimates ±15°). Reference day: side-back from screen right (az ~50-70°, el ~40-55°) in 6/20
  frames, frontal-soft for facade shots in 7, top in 2. Sunset: **10/15 backlit** (az 0-40°, el ~3-15°),
  long shadows toward the camera. Ours: 29 of 41 camera keys front-lit (sun 116-163° from the view
  axis), 9 side, 3 back; all 6 golden keys 114-156°, so no backlight; sun on screen right in 38/41.
  Current `LIGHTS.day.sun` is (-0.45, 0.8, -0.4), el 53°. Flat front light by day and golden lit from
  behind the camera are the gaps, not shadow softness.
- **Shadow edges are already right.** In-focus reference edges are 3-12 px @720, ours 3-10 px. The very
  soft reference shadows (16-124 px) sit in DOF-blurred foreground; a dusty interior sun shaft is 48 px.
  Keep a crisp shadow map; softness comes from depth.md's lens blur, not a big light.
- **No AO.** The reference has no SSAO-like darkening: contact is the ink line plus cast/blob shadow.
  Small props get a short ramp only (bowl 25% darker, gone in 8 px; boardwalk ramp 11 px). Do not add
  SSAO: in postprocessing 6.37 it needs a NormalPass (a second full render ignoring our alpha-tested
  cards) and adds grime the reference does not have. An optional interior-only snippet is in the recipe
  detail file.
- **Character ground shadow**: day is a soft elliptical **blob** offset away from the sun, Y ratio
  .52-.74, edge 3-12 px; sunset is long soft figure shadows; interiors often have none. Ours are hard
  full-silhouette shadows of the cards (rifles, legs) in every light.
- **Heads stay bright in every light**: reference V .97 (.86-1.0), tinted by the scene (sat .03 day,
  .23 sunset, .21 night), side gradient |lr| .14 (.05-.36) toward the key, top brighter (tb -.11), no rim (1.03).
  Measured light colours on white heads: day #f8f1ef, sunset #fddeb6/#fde7d0, warm lamp #fcdfbd,
  moonlight #b1ace7, window #d9b5e7; cards receive light patterns (a window stripe crosses a face) but
  dim only a little. characters.md adds a soft shadow-side crescent (0.88-0.89x, lavender
  x(0.92, 0.90, 0.96)) and a stronger torso gradient (1.0 -> 0.55-0.66). Ours: V .82 (.65-.92), flat (gradient
  .008, pasted-on look from emissive 0.36), grey in shade (#ae9786, V .68), orange-dark at golden
  (#bd7c48/#a46d41, sat .61-.62).
- **Specular only on metal** (copper pot, cannon, armour, iron ball), one soft broad highlight; wood,
  ground and characters have none. Ours have none (all Lambert); iron and steel could get one.
- **No rim lines.** Sunset backlight shows as bloom and haze around silhouettes. Our film needs only the
  golden sun glow: r50 about 13-26% of frame width at the frame edge (bloom settings in depth.md 6.4).
- **Sky and haze**: reference day sky tops #238bf4/#0a6beb/#377ff1/#5ca3e0 (sat .59-.96) over a pale
  horizon (#b5d9fb-#f1e3d4); ours #8bb5e6/#9abfe9 (sat .34-.40, no gradient) is washed out. Day distance
  haze is blue (hills #94cefe, cliffs lavender #a7a3af), sunset pink/peach (#db9594, #d1a57c), night fog
  violet #877aea. Exact sky/fog numbers are depth.md 2.2/6.5; in-frame samples here agree (`sky.txt`).
- **Grade**: reference day L* p2 15.5, p98 95.3, vivid .28, warm darks (hue 39°, C 12.4); ours p2 1.2,
  p98 79.6, vivid .05, grey darks (C 4.1) — darks crushed and grey, highlights dull. Sunset split_b
  (warm brights minus darks) is +26 in the reference vs +4.2 in our golden. The two-tone shadow colours
  fix dark-band hue and chroma; exposure and highlights belong to the grade report.

## Recipe (three 0.175, postprocessing 6.37.2)

Full code — `lights.ts` replacement, new `src/videos/bridge/shade.ts`, and the `build.ts` / `world.ts` /
`cast.ts` changes — is in `lighting-recipe.md`. The design:

- Every world material (Lambert from `lam()` / `toLambert()`, plus the water material) gets stylised
  **two-tone** shading: `albedo x mix(shadeCol, litCol, sunTerm)`, where `sunTerm` is the real
  shadow-map visibility times a soft N·L terminator, and the shadow colour is chosen per preset from
  the measured ratios. Visibility is captured inside three's own light loop (directional light 0, the
  only shadow caster), so nothing is computed twice. Metal uses two-tone Phong (`iron` #2c2f36 specular
  #8a8a8a shininess 60; `steel` #9aa3b3 specular #b0b0b0 shininess 45) so its one highlight survives,
  masked by shadow.
- Character cards get their own shading (`cardShade()`): scene light-colour tint, bright floor
  (`charShade` .86 day / .88 golden, so shadows dim them only to that), side gradient toward the sun
  (head ~14% at the far edge, torso ~20-25%), lavender far side, slightly brighter top, **no emissive**.
  Modelled with our peach skin #f7d6b6: day lit head #ecc6a4 (V .93), in shadow #e2bb9c (V .89) vs
  today's #ae9786 (V .68). The head-zone split (v 0.55-0.62, centre 0.72) assumes the 600x1000 card
  with the head in the top third; adjust if characters.md changes proportions.
- The sun is placed **relative to each shot's camera** (az/el below) and frozen for the whole shot,
  using the camera at the shot's first frame. Allow per-shot `sunAz?` / `sunEl?` overrides in `SHOTS`
  when a facade must be front-lit (e.g. shot 2 town wide, az 120).
- **Contact blobs**: one instanced multiply-decal ellipse (0.7 x 1.1 m, offset 0.25 m away from the sun,
  soft rim the outer 28% of the radius, ~10-14 px @720 in a medium shot) under every standing card,
  drawn after ground (renderOrder 0.5) and before cards (renderOrder 1); skip `crowd: "water"` shots
  and swing riders. Day multiply Y ~.59, inside the reference .52-.74. Cards do **not** cast by day
  (az 75 puts the sun 15° off the card plane, so they would cast a thin sliver; reference day frames
  show blobs) and **do** cast long silhouettes plus a light blob at golden — this refines characters.md's
  "keep the cast shadow + blob". Actor material: `cardShade` Lambert, alphaTest 0.5, DoubleSide,
  alphaToCoverage, receiveShadow (keeps the dim-to-.86 visibility), no emissiveMap in `bind()`; the
  RGBADepthPacking customDepthMaterial stays.
- **Shadow map**: keep PCFSoft, mapSize 4096, focus-fitted frustum `Rr = clamp(dist*1.15 + 7, 12, 95)`
  (texel 6 mm close-up, 4.6 cm wide; edges stay 3-10 px). No PCSS or big blur radii. Bias day -0.00025 /
  normalBias 0.015·Rr/12; golden (sun at 9°) -0.0006 / 0.03·Rr/12 against grazing-ground acne, which
  shows as violet speckles — check the swing shot first. At el 9° a 2 m card throws a ~13 m shadow, so
  use `Math.max(Rr, 16)` for golden shots. Only if edges still look too crisp after DOF: variance
  shadows, radius 3, blurSamples 12 (costs a blur pass; light bleed is fine at these ratios).

Preset values (linear RGB multipliers, may exceed 1; sky/fog fields are depth.md 6.5 values, merged
into one table; full typed `lights.ts` in the recipe detail file):

- **day**: az 75, el 48; lit [1.54, 1.47, 1.35], shade [0.80, 0.71, 0.83], lift [0,0,0], lambert 0.35,
  sideK 0.82, term 0.2; charTint [1.0, 0.94, 0.92], charShade 0.86, charGrad 0.07, bodyGrad 0.2,
  sideTint [0.92, 0.90, 0.96]; blob [0.62, 0.58, 0.58], actorShadow false; top #4284d3, hor #c9cdee,
  skyCurve [0.0, 0.5, 0.6], fog #b0c0e8 near 25 far 420, sunDisc #000000; sun #fff3e0 x2.3, hemi sky
  #dcecff ground #b49a78 x0.9 (unpatched materials only; fill intensity 0); bias -0.00025,
  normalBias 0.015.
- **golden**: az 15, el 9; lit [1.42, 0.79, 0.48], shade [0.176, 0.206, 0.72], lift [0.035, 0.03, 0.075],
  lambert 0.35, sideK 0.82, term 0.07; charTint [1.0, 0.78, 0.56], charShade 0.88, charGrad 0.1,
  bodyGrad 0.25, sideTint [0.85, 0.80, 0.95]; blob [0.75, 0.74, 0.9], actorShadow true; top #443876,
  hor #ffd08a, skyCurve [0.05, 0.6, 1.0], fog #f4c68c near 20 far 360, sunDisc #ffd9a0; sun #ffab5e x5.5,
  hemi sky #b9a4e0 ground #7a5a6a x0.5; bias -0.0006, normalBias 0.03. Az 15/el 9 puts the sun just
  outside the right frame edge for every golden camera, halo entering frame, 2 m cards casting ~13 m
  shadows toward camera as in the reference.

`charTint` values are measured light colours for **white** heads, as the reference uses. If our heads
keep peach skin #f7d6b6, use golden [1.0, 0.88, 0.76] and day [1.0, 0.97, 0.96] so head saturation
stays ≤ .37 instead of .46. Model-predicted results (with Neutral tone map) include day wood
#db9349/#a76832 (Y ratio .50) and golden sand **#dc9244/#565072** (Y .25) vs reference #db9044/#5b5173;
full predicted table in the recipe detail file.

## Calibration (first render after implementing)

1. Render the same test stills (b_100, b_1810, b_1900, c_1450, b_1500, b_1680, c_1745).
2. In `references/lighting` run `python scripts/run_auto.py`, `python scripts/run_pairs.py` (boxes are
   pixel coordinates; re-pick if framing moved), `python scripts/heads_ours.py`, `python scripts/grade.py`.
3. Targets: day deck/paving shade/lit Y **.45-.55**, per-channel R ≥ G ≈ B, saturation not lower than
   lit; golden ground lit V ≥ .75, hue 25-35°; golden shade B ratio ≥ 1.3 (aim 2-3), hue 240-260°;
   heads V ≥ .86 everywhere, |grad_lr| .10-.17, grad_tb -.05 to -.13; day dark-band chroma C ≥ 10, hue
   20-60°; sunset split_b ≥ +15.
4. If a shade ratio misses, scale that channel of `shade` by target/measured and repeat; the Neutral
   toe makes it slightly non-linear, so 2 rounds are usually enough.

## Priorities by visual impact

1. **Two-tone shadow colours** (`shade.ts` + `twoTone()` + preset lit/shade): day shadows grey-muddy
   Y .25-.38 -> warm Y .50 with saturation kept; golden shadows become violet-blue (B ~3x lit).
2. **Golden as backlight** (camera-relative az 15/el 9 + depth.md sunset sky and sun disc): long shadows
   toward camera, lit ground V ≥ .75, violet shade, sun glow at frame edge; shots 11-13 stop being
   "dim orange day".
3. **Card shading** (no emissive, per-scene tint, bright floor .86, side gradient, lavender far side):
   heads stop going grey (V .68 -> .89) or orange-dark (sat .62 -> ~.3).
4. **Day key from the side, frozen per shot** (az 75/el 48): shadows run across frame, facades get lit
   and shade sides instead of flat front light in 29/41 keys. Sky/fog (depth.md 6.5) rank next to this.
5. **Character ground shadows** (offset soft blobs, casting off by day, on at golden): replaces hard
   rifle-and-leg silhouettes. Metal highlights are small.

## Detail Files

- `~/workspace/custom-skills/cartoon-3d-short/references/reports/lighting-measurements.md` — method, per-frame key-direction table, all same-surface
  shadow pairs, penumbra/contact/head/glow/grade tables, comparison crops, and the script/CSV/crop
  inventory. Open when checking a number above against its evidence or re-running a measurement.
- `~/workspace/custom-skills/cartoon-3d-short/references/reports/lighting-recipe.md` — full implementation code: `lights.ts` replacement with
  predicted results, `shade.ts` (two-tone + card shaders), `build.ts`/`world.ts`/`cast.ts` changes,
  shadow-map settings, and the optional interior SSAO snippet. Open when implementing or calibrating.
