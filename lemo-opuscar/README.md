# Lemo-Opuscar

**99 film styles for your coding agent. Pick one, bring your story, and the agent makes the film, entirely in code.**

Gallery: https://lemomo-ai.github.io/lemo-opuscar/ (中文画廊 https://lemomo-ai.github.io/lemo-opuscar/zh/, 简体中文说明 `README.zh-CN.md`) · Official repo: https://github.com/lemomo-ai/lemo-opuscar · by Lemomo ([@lemomo_ai](https://x.com/lemomo_ai))

**Built for Claude.** The styles were tuned with Claude Opus 5.5 and this release was audited and improved with Claude Fable 5.2; Claude Fable, Opus and Sonnet all work — set effort to **high** (in Claude Code, `/effort high`). Other models may not reproduce the styles well, so use them with care and say so when adapting a style with another engine.

**This copy is bundled in the skill folder.** The full library (guides, `core/`, `styles/`) lives here and `SKILL.md` is the entry point: it sets `$LIB` to this folder, lists what setup is installed, and notes local limits (for example Playwright's Chromium, voice/music tiers). The upstream plugin/clone install, update and uninstall steps are in `readme-catalogue-and-upstream.md`; they are not how this copy is run. Agent workflow rules are in `AGENTS.md` — read that before making a film.

## How it works

1. **Pick a style.** Browse the gallery by what the picture looks like, or search for what you are making: explainers, launches, news, music videos. The local index is `styles/README.md`.
2. **Watch its demo.** Every style has a short film made in code, and a page with stills, what it suits and the `STYLE.md` your agent follows.
3. **Ask your agent in one sentence**, naming the style in English or Chinese, or by its folder (`styles/<slug>/`). Add a length, a narrator, your own photos or music if you like:

```text
Make a film in the Neon Tubes style about the coffee farm my family runs.
Make a 45-second film in the watercolor style about the coffee farm my family runs. Warm female narrator.
Make a 40-second LiDAR Survey film about the old quarry in the hills behind our town, from public laser-scan data.
```

Started with no request (upstream: type `/lemo-opuscar:lemo-opuscar` and nothing else), the skill asks which language to use, then what you'd like: a film in a library style, make a style your own, or a film in a style you've saved. It asks once, up front: anything it can't decide about your topic; whether you have your own **voice, music or other material**; whether you want a **storyboard** first (yes stops once to show key shots in the real style; otherwise straight to the finished film).

Then the agent reads three guides and works like a small studio:

| File | What it gives the agent |
|---|---|
| `DIRECTOR.md` | how to direct: story, sound, rhythm, camera, performance, self-checks |
| `TECHNIQUE.md` | how to build: frame-by-frame rendering, voice, music, mixing |
| `styles/<style>/STYLE.md` | what the style looks and sounds like; the story is yours |

Every film is directed, drawn, scored and mixed by the agent writing code: canvas and WebGL pages rendered frame by frame, original scores from free sample libraries, text-to-speech narration. No video generation and no stock footage as the default — the exceptions are Edit & Documentary styles cut from real material, and the three ✦ styles below whose characters come from an image generator you bring.

## Before you start

- A film takes an agent about **30–60 minutes** and a fair amount of tokens.
- You need **Node 20+, ffmpeg 7+ and Python 3.11+** (or [uv](https://docs.astral.sh/uv/)); the agent installs the rest. Ubuntu 24.04 ships ffmpeg 6.1, which is too old: use a static build (https://johnvansickle.com/ffmpeg/).
- **Three styles need an image generator you bring** — Manga Panels, Text Flash Cuts, Comic History Cartoon (marked ✦ in `styles/README.md`): the [Codex CLI](https://github.com/openai/codex) signed in to an account that can generate images, or another image tool you have. Without one those three can't start; every other style works without it.
- **Default output 1920×1080 at 24 fps** (some styles set their own rate, such as 30 fps); other sizes on request. Vertical 9:16 is not the default — composition has to be re-directed for it.

## Make a style your own

Change a library style into one that's only yours (brand colours, logo, characters, channel tone), or make one from a blank page; it's the same process used to add a style to the library. Say "I want to change the **Ukiyo-e** style into my own version" or "Start from a blank page: a chalk-on-blackboard style, warm and slow." Five steps: plan one question at a time, review the before/after/cost summary, see one style frame first (side by side with the original when changing a library style), a 15–30 second demo film, then keep it only when you're happy. A kept style lives in `~/lemo-my-styles/<name>/`, is named like any other style, is listed first, and survives library updates and uninstalls. Full process: `MY-STYLES.md` and `readme-catalogue-and-upstream.md`.

## The styles

99 styles in 15 categories, sorted by what the picture looks like. Full names, folders and gallery links: `readme-catalogue-and-upstream.md` and `styles/README.md`.

1. **Edit & Documentary** (8) — cut from real footage, documents and data: captions, newsreels, montage, broadcast graphics.
2. **Painting & Illustration** (5) — painted stroke by stroke: crayon, watercolour, oil, pen and wash, coloured pencil.
3. **Sketch & Board** (7) — drawn while it is explained: whiteboard, chalk, marker, sketch notes, stick figures.
4. **Traditional Crafts** (7) — ink wash, shadow puppets, woodblocks, paper-cuts, stained glass, gold leaf.
5. **Print & Printmaking** (8) — risograph, halftone, woodcut, engraving, screen print, collage.
6. **Graphic & Type** (8) — Swiss grids, title sequences, pictograms, silhouettes.
7. **Line Diagrams** (8) — blueprints, cutaways, manuals, exploded views.
8. **Cartoons** (6) — 1930s rubber hose, 80s cel anime, sitcom toons, manga panels.
9. **Games** (4) — pixel RPGs, 2.5D pixel art, microgames, game shows.
10. **Film & Tape** (5) — silent film, VHS found footage, CRT terminals, scratched film, double exposure.
11. **Screens & Interfaces** (6) — keynotes, live apps, HUDs, spreadsheets, app cards on a tabletop.
12. **Light & Lines** (5) — neon tubes, circuit traces, fireflies, flow lines, oscilloscope beam.
13. **3D & Miniature** (8) — bricks, pop-up books, tilt-shift towns, glass, dioramas.
14. **Instruments & Evidence** (8) — satellite, LiDAR, microscope, X-ray, thermal camera; every number sourced.
15. **Data & Maps** (6) — charts, maps, physical data, models, simulations.

Also in the library: **OPUSCAR 98**, a 6:31 film walking through all 98 Best Picture winners 1927–2025, each redrawn in a fitting style, plus thank-you films at star milestones. Links in `readme-catalogue-and-upstream.md`.

## About

Lemomo ([@lemomo-ai](https://github.com/lemomo-ai)). Not an awesome list: every film here was made by the author with Claude Opus 5.5, apart from two contributed styles — Memphis Diorama by @EianLu and Crayon World 3D by @2nd1st.

## Licence

Made by **LemoLab × Claude Opus 5.5**. `LICENSE` says which licence applies to which file; full texts in `LICENSES/`, file-by-file rules in `REUSE.toml`, detail in `readme-catalogue-and-upstream.md`. In short:

- **Code**: MIT — `core/`, `tools/`, `styleboard/`, scripts in `plugin/`, each demo's code and its data/configuration/`CREDITS`. Clawd and the Claude app interface Mascot Screencast draws are not covered.
- **Docs and style prompts** (every Markdown file, image-generation prompts): CC BY-NC 4.0 — share and adapt non-commercially with credit **Lemo-Opuscar by Lemomo (LemoLab)**, links to the repository and licence, and say if you changed them. On top of that, you and the people working with you on a film (staff, contractors, client) may read, follow, copy and adapt them to make your own films, **commercial and client films included**, and include them or adapted versions in that film's delivered project files; a style you change and keep as your own counts. That extra permission does not cover sharing them beyond those people and project files, or selling them; any other commercial use needs a commercial licence (lemomo.studio@gmail.com). **Do not share or sell the style documents.**
- **Demo films, posters, stills, subtitles and pictures made from them**: CC BY 4.0, commercial use allowed, same credit. Third-party footage, photographs, satellite imagery, music and maps keep their own licences (each film's `CREDITS`); Clawd and third-party product interfaces, names and logos are not covered.
- **Contributed styles**: same terms; also credit *Memphis Diorama by EianLu* and *Crayon World 3D by 2nd1st*, in Lemo-Opuscar by Lemomo (LemoLab).
- **Films you make with the library**: yours, commercial films included, **no credit or watermark needed** ("Made with Lemo-Opuscar" welcome). Third-party material you use keeps its own terms, and you are responsible for the materials in your films.
- **Third-party assets** keep their licences: fonts in `core/fonts/` (OFL), Poly Haven models/textures in `core/assets/polyhaven/` (CC0), downloaded sample libraries (`core/audio/INSTRUMENTS.md`), demo material (its `CREDITS`).
- **Six narration tracks are not CC BY 4.0** and must not be extracted or reused: Chalkboard, Circuit Board, Tabletop App Flythrough, Isometric People Scene, Scratchboard Long Take (Microsoft Edge TTS) and Broadcast News Package (Doubao TTS). In your own films use Kokoro (the default) or a voice you have the right to use.
- **Version 2.0.0** updated the library with Claude Fable 5.2 and put the updated docs under CC BY-NC 4.0 as above; code stays MIT and films you make stay yours. Versions before 2.0.0 and forks from them keep the licence they were published under.

## Detail Files

- `readme-catalogue-and-upstream.md` — full catalogue of all 99 styles (name, folder, gallery link per category), the five-step custom-style process, upstream install/update/uninstall commands, release news (2026-10-22 to 2026-11-26), OPUSCAR 98 and thank-you films, other LemoLab projects, and licence detail including commercial-licence scope and exclusions. Open with `muse.read` when choosing a style by name, customising a style, checking upstream setup, or when a licence question goes past the summary above.
- `SKILL.md` — how this bundled copy is actually run here (`$LIB`, setup state, local limits). Open first for any film work.
- `AGENTS.md` — workflow rules for making a film (style list, brief, treatment-first, where files go).
- `DIRECTOR.md` / `TECHNIQUE.md` / `MY-STYLES.md` — directing, building, and custom-style guides the agent follows during production.
- `styles/README.md` — local style index; `styles/<slug>/STYLE.md` — one style's fixed rules.
- `peta-gaya.md` — local assessment (2026-12-14) of which styles fit this user's vertical 1080×1920 Remotion + three.js stack: 63 bisa, 29 adaptasi, 7 sulit. Open when recommending a style for the user.
- `ringkasan.md` — local analysis (2026-12-14) of contents, licence, setup-script safety and fit with the user's workflow.
- `LICENSE` / `LICENSES/` / `REUSE.toml` — authoritative licence text, file by file.
