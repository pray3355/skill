# Textures: original recipe and integration notes (detail for textures.md)

Painter parameters, world/build integration steps, shot rules, acceptance checks, prototype results,
and caveats behind `textures.md`. The full original prototype code is in
`textures-paint-recipe.ts` next to this file (see Detail Files).

Read present-tense instructions and "ours/now/today" statements as study-time state: the recipe is
implemented in `templates/{bridge,palace,rail}/paint.ts` and wired in the bridge template, and
`textures.md` lists where shipped code differs from the values here. For the shipped scenes the
templates are the current code; this file is the design record for porting elsewhere.

## Implementation recipe (three.js 0.175, Lambert materials, CanvasTexture via `ctex`)

All painters use `ctex(key, w, h, (g, r) => ...)` and `rng` exactly as `paint.ts` does, and need no
images. The prototype passed `tsc --strict`. To install them in a fresh project (already done in the
templates), paste the helpers (`U`, `wrapX`, `wrap2`, `rr`, `blotch`, `grain`, `nail`) and the
painters from `textures-paint-recipe.ts` into the project's `paint.ts`, changing the `./shim` import
to the local `ctex` / `rng`. All painters tile seamlessly in x, and scattered marks also wrap in y.
Comments in the prototype file carry the reference measurement each value was tuned to.

### Parameters at a glance

| Painter | Canvas | Covers | Colours / strokes (key values) |
|---|---|---|---|
| `planksHD()` | 2048² | 2 m x 2 m, 8 boards of 256 px (0.25 m) | **Boards:** fills #efbd82 #e8b47a #f4c58b #e3ae74 #ecb97e (L* 75-82, std 2.6, hue 71-75°). With the study-time pipeline use the lighter set under Shot rules; 5 drift blotches per board (r 120-260, x3 stretch, α 0.08-0.12); 10 grain strokes (500-1500 px long, amplitude 2-7, lw 1.5-3.5, rgba(140,82,36,.13) or light rgba(255,238,205,.14)); knot on 35 % of boards. **Edges:** sunlit lip 3 px rgba(255,238,200,.35); shaded lip 18 px gradient to rgba(80,35,10,.24). **Joints and nails:** 1 butt joint per board (6 px #66300f) with 4 nails (r 5, #3a2212 plus a glint); joist nails every 1 m. **Gaps:** 8 px #66300f plus a 1 px rim rgba(102,48,15,.5) (about 4 % of the pitch, as measured) |
| `beamHD()` | 1024x512 | 3 m x 1 m | 7 timbers (0.143 m), fills #a8743f #9e6b39 #b07a44; 6 grain strokes, α 0.12-0.16; top lip rgba(255,235,195,.30); bottom shade rgba(60,28,8,.26); seams #4a2510; one joint per timber with 2 bolts #2f2a2a |
| `stoneHD(key, cols, mortar)` | 1024² | 2 m tile: 0.25 m courses | towers ["#ddd0bf","#d3c5b3","#e5d9c9","#cabba8"], mortar #a39584; joint 7 px (5.5 %); blocks 200-360 px, running bond; top bevel 6 px α 0.22, left 4 px α 0.10, bottom 5 px rgba(70,55,45,.14); 16 speckles (r 1-2.2); cracks on 15 % of blocks; per-block ±7 % tone |
| `cobbleHD()` | 1024² | 4 m: 24 courses of 0.167 m | joints #8c7e69; setts 48-72 px, radius 7-12, #c4baa8 #b9ae9b #cfc5b3 #b3a793 #c9bfae #bdb4a6; light top-left and dark bottom-right gradient (α 0.20 / 0.16); no rim |
| `roofHD(col, slate)` | 1024² | 4 m: 0.25 m courses | tiles 77 px (slate 52); ±10 % tone per tile; pan gradient; joint 2 px α 0.22; lip light 3 px; course shadow 5 px rgba(55,22,18,.32); **no INKL outline** |
| `grassHD()` | 1024² | 4 m | base #73b23d; 16 patches r 120-320 (#8cc650 / #5c9a30 at α 0.35); 1400 V-tufts (7-16 px, lw 2); 12 flowers r 3.5 (#f7f3e8 #f4d24a #f3a9bb) |
| `facadeHD(key, wm, hm, o)` | 96 px/m (cap 2048; shipped 72) | same options as `facade()` | plaster blotches r 0.4-1.5 m (α 0.05-0.07), hairline cracks, plinth 0.45 m; timber #6e4a30, 0.18 m, with posts; windows 0.85x1.25 m: trim #f7f2e8 0.08 m with a 1.5 px rgba(60,45,40,.6) line; glass #8d9cdb to #5761a8; 2 glints at 45° (0.07 / 0.035 m, white α 0.5); curtains on 35 % (#f5c4c8 #f3e3c6 #d7e6cf); louvred shutters (slats every 0.06 m); brick at true size 0.25x0.085 m on #e9d3b4 |
| `waterNear()` / `waterFar()` | 1024² data texture (R crest, G trough, B glint) | 8 m and 40 m | arcs 18-44 px, sag 0.3-0.45 w, lw 3-5, random rotation; trough at +1.5 lw; near has 28 arcs and 5 glints, far 220 arcs and 30 glints; glints 40-140 x 1.2-2.4 px. Set `colorSpace = THREE.NoColorSpace` |
| `cloudHD(seed, pal)` | 1024x512 | one sprite | 6-9 lobes biggest in the middle, plus a crown; 3 layers: underside (blur 6), mid shifted (-.04, -.12)r x0.9 (blur 8), lit shifted (-.10, -.26)r x0.72 (blur 10); flat bottom fade 24 px; `CLOUD_DAY` #fbf8f1 / #e1e5f3 / #c3cbe9, `CLOUD_GOLD` #ffd2a8 / #f2a08f / #a98fc4 |
| `chainHD()` | 256x1024 | 4 faces x 2 m | background #262c3e; face-on rings lw 15 #5f6880 with #20263a edges; highlight arc lw 5 #d4d6de (upper left); glint #fbfaf4; edge-on links #56607a with stripe #c9ccd6 |
| `SKY` | | | day #d8ecf7 (0°), #8ccbf8 (3°), #4aa3f2 (12°), #2a7fe6 (30°+); golden #ffd08a (0°), #ffad7e (4°), #e9849a (14°), #8c78c4 (32°+) |

### `world.ts` changes

1. **Deck top.** Change the uv to `ZS.flatMap((z) => [0, z / 2, 2.5, z / 2])` and the material to
   `lam("planksHD", () => ({ map: planksHD() }))`. Afterwards set `map.anisotropy = 16` (WebGL clamps it).
2. **Deck side.** Give `this.deckSide` its own `lam("deckSide", () => ({ map: beamHD() }))`. Do not swap
   `M.wood`: posts, ribs, rails and the sign use box UVs, and the 7-timber layout would be wrong there.
   Lift `M.wood` itself by editing `beam()`:
   - base `#6b4428` becomes `#a8743f`;
   - strokes `rgba(40,22,12,.45) lw 2` become `rgba(85,48,20,.16) lw 2-3`.
   This keeps any wood above L* 25 in shade.
3. **Materials.**
   - `M.grass` uses `grassHD()`, `M.cobble` uses `cobbleHD()`.
   - `M.wall` uses `stoneHD("wallHD", ["#c9bcaa","#bfb19f","#d1c5b4","#b8aa97"], "#958776")`.
   - `M.cope` uses `stoneHD("copeHD", ["#e6dccd","#ddd3c3","#ece4d6","#d6cbba"], "#aea293")`.
   - `M.tower` uses `stoneHD("towerHD")`, which defaults to the tower colours.
   - **`M.iron` colour `#2c2f36` becomes `#4b5468`.**
   - `chainM` map is `rep(chainHD(), 1, 1)`.
4. **Water.** Replace the material (and the per-frame `this.waterMap.offset.set(...)`) with this shader:

```ts
const wNear = waterNear(), wFar = waterFar();
for (const t of [wNear, wFar]) { t.colorSpace = THREE.NoColorSpace; t.anisotropy = 16; t.needsUpdate = true; }
this.WU = {
  wNear: { value: new THREE.Color() }, wMid: { value: new THREE.Color() }, wFar: { value: new THREE.Color() },
  wCrest: { value: new THREE.Color() }, wTrough: { value: new THREE.Color() }, wGlint: { value: new THREE.Color() },
  wNearTex: { value: wNear }, wFarTex: { value: wFar }, wTime: { value: 0 },
};
const waterM = new THREE.MeshLambertMaterial({ transparent: true, opacity: 0.9 });
waterM.onBeforeCompile = (sh) => {
  Object.assign(sh.uniforms, this.WU);
  sh.vertexShader = sh.vertexShader
    .replace("#include <common>", "#include <common>\nvarying vec3 vWP;")
    .replace("#include <project_vertex>", "#include <project_vertex>\nvWP = (modelMatrix * vec4(transformed, 1.0)).xyz;");
  sh.fragmentShader = sh.fragmentShader
    .replace("#include <common>", `#include <common>
varying vec3 vWP;
uniform vec3 wNear, wMid, wFar, wCrest, wTrough, wGlint;
uniform sampler2D wNearTex, wFarTex;
uniform float wTime;`)
    .replace("#include <map_fragment>", `
  vec3 V = vWP - cameraPosition;
  float d = length(V);
  float dep = asin(clamp(-V.y / d, 0.0, 1.0));        // depression angle of the view ray
  float f = 1.0 - smoothstep(0.0, 0.42, dep);         // 1 at the horizon .. 0 at 24 deg down (spreads over the frame)
  vec3 c = mix(mix(wNear, wMid, smoothstep(0.0, 0.55, f)), wFar, smoothstep(0.55, 1.0, f));
  vec2 p = vWP.xz + vec2(0.35 * wTime, 0.0);          // slow river, 0.35 m/s along +x
  vec4 mk = mix(texture2D(wNearTex, p / 8.0), texture2D(wFarTex, p / 40.0 + 0.37), smoothstep(25.0, 90.0, d));
  c = mix(c, wTrough, mk.g * 0.6);
  c = mix(c, wCrest, mk.r * 0.7);
  c = mix(c, wGlint, mk.b * (0.3 + 0.5 * f));
  diffuseColor.rgb = c;`);
};
const wm = new THREE.Mesh(quadUp(-900, 900, -30, 30, 1, 1, -D0), waterM);
// per frame: this.WU.wTime.value = t; and set the six colours from the light preset (table below)
```

Water colours per light. The day and golden values were checked in the prototype preview below:

| Preset | wNear | wMid | wFar | wCrest | wTrough | wGlint |
|---|---|---|---|---|---|---|
| day | #0c5a8c | #1679ad | #2a9cc8 | #5fcfe6 | #0a4774 | #e8fbff |
| golden | #23306a | #3e5594 | #b98a9e | #d9a088 | #1a2350 | #ffe2b0 |

5. **Sky.** Use 4 stops by elevation in place of `mix(hor, top, pow(h, .55))`:

```ts
this.skyMat = new THREE.ShaderMaterial({
  uniforms: { c0: { value: new THREE.Color() }, c1: { value: new THREE.Color() }, c2: { value: new THREE.Color() },
              c3: { value: new THREE.Color() }, e: { value: new THREE.Vector3() } },
  vertexShader: "varying vec3 vP; void main(){ vP = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",
  fragmentShader: `uniform vec3 c0, c1, c2, c3; uniform vec3 e; varying vec3 vP;
    void main(){ float el = asin(clamp(vP.y, -1.0, 1.0));
      vec3 c = mix(c0, c1, smoothstep(0.0, e.x, el));
      c = mix(c, c2, smoothstep(e.x, e.y, el));
      c = mix(c, c3, smoothstep(e.y, e.z, el));
      gl_FragColor = vec4(c, 1.0); }`,
  side: THREE.BackSide, depthWrite: false, fog: false,
});
// per frame (replaces top/hor): const S = SKY[s.light]; const u = this.skyMat.uniforms;
// S.c.forEach((h, i) => u["c" + i].value.set(h)); u.e.value.set(...S.e.map((deg) => (deg * Math.PI) / 180));
```

   Keep `L.fog` for the fog. Its colour should sit near `c0` of the active preset: day #d8ecf7, golden #ffd08a.

6. **Clouds.** Build two sets: `cloudHD(i % 4, CLOUD_DAY)` and `cloudHD(i % 4, CLOUD_GOLD)`.
   Swap the map per light, and drop the `#ffd6b8` multiply tint. The sprite aspect stays 2:1 (w, w/2).

### `build.ts` changes

- Change `facade(...)` calls to `facadeHD(...)`, keeping the same options.
- Change `roof(col)` to `roofHD(col, col === "#5b6470")`.
  - Lift the roof palette in `STYLES` towards the reference: #b5503c to #d27a62, #8a4a3a to #b8644f, #a35a3a to #c9775a,
    #6b5a7a to #8e7aa0, slate #5b6470 to #8f97a8.
  - The reference terracotta measures #dc8872 / #c87563, and slate #bdbfc6 / #9292a4.
- Change the church tower `stone("tstone", ...)` to `stoneHD("tstoneHD", ["#e2d8c2","#d6cbb2","#ece3cf","#cfc4aa"], "#a99d8b")`.

### Shot-level rules (for whoever tunes lights)

- **Sunlit deck:** L* 72-80 on screen.
  - At study time the albedo-to-screen transfer, measured on the deck, is about **-8 L\* and +7 C\***: fills #c68a52 / #b97c46 /
    #d39a5f / #bf8550 (L* 62 mean) land at #b77a37 / #a46826 / #c28844 / #ac6d29 (L* about 54) in b_100 and b_380.
  - So unless the lighting or grade reports lift exposure, use the lighter fills
    `["#fdd3a0", "#f7ca96", "#ffdaa8", "#f2c48e", "#fad09b"]` (L* 82-89, C* 30-35). These should land at L* 74-81,
    C* about 40.
  - The default fills in the prototype (L* 75-82) assume a neutral pipeline.
  - If the deck is still short, raise the albedo before the sun.
- **Shade:** timber at L* 27-35, deck shade at L* about 45, iron no lower than L* 19. Only ink and gap cores may go darker.
- **Painted lines:** 3-5 px at 1080, and at most half the ink outline's contrast.

### Acceptance checks after the first render

Re-run the study scripts `measure_patches.py` / `water.py` / `sky.py` (not in this skill tree) on the new stills.

| Check | Target |
|---|---|
| Deck sunlit board median | L* 72-80, C* 35-55, hue 70-78° |
| Deck gaps | FWHM 3.5-5 px near, ΔL* 40-48, ≤ 5 % of the pitch |
| Water | gradient spread over the whole water area (≥ 10 L* drop top to bottom); crest area far 1.5-5 %, mid ≤ 1.6 %, near ≤ 0.9 %; marks aspect 3-6 |
| Sky, day | top-of-frame C* ≥ 45 |
| Sky, golden | C* ≥ 40 on every stop, no grey midband |
| Clouds | 3 tones: underside L* 79-86, lavender hue 250-280°; edge ramp 8-20 px |
| Iron and chains | darkest 10 % at L* ≥ 18; bright band present |
| Mortar and tile joints | FWHM ≤ 4 px |

### Prototype check (CPU preview, `proto/views_inline.html`, 540x960, 4x4 supersampled)

**River**, camera 6 m above the water, pitch 8°, vfov 36°:

| Heading / light | Gradient, top to bottom | Crest area far / mid / near | Marks per 100² | Width (p90) | Height | Aspect | Crest ΔL* |
|---|---|---|---|---|---|---|---|
| along the flow, day | #2e9dc8, #2591be, #1575a9, #0d5c8e, #0c5a8c | 1.6 / 1.0 / 0.8 % | 1.75 | 10 (28) px | 4 px | 4 | +12.3 |
| across, day | | 1.6 / 1.0 / 0.8 % | 1.64 | 10 (30) px | 4 px | 3 | +12.6 |
| golden | | | | | | | +16.4, before the crest was lowered to #d9a088 |

All of these are inside the reference ranges (`textures-measurements.md`, water section). Mark width is at the low
end, so widen the arcs by about 20 % if they look small.

**Deck** from the 0.36 m lens: boards L* 74-76, gaps 2-4 % of the pitch, gap depth 52 L*. The gap
core was then lightened to #66300f, which should bring the depth to about 45 (reference 40-48).
At 0.5-0.9 m the gap FWHM is about 24 px, 3.2 % of the pitch.

## Porting priority (pre-fix gaps, ranked by visual impact)

The gaps below are the pre-fix state, not current shipped scenes; the order is what to do first
when porting to a fresh scene.

1. **Sky gradient (sky shader + `SKY` stops).** The sky covers 20-35 % of most wide frames. Pre-fix
   chroma was half the reference (C* 22-29 vs 40-89), and the golden preset grey-mauve (C* 16-19).
   The 4 stops by elevation make the frame top read #3d95ee in day light, and golden pass through
   coral and lilac.
2. **River water (shader + `waterNear` / `waterFar`).** Water covers 20-40 % of the river shots:
   a depression-angle gradient (deep near, light cyan at the horizon); sparse horizontal crest and
   trough marks that thin out towards the camera (1.6 / 1.0 / 0.8 %, not 4-12 %); no vertical
   streaks. Golden water should be saturated violet-blue, not #213b4e.
3. **Deck planks (`planksHD` + deck uv).** Brighten the sunlit boards to L* 72-80 (pre-fix 50).
   Make the gaps half as wide and twice as dark, about 4 % of the pitch. Add the lit and shaded
   lips. Grain must never read as a gap. 1024 texels/m keeps the 0.5 m lens within 5.8 px per texel.
4. **Stone (`stoneHD` for towers, cope and quay, `cobbleHD`).** Use neutral, lighter blocks (C* about
   10, L* about 75 in sun). Make the mortar a third thinner and much lighter (ΔL* about 18, not a
   #503f26 trench). Replace polka-dot cobbles with staggered setts.
5. **Iron and timber out of black (`M.iron` #4b5468, `chainHD`, `beamHD`, lighter `beam()`).** Pre-fix
   chains, anchorages and deck side beams rendered at L* 3-7; the reference never goes below L* 19
   except in ink lines. Painted highlight bands are what make the reference iron read as metal.

Next, in order: 6. `facadeHD` at 96 px/m (shipped at 72 px/m): mid-tone glass, white trim, no heavy
ink. 7. `roofHD`: no ink on each tile, lighter palette. 8. `cloudHD`: three tones with a lavender
underside. 9. `grassHD`: broad patches and sparse flowers.

## Caveats

- The study stills were 540p JPEG previews. The edge and line numbers for the pre-fix scenes carry
  about 2 px of upscale blur, so the true 1080 render will be slightly sharper than reported. The
  colour numbers are not affected.
- Screen colours combine albedo, lights and the grade. The recipe gives albedos tuned to the
  study-time day light (a flat deck under it gets about x0.93-1.03 per channel, linear) and
  on-screen targets for checking. If the lighting or grade reports change exposure, keep the
  on-screen targets and re-tune the albedos.
- The reference has no cobbles and no suspension chains. Those recipes follow the reference's
  general rules (flat tones, thin light joints, painted highlight bands), not a measured counterpart.
- The CPU previews have no mipmaps or lighting. Re-measure on real renders (acceptance checks above).

## Detail Files

- `references/reports/textures-paint-recipe.ts` — the complete original prototype `paint_recipe.ts`
  (helpers, all HD painters, `waterMarks`, cloud palettes, `SKY`, `skyAt`), type-checked with
  `tsc --strict`, with the reference measurement behind each value in its comments. Open with
  `muse.read` when porting the painters somewhere the templates do not reach, or when a parameter
  above needs its exact code or rationale; for the shipped scenes, read
  `templates/bridge/paint.ts` instead.
- `references/reports/textures-measurements.md` — full method and every per-surface
  reference-vs-pre-fix measurement table behind the ranges quoted here. Open with `muse.read`
  when a target above needs its exact measured values or frame IDs.
