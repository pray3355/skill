# Characters: how the reference builds its 2D cast vs. our bridge cast

Private study of the reference channel's 2D cast against our pre-fix bridge cast. Only general
construction rules were taken; none of its characters is copied. Evidence: 96 frames from all
20 reference videos, 38 head-contour fits from 19 videos (23 front and 8 three-quarter views
usable), 15 full-body crops from 9 videos, and 3 of our bridge stills (riflemen, officer, crowd).

**Status:** the construction below is now in the templates (`templates/*/toon.ts` has the plum
ink, `headBlob` and `BUILD`), and the default face/head has since moved on: face v3.3 "emote",
wide head v3, skin `#fbeadf`, eyes 0.32 W apart and bald-by-default are in
`../../bible/characters.md` (approved 2026-11-18) and win over the v2 face numbers here for new
shorts. This report stays the measured evidence and the bridge-cast spec. The original crops,
data and scripts were under `references/characters/`, which is not in the current skill tree.

## Short answer

The user was right about the bodies; the head diagnosis needed correcting.

- **Heads are rounder in the reference, not less round.** Theirs are slightly wider than tall
  (H/W 0.93); ours were tall ellipses (H/W 1.17). What makes theirs look hand-drawn is that the
  shape is not a perfect ellipse: a slightly pointed crown, a fuller jaw narrowing to the chin,
  about 10% left/right asymmetry, a few degrees of tilt, a plum outline about 3× thicker on the
  bottom/shadow side than at the top, eyes and mouth shifted toward the facing side, and no
  blush or eye catchlights.
- **Bodies:** their adults are about 3.5 head-heights (HH) tall — a bean torso on long legs drawn
  as single thin ink strokes, with ink-dot hands. Ours were 2.7 HH with limbs about 5× too thick,
  skin-coloured ball hands and big oval boots. That reads as "chibi sticker".

Units below: `W` = head width (face fill inside the outline), `HH` = head height, `u` = 1% of W.
Canvas angles: 0 = right, 90° = down.

## Measured rules

### Head contour

Front-view medians (n=23) vs. our old ellipse: H/W **0.93** vs 1.17 (25% too tall); egg taper
**−0.125** (narrower at the chin) vs 0; crown exponent n_top **1.70** (slightly pointed) vs 2;
jaw n_bot **2.26** (fuller) vs 2; asymmetry **+0.10** (one side wider) vs 0; tilt per character
(median −1°, spread −8.6…+3.0°; three-quarter views +19°) vs 0. Contour wobble is only ~1.0% W
RMS, so smooth curves are fine — shape variety is what was missing. The silhouette bulges on the
side the face turns to, and the eye pair shifts the same way by **+0.08 W** (range +0.03…+0.13);
ours was centred. Full fits, IQRs and the superellipse model are in the measurements detail file.

### Outline (ink)

Median width **5.0% W** (reliable 10 heads; 5.9% over all 23). Thick/thin ratio around one head
is **2.9–3.5**, weighted to the bottom and shadow side: normalised octant medians run from 0.65
at top-right to 1.11 at bottom-right, and the thickest point clusters at 50–90° (median 64°,
bottom-right), flipping to the other side when the light does. Ink core is dark plum
**#201628…#2f1d28** (warm under orange light); ours rendered crushed to #0a0014 black on screen (target on screen ≈#2a1b28).
Inner detail lines (brows, mouth) are ≈0.6–0.9× the outline, clothing seams/pockets ≈0.4×.

### Face colour, shading, features

Reference faces are bright: median luma **0.93** (white #fef9f6 / #e7edf5–#fffcfc, cream/skin
#ffe0b4, #f6b988, #e9c8ae) against our 0.62–0.81 on screen. Shading is a **soft crescent** away
from the light — flat to r≈0.6R, falling over 0.6→0.8R to **0.88–0.89×** the lit value, ~150°
wide, never a hard cel edge. Shadow tint follows the scene: white heads ×(0.92, 0.90, 0.96)
(lavender), skin ×(0.96, 0.86, 0.84). No measurable grain. **Blush 0 of ~40 faces, catchlights
0 of ~40**; ours had blush on 11 of 14 expressions and a highlight on every dot eye.

Features (÷ W, y from head centre, + = down): eye spacing **0.26** (ours 0.38, 45% too far
apart) at eye height ≈0.00. Default eye is a **lidded half-disc** (0.18-wide lid line, dark
half-disc 0.18×0.10–0.12 below) for a deadpan look; also flat dashes and vertical oval dots
≈0.09×0.13. Shock eyes are white circles **0.21–0.24** across, almost touching, pupils ≈0.06.
Brows are **0.17–0.18 × 0.045–0.055**, tapered, at y −0.20, often one higher (skeptical); ours
were thinner, lower (y −0.12) and symmetric. Mouth at y **+0.19**, shifted to the facing side;
neutral mouth a short tilted dash 0.09–0.14 × 0.04–0.06 (ours 0.18 wide); grin/open 0.22–0.42
with a white teeth box, O-mouth 0.19–0.21 × 0.24–0.29, interior #54212a/#5c222b. No nose or ears
in front view; three-quarter view gets a small nose tick on the facing side and hair wrapping
the back — remove our skin-bump potato nose.

### Bodies

Adult medians: total **3.5 HH** (3.3–3.7), chin→torso bottom **1.1 HH**, torso bottom→sole
**1.4 HH**, torso width **0.80 W**. Kids are 2.7–3.0 HH with near-adult heads. Our adults were
2.7 HH (torso 0.83, legs 0.86 — kid proportions). Limbs (÷ W): legs are **one ink stroke
0.05–0.08** (median 0.055), no knees, slight curve, A-stance (feet ≈0.45 W apart, hips ≈0.3 W);
arms ≈**0.05** from inside the torso sides, no shoulders or elbows; hands are **filled ink dots
0.08–0.15**, no fingers, props held by the dot; feet are short round-capped strokes **0.15–0.25
long, ≈0.07 thick**, pointing outward (front) or forward (side). No neck; the head overlaps the
torso top. Ours: leg/arm tubes 0.28/0.25 W (5× too thick), skin ball hands 0.23 W, boot ovals
0.39×0.26 W.

The torso is a vertical **bean/capsule**: top narrower and hidden under the head, widest at
60–70% of its height, bottom fully round, same thick-thin outline as the head — not our rounded
rectangle. Torso shading is much stronger than on faces: lit→shadow **1.0 → 0.55–0.66** as a
smooth gradient, about half with a light rim (0.8–0.97) just inside the shadow-side edge; ours
was one flat colour plus a hard darker band. Clothing detail is at most ~5 elements per torso
(button dots ≈0.04–0.06 W, pocket, belt, tie, collar, stripes) as flat fills with thin inner
lines; ours was already at that level. Hats sit **low**, covering the top 25–40% of the head,
base edge following the skull in a shallow "smile" (sag ≈0.05 W), tilting with the head, brim
sticking out on the facing side. Poses are rarely symmetric: torso lean 3–8°, head tilt ±5°
(three-quarter up to 19°), one arm busy while the other hangs, feet turned out. Grounding is
real 3D cast shadows plus a soft contact blob under the feet (keep our cast shadow, add a blob
≈0.5 W × 0.06 W, alpha 0.3, blurred — a lighting topic). Side/three-quarter: features slide
0.1–0.15 W toward the facing side, torso narrows to a ≈0.6 W bean, legs stay two thin strokes
with the far one darker.

### Fix order, by visual impact

1. **Body build and limbs** — the biggest silhouette change; this was the user's "poor body
   structure" complaint and the "cheap sticker" look.
2. **Head contour** — taper + asymmetry + tilt, not "less round".
3. **Thick-thin plum outline**, weighted away from the light and toward the ground.
4. **Face library** — closer eyes, lidded deadpan default, no blush or catchlights.
5. **Value and shading** — bright faces, soft head crescent, broad torso gradient.

## Drawing spec (600×1000 design units, soles at y=975)

### Builds

`W = 2a` is the head path width, `HH = 2b`. Kid heads are almost adult-sized; only the body is
shorter. Use a `build` flag, not the old `head: 1.15`.

| build | used for | head a / b (W × HH) | chin→torso bottom | legs | total | torso width |
|---|---|---|---|---|---|---|
| **adult** | riflemen, parent, townsfolk | 118 / 111 (236 × 222) | 1.10 HH = 244 | 1.40 HH = 311 | **3.5 HH**, crown y≈198 | 0.80 W = 189 |
| **stout** | officer | 118 / 111 | 1.15 HH = 255 | 1.32 HH = 293 | 3.47 HH | 0.92 W = 217, rounder belly |
| **kid** | kid | 112 / 108 (224 × 216) | 0.85 HH = 184 | 1.00 HH = 216 | **2.85 HH**, crown y≈359 | 0.72 W = 161 |

### Head contour

Base values plus per-character variation from a seed (`who.i`): b/a **0.94** ±0.04, egg **−0.12**
±0.03, nTop **1.75** ±0.15, nBot **2.30** ±0.15, asym **+0.08 × facing** (0.06–0.10, random sign
when facing = 0), rot ±4° random, noise 0.8% radius (harmonics 2–4, seeded phases). Side view:
asym +0.12 (jaw forward), rot +3°. Three-quarter: b/a 1.02, egg 0, nTop 2.2, nBot 1.9, rot ±12°
toward the facing side.

### Line weights (u = 1% of W ≈ 2.36 units for adults)

Head/torso outline **w0 = 5u ≈ 11.8**, varied as `w(θ) = w0·(1 + 0.45·cos(θ − θthick))` (thin
6.5, thick 17.1), with `θthick = atan2(−sin(light) + 0.8, −cos(light))` — 65° for upper-left
light, matching the measured 64°. Hats/props 0.85×w0 uniform, round joins. Legs 5.8u ≈ 13.7 in
`mix(pants, INK, 0.55)`, slight bow, no tube or rim. Feet 7.5u thick, 16u long. Arms 5.2u ≈ 12.3
in `mix(jacket, INK, 0.5)`. Hands ink dot r = 5.5u ≈ 13. Brows tapered 5u inner → 2.5u outer,
17u long. Eye lid/dash/arcs 3.8u, mouth line 4u, clothing internal lines 1.5–1.8u. At texture
tier k=0.4 keep every line ≥ 1.5/k design units (≈4) so lines survive mip-mapping.

### Colours

| role | hex |
|---|---|
| INK | **#241726** (reference core #201628–#2f1d28; replaces #221f2e) |
| skins | **#ffe2c2, #f5c9a0, #ecd0b6, #c99067** — must land at luma ≥0.85 on screen |
| skin shadow | `mul(skin, [0.96, 0.86, 0.84])`, e.g. #ffe2c2 → #f5c2a3, soft crescent only |
| optional pale townsfolk-white head | #fbf8f4, shadow `mul(…, [0.92, 0.90, 0.96])` = #e7dfea |
| rifle-green coatee | **#357650** (lifted from #2f6a43), shadow `mul(…, SH_CLOTH)` = #234e3b |
| cross belts / buttons | belts **#f1efe6** rim INK 1.8u; rifleman pewter #d9dde0, officer brass #e8c45a |
| trousers / boots | #3d4440 → leg stroke #2f2b32; feet INK (kid #f4f1ea with ink rim) |
| shako | body **#3a3d47**, shadow #24262d, peak #16171b, badge #c9ccd2, tuft #2b7a4b, officer band #e8c45a |
| officer / kid / parent | sash #c0353a, moustache #4a3020; kid jacket #f08a2c, pants #3b5b9a, cap #e2453c; parent coat #7b5ac9, hair/shoes #5a3b2a |
| mouth / tongue / sclera / sweat | #5a1e28 / #e86e78 / #ffffff / #9fd4ff |
| CHEEK #f3aa98 | **drop** — the reference has no blush |

### Face, body, shading

Face layout (v2): eyes at x = cx + 7u·facing ± 13u (shock ±12u), y = cy; brows y = cy − 20u
(−17u under a brim, face drawn after the hat so brows can overlap it); mouth x = cx + 8u·facing,
y = cy + 20u. No blush, no catchlights; optional quirk: facing-side brow 2u higher. The full
14-expression table is in the cast-spec detail file; new shorts use the v3.3 emote face instead.

Front body draw order: legs/feet → arms and dot hands (from behind the bean; draw an arm after
the torso only when its hand is in front, e.g. holding a prop) → torso (shaded fill → clothing
clipped to torso → ink ring) → head (shaded fill → ink ring) → hat → face last. Placement: hips
at torsoBot − 0.12 HH, x ±15u; feet x ±22u. Arms hang **outside** the bean — shoulder
(±0.85·Ta, chin + 0.12 HH), elbow ±(1.12·Ta + 4u) at +0.48 HH, hand 3u further out at
chin + 1.04 HH; arms drawn inside the torso vanish behind it. Torso blob: `a = (tw/2)·W/1.06`,
`b = (torsoBot − (chin − 0.25 HH))/2`, nTop 2.2, nBot 2.6, egg +0.12, asym 0.04·facing. Lean
everything above the hips 3–6° (marchers alternate ±2° with the step). Side view: same head blob
(asym +0.12), one lidded/dot eye, small nose tick, no bump nose or ear, torso bean a = 0.31 W
with belly forward, thigh = shin = 0.72 HH strokes (far leg darker), one swinging arm stroke
0.95 HH ending in a dot hand. Exact side/cast coordinates are in the cast-spec detail file.

Shading: fill the shape with the shadow colour, then a copy shifted toward the light in the base
colour, blurred, clipped to the shape. Head: shift 0.30R, blur 0.09R, multipliers SH_SKIN
[0.96, 0.86, 0.84] or SH_WHITE [0.92, 0.90, 0.96] — full shadow only in the outer ~30% on the
far side. Torso: shift 0.55R, blur 0.18R, SH_CLOTH [0.64, 0.66, 0.74], optional 2u rim light
along the shadow edge in `mix(jacket, #ffffff, 0.45)` at 55% alpha. `light` is the canvas angle
the key light comes from, per shot, quantised to 45°; the outline's thick side follows it. Grain
off by default (at most 2% multiply noise clipped to shapes). Never a hard cel step. Faces must
render light (luma ≥0.85 lit, ≈0.75 in shade) — that is a material/lighting matter; coordinate
with the lighting/grade reports rather than reviving the old emissive fix.

Implementation notes: `ctx.filter = "blur()"` works in Chromium canvases (Remotion's renderer)
and texture draws are cached per key, so the blur is paid once per pose/light/expression.
Characters rotated with `p.rot` rotate their light shift too — negligible under 8°. After
implementing, check one still each of rifleman, officer and kid at the same head height before
trusting the numbers.

## Detail Files

- `characters-measurements.md` — full measurement tables (head fits with IQRs and the fit model,
  outline octants, face/feature ranges, per-figure body table, torso/hat/pose detail). Open when
  a summary number here needs its spread, sample size or method.
- `characters-cast-spec.md` — v2 face library (14 expressions), exact side-view coordinates, and
  bridge-cast fitting (riflemen, officer, kid, parent, townsfolk: garments, hats, props,
  `swingKid` offset). Open when rebuilding/matching the bridge cast or a v2-face template.
- `characters-implementation.md` — the original TypeScript recipe (`blobPts`/`headBlob`,
  `Pen.shadedFill`/`inkRing`/`band`/`rimLight`, `faceV2`, `bodyFrontV2`, `hatV2`, `light2D`,
  file-by-file change list) and the original study's file inventory. Open when porting the
  construction to a template that lacks it — check the template first, most already have it.
