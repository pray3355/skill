# Textures: reference surface painting and our procedural painters

Measured study of how the reference paints surfaces, and the procedural recipe derived from it.
Private study only: derive general rules and numbers, never copy specific characters, props, or shots;
nothing from the study was uploaded.

## Current implementation (checked 2026-12-18)

The recipe is **implemented, not pending**. The HD painters live in `templates/bridge/paint.ts`
(identical copies in `templates/palace/paint.ts` and `templates/rail/paint.ts`), wired up in the bridge
template's `world.ts`, `build.ts`, and `lights.ts`. Every "ours" number in the detail files is the
pre-fix state (deck at L* 50, iron at L* 3–7, sky chroma half the reference, heavy blurry lines, streaky
water, one-tone clouds); do not quote those gaps as current.

Where shipped code differs from the original recipe below, the templates win:

- `planksHD`: ochre/tan fills (`#c99669` family, Lab L 61–69) because the merged grade lifts deck chroma
  ~×1.4 and hue ~+10°; seams are 12 px near-black `#1c0c05` (~5% of pitch, survives mips), grain stronger.
- `stoneHD`: warm per-key palettes override the colour arguments (neutral greys went lavender under the
  blue-violet two-tone shade); tower/tstone/wall/stone keys paint on 2048 canvases shown at repeat 0.5,
  with grime, rain streaks, and pits added. `cobbleHD` likewise 2048 px = 8 m at repeat 0.5, warm granite.
- `facadeHD`: 72 px/m, not 96 (half the GPU memory, still halves the old 48 px/m blur).
- Sky and water colours live in `LOOK` in `lights.ts`: sky is 5 stops by elevation written as
  tone-map-inverted linear values; water is an opaque Lambert shader with a shade term and retuned
  colours (day near `#22a7b6`, golden far `#d4a48e`). Cloud palettes there match the recipe.
- `M.iron` is Phong `#3d414c` with specular, not flat `#4b5468`; chains use real link geometry with the
  painted `chainHD` map under a `#8c847c` multiplier. `beam()` already has the lifted `#a8743f` base.

The study folder `references/textures/` (crops, data JSON, scripts, side-by-sides, prototype) is not in
this skill tree; paths to it in the detail files are provenance only. Template comments citing
"textures.md 5.1 / 5.2 / 4" mean the original numbering, now in the two detail files below.

## The reference style in one paragraph

Every surface is a few flat colour fields with a gentle broad drift, no photographic grain (fine noise
0.5–0.8, same as ours — keep it clean). Painted lines (board gaps, mortar, tile joints) are thin, about
3–5 px at 1080×1920, and lighter than the geometry ink outline: 0.7–0.9× its width (ink FWHM 4.1–5.8 px)
and about half its contrast, so surfaces never compete with silhouettes. Sun and shade sit in a narrow,
bright, saturated range; only big shapes vary in tone. Nothing except ink and gap cores goes near black:
the darkest reference iron is L* 19.

All pixel numbers below are at 1080×1920. Hex is sRGB; L*/C* are CIE Lab (D65). Method in brief:
91 frames from 14 reference videos, 99 crops, 79+14 surface patches, 40 line profiles, 11 water regions,
17 sky spans, 11 cloud crops, against 61 of our 540×960 test stills (scaled ×2, so our edge widths carry
~2 px of upscale blur; reference 720p frames scaled ×1.5). Captions sit at rows 874–934 of 1280 and were
masked or moved off before measuring. Full method, per-frame clusters, and scripts are in
`textures-measurements.md`.

## Surface targets (reference measurements)

- **Deck planks.** Target sunlit boards at L* 72–80 on screen (bright frames `#f8bb60`/`#dea04b`;
  measured medians across frames L* 61–74, C* 35–68, muted ship deck `#cd9a66`/`#bf8c5c`). Board-to-board L* std 1.2–4.2,
  within-board 1.3–2.6 — grain must never read as a gap. Gaps: FWHM ~4.6–5.5% of board pitch, 3.6–4.8 px
  near and 3.3–3.5 px mid/far (they fade rather than thin), colour `#571e00`–`#6b2903`, ΔL* 40–48 in sun.
  Board edges carry a sunlit lip (+4..+7 L*) on one side and a shaded lip (−3..−6) on the other. Small
  dark nails, rare knot rings, butt joints. Shade: shadow bands `#7d4e1c`, porch L* 45; golden dock L* 51.
- **Wood walls, hulls, beams.** Painted clapboard lines FWHM 3.0–4.1 px, ΔL* 15–19, every 23–28 px
  (aqua `#a0c5c5`, lines `#72a0aa`); hull planks almost line-free (`#d33414`, C* 77). Timber in shade or
  lamp light stays L* 27–35 (`#692c1a`, `#642717`) — a side beam must never render as a black band.
- **Stone, brick, slabs.** Blocks neutral and light: C* 5–16, L* 60–73 (`#c2b2a5`/`#9a8c7f` bridge wall,
  `#eadabc` plaza slabs), light top bevel ~+5 L*, dark bottom ~−3, 2–4 px speckles, hairline cracks,
  chipped corners. Mortar FWHM 2.8–4.5 px, depth ΔL* 14–21, grey-brown (`#87796c`, `#6c5b52`). Brick
  `#cf5e30`/`#dca55f` on light mortar `#f6d9b1` at true brick size. The reference has no cobbles — ground
  is flat slabs or dirt with pebble dabs — so cobbles follow the general rules: staggered setts, sand
  joints, soft top-left light, no dark rim (a regular ellipse grid reads as polka dots).
- **Facades, windows.** Cream/salmon/red plaster (`#f3e6d2`, `#e58e6e`, `#df585d`), aqua clapboard
  L* 81, timber `#804937`. Window trim white/cream with a thin dark line, no heavy ink. Glass is mid-tone
  blue-violet (`#7b7ea0`/`#6670b0`) with light reflections and two diagonal glints — never near-black in
  shade. Shutters louvred violet-blue with slat lines; pink curtains in some windows.
- **Roofs.** Terracotta `#dc8872`/`#c87563`/`#ec9c87`, L* 64, joints 3.3 px at ΔL* 10, **no outline per
  tile**; the course shadow carries the pattern. Slate from above `#bdbfc6`/`#dbe0e9`, L* 74. Thatch
  `#d49934`/`#f0bd59` with `#80593d` streaks.
- **Grass.** Hue/level already matched before the fix: `#71b038`/`#7dbf3f`, L* 66, C* 64. What matters is broad
  variation (low-frequency variance 5.7–10, autocorrelation 16–40 px) plus sparse flowers/dabs and short
  tuft strokes — not fine uniform noise. Shadow turns teal (`#305c54`).
- **Sand and dirt.** Flat, very low noise: `#b0937f` western sand, `#c58b43` town road, `#e3b46b` golden
  road; ground shadows turn blue-violet (`#4b3c5a`) or warm mauve; sparse cream pebble dabs only.
- **Rocks.** Two flat planes — warm lit face, cool shade face (`#caae98`/`#60737c` sea cliffs,
  `#feb682`/`#a67f99` sunset mountain) — almost no lines (line fraction 0–0.04). No rock recipe was
  written; the bridge scene has none.
- **Metal and iron.** Painted like a matcap: blue-grey mids (`#8790a6`, `#586076`), a broad bright band
  (`#e8e7df`) on 25–30% of the area, darks stopping at L* 19 (`#282f41`). The highlight band is what makes
  it read as metal. No reference suspension chains exist; the chain recipe follows these rules.

## Water, sky, clouds

**Water** is a flat saturated vertical gradient, lighter and more cyan toward the horizon, darker and
deeper near the camera (top-to-bottom drop 10–35 L*; teal sea `#1194b6` far to `#035077` near, azure
`#81acf1` to `#27a4ff`). Marks are sparse, horizontal on screen (aspect 2–7, angle within ±9°), and thin
out toward the camera: crest area ~1.5–5% far, 0–1.6% mid, 0–0.9% near. Each crest is +8..+13 L* with a
dark trough (−8..−9 L*) right under it; a few long thin glints (1–3 × 30–100 px). No mirrored geometry —
sunset lake water is sky colour plus warm light blobs, and stays saturated (blue `#4482b3`, violet-navy
`#262246`), never dull navy. Implementation: depression-angle gradient in the shader plus two data
textures (`waterNear` sparse 8 m tile, `waterFar` dense 40 m tile; R crest, G trough, B glint,
`NoColorSpace`, anisotropy 16). Marks are short randomly-turned arcs so foreshortening alone makes
horizontal dashes from any heading; long strokes along u become vertical streaks when looking along the
river. CPU prototype measured crest area 1.6/1.0/0.8% (far/mid/near), aspect 3–4, ΔL* +12.3 — inside
reference ranges; widen arcs ~20% if they look small.

**Sky** is saturated: day stops C* 40–89 (`#0b6ced`, `#208cfb`, `#5ba8f0`→`#82c4fc`, sometimes a thin
haze band at the horizon); golden turns its hue through coral, pink, and lilac (`#d27472`→`#ffca83`,
`#c18dde`→`#feb0c6`, magenta `#312384`→`#ec5080`), C* 40–67. Two failure modes to avoid: a
`pow(sin(elevation))` mix never reaches the saturated top colour in a level 36°-vfov frame, and mixing
blue directly to orange passes through grey. Use colour stops by elevation (shipped: 5 stops in `LOOK`;
original recipe: 4 stops, day `#d8ecf7`/`#8ccbf8`/`#4aa3f2`/`#2a7fe6`, golden
`#ffd08a`/`#ffad7e`/`#e9849a`/`#8c78c4`). Fog colour sits near the horizon stop.

**Clouds** are chains of round lobes, biggest in the middle, cauliflower crown, flat bottom, 100–640 px
wide at 1080. Three tones: lit crown near-white (`#f1f6fc`, warm `#faedd7` in haze), mid (`#e5edf9`,
`#dadae9`), lavender-blue underside (`#b6c1f2`, `#d1d4e1`, L* 79–86) concentrated in the bottom third.
Edge ramp 8–20 px; 9 of 11 clouds have no outline (small far crisp ones sometimes get a −13 L* ink rim).
A multiply tint on a white sprite cannot make the cool belly — paint day and golden palettes separately
(`CLOUD_DAY` `#fbf8f1`/`#e1e5f3`/`#c3cbe9`, `CLOUD_GOLD` `#ffd2a8`/`#f2a08f`/`#a98fc4`).

## Texel density

Screen density at vfov 36° on 1080×1920 is px/m = 2954 / D (D in metres) for a camera-facing surface;
along a grazing surface multiply by sin(grazing angle). The reference magnifies textures 2–6 px per texel
and never more (estimated from painted-edge ramps). **Target: M ≤ 6 px/texel at the closest lens, M ≤ 3
at working distances**; required texels/m = px/m / M. Recipe sizes that meet this: deck `planksHD`
2048 px / 2 m = 1024/m (anisotropy 16), beam 1024×512 over 3×1 m, stone 1024² / 2 m = 512/m, cobble and
grass and roof 1024² / 4 m = 256/m (shipped stone/cobble use 2048 canvases at repeat 0.5, same density),
facade 72 px/m shipped (96 in the original recipe) capped at 2048 px a side, chain 512/m, water two
bands (8 m near, 40 m far) so marks keep constant on-screen size, clouds 1024×512 sprites at ~1 texel/px.
Per-surface distances, old densities, and study-time memory estimates (~5.6 MB per 1024² RGBA+mips
texture, 22 MB for `planksHD`) are in `textures-measurements.md`; shipped 2048 stone/cobble canvases
change the totals.

## Painter recipe (original parameters; shipped code may differ per Status)

All painters are Canvas2D via `ctex(key, w, h, (g, r) => …)` with seeded `rng`, no external images,
seamless in x (scattered marks also wrap in y). Helpers: `U`, `wrapX`, `wrap2`, `rr`, `blotch`, `grain`,
`nail` (dark head plus painted glint). Full original code is in `textures-recipe.md`.

| Painter | Canvas / covers | Key values |
|---|---|---|
| `planksHD()` | 2048², 2×2 m, 8 boards of 0.25 m | 5 drift blotches/board, 10 low-contrast grain strokes, knot on 35% of boards, lit/shaded lips, 1 butt joint + nails, gap ~4% of pitch `#66300f` |
| `beamHD()` | 1024×512, 3×1 m | 7 timbers `#a8743f` family, grain α 0.12–0.16, top lip, bottom shade, seams `#4a2510`, joint + 2 bolts |
| `stoneHD(key, cols, mortar)` | 1024², 2 m, 0.25 m courses | blocks 200–360 px running bond, joint 7 px, bevels, 16 speckles, cracks on 15%, ±7% per-block tone |
| `cobbleHD()` | 1024², 4 m, 24 courses | setts 48–72 px, sand joints `#8c7e69`, diagonal light/shade gradient, no rim |
| `roofHD(col, slate)` | 1024², 4 m, 0.25 m courses | tiles 77 px (slate 52), ±10% tone, pan gradient, 2 px joint α 0.22, course shadow, no ink |
| `grassHD()` | 1024², 4 m | base `#73b23d`, 16 broad patches, 1400 V-tufts, 12 flowers |
| `facadeHD(key, wm, hm, o)` | 72–96 px/m, cap 2048 | plaster blotches, hairline cracks, 0.45 m plinth, timber 0.18 m, windows 0.85×1.25 m, glass `#8d9cdb`→`#5761a8`, 2 glints, curtains 35%, louvred shutters, brick 0.25×0.085 m |
| `waterNear()`/`waterFar()` | 1024² data, 8 m / 40 m | arcs 18–44 px, trough offset +1.5 lw; near 28 arcs + 5 glints, far 220 + 30 |
| `cloudHD(seed, pal)` | 1024×512 sprite | 6–9 lobes + crown; underside/mid/lit layers offset up-left, blurred 6/8/10, flat soft bottom |
| `chainHD()` | 256×1024, 4 faces × 2 m | face-on rings `#5f6880` with highlight arc, edge-on links with stripe, bg `#262c3e` |

Integration points that still matter when porting: deck-top UVs scale as `[0, z/2, 2.5, z/2]` with
anisotropy 16; the deck side gets its own `beamHD` material — do not swap the general wood material,
whose box UVs would break the 7-timber layout; water colours are set per light preset; cloud maps swap
per light with no multiply tint. Original line-by-line integration notes are in `textures-recipe.md`.

## Tuning rules and acceptance checks

Screen colours combine albedo, lights, and grade, so hold the on-screen targets and re-tune albedos if
lighting or grade exposure changes. At study time the deck's albedo-to-screen transfer was about
−8 L* and +7 C*; if the deck is short, raise the albedo before the sun. Shade floors: timber L* 27–35,
deck shade ~45, iron ≥ 19; only ink and gap cores may go darker.

After a render, re-measure rather than eyeball: deck sunlit median L* 72–80, C* 35–55, hue 70–78°; gaps
FWHM 3.5–5 px near, ΔL* 40–48, ≤5% of pitch; water gradient ≥10 L* top-to-bottom with crest area far
1.5–5%, mid ≤1.6%, near ≤0.9%, mark aspect 3–6; day sky top-of-frame C* ≥ 45; golden sky C* ≥ 40 on every
stop with no grey midband; clouds 3 tones, underside L* 79–86 at lavender hue 250–280°, edge ramp
8–20 px; iron/chains darkest 10% at L* ≥ 18 with a bright band; mortar and tile joints FWHM ≤ 4 px.

Impact order if porting to a fresh scene: sky gradient (20–35% of most wide frames), river water
(20–40% of river shots), deck planks, stone/cobbles, then iron and timber out of black; after that
facades, roofs, clouds, grass.

Caveats: our study stills were 540p JPEG previews, so pre-fix edge numbers include ~2 px upscale blur and
a true 1080 render is slightly sharper; colour numbers are unaffected. Cobble and chain recipes follow
the reference's general rules, not a measured counterpart. CPU previews had no mipmaps or lighting —
re-measure on real renders.

## Detail Files

- `references/reports/textures-measurements.md` — full method, study file inventory, every per-surface
  reference-vs-pre-fix measurement table (exact hex, frame IDs, water/sky/cloud data), and texel-density
  workings. Open when you need a number this file only ranges, or to re-run the measurement approach.
- `references/reports/textures-recipe.md` — original painter parameters in full, world/build integration
  steps, shader code, shot rules, prototype measurements, and the complete type-checked
  `paint_recipe.ts`. Open when porting the painters somewhere the templates do not reach; for the
  shipped scenes, read `templates/bridge/paint.ts` instead.
