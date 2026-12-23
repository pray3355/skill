# 🎬 Stickman Video Director

Automated stickman animations for faceless channels: one message to an AI agent → approve script and preview → finished video with script, voiceover, captions, and sound, in one of 20 styles. Built for Claude Code and Codex; any agent that can read/write files and run commands can use it, with results varying by model and tool setup — strong coding ability gets closest to the samples. No After Effects and no video SaaS subscription for the skill itself.

Upstream: [github.com/doorlessai/stickman-video-director](https://github.com/doorlessai/stickman-video-director) · [X guide](https://x.com/AveryRunsAI/status/2124444676937621723) · MIT license (see License below).
Other-language editions of the upstream README are in `docs/i18n/` (简中， 日本語， 한국어， FR, PT-BR, TR, ID, ES). In this installed copy, `SKILL.md` and `references/` carry the executable per-style instructions; this README is the overview and style index.

## Two creation modes

Start from an idea, an article, a web link, or a complete script. Both modes support short and longer videos, `16:9` landscape or `9:16` portrait, and configurable captions, voiceover, background music, and sound effects matched to the chosen style.

### A · Model Engine

Prompts and storyboards go into a video generation model, which renders fluid clips directly: natural motion, cinematic lighting, vivid dynamics. Best for creators with access to video generation resources (Google Flow, an affordable API, or a self-hosted local model) who want visually striking short-form content.

- Workflow: confirm script and style, get scene prompts, then generate clips manually or have the agent operate a browser to generate them, stitch scenes, and add captions and audio.
- Output: storyboard script + scene prompts + (full video file).
- Cost: consumes video-model generation credits/points; longer videos scale significantly in cost and re-roll overhead.
- Current A samples were created with [Google Flow](https://flow.google.com/); another platform can be substituted. Before asking an agent to produce automatically, make sure you are logged in and have available credits.
- Character consistency rests on text-to-video: for a complex hairstyle, outfit, or other hard-to-reproduce features, add a stick-figure character reference image and keep using it for later clips.

### B · Code Engine

Layered visual assets are generated first, then code animates, composes, and renders locally: stable character consistency with reusable assets, precise timeline pacing and layout control, and easy local fine-tuning. Best for users putting surplus Codex or Claude Code quota to work without paying for video-model credits.

- Workflow: confirm the script and a 20-second sample for the chosen style, then the agent handles asset preparation, code authoring, animation, captions, audio, and local rendering.
- Output: layered asset library (characters/scenes/props) + full video file.
- Cost: zero video-model credits; renders locally using the existing agent quota and basic image/TTS tools.
- Current B samples were made with Codex: its built-in image model `gpt-image-2` generated the assets, then code drove the layered animation. Another image model can be chosen; the Codex setup needs no separate image-generation API. Before automatic production, the agent must be able to read/write files, execute terminal commands, and have the required tools configured.
- Character assets are created before production and reused across scenes, so consistency is relatively stable.
- Voice names in sample captions (Bodi, Fola, Brian, Claire, The Pharaoh 3, Myrrdin) are the text-to-speech voices used for those samples; any voice can be chosen.

## Quick start

### 1. Install the skill

On first use the agent checks the required setup and helps install or configure anything missing:

```text
Help me install this skill:
https://github.com/doorlessai/stickman-video-director

After installation, read SKILL.md and tell me you’re ready.
```

If you prefer the terminal or installation times out, see the manual installation guide at `references/installation-troubleshooting.md` in this installed copy (upstream path: `skills/directing-stickman-videos/references/installation-troubleshooting.md`).

### 2. Choose a style and mode

**A · Model Engine** — adapt this prompt:

```text
Use Model Engine (A) to turn the following topic or text into a stickman video:
[Enter a topic, paste your text, or describe your idea]

Requirements: 16:9 landscape, style A3 “Prehistoric Cave.” Start with a 30-second video.

First, give me a story outline, an audio plan, and a storyboard.
After I approve them, provide self-contained video generation prompts for each scene.
```

After storyboard approval, generate the clips manually or ask the agent to generate them with its browser tools. Start with a low-resolution test; once approved, the agent handles the remaining clips and assembles the full video with captions and audio. A generated clip is source footage, not necessarily one finished shot: choose its length to suit the story and the model, then trim, split, and combine clips in the edit. Google Flow gets closest to the sample results.

**B · Code Engine** — adapt this prompt:

```text
Use Code Engine (B) to turn the following topic or article into an engaging stickman video:
[Paste an article, a news story, or a link, or describe your topic]

Requirements: 16:9 landscape, 8 minutes, style B1 “Minimal Line Art,” with voiceover, captions, and sound effects.

First, check that the local tools for image generation and rendering are set up. Then provide a complete script and a preview of the opening 20 seconds with audio.
After I approve both, automatically prepare all assets, write the code, and render the complete video locally.
```

After script and 20-second preview approval, the agent prepares assets, animation, captions, and audio to match the style, renders the full video locally, and provides a preview. For targeted edits, ask the agent to adjust just that section while keeping the approved parts.

### 3. Thumbnail, title, and description

```text
Create a thumbnail, video title, description, and pinned comment for the video we just made, using the approved visual style.
```

Details are under Thumbnail & Publishing Kit below.

## Style index

Full descriptions, example titles, preview GIFs, and sample-video links for every style are in `README-style-gallery.md` (see Detail Files). Subscriber counts are the upstream README's figures for the channels that inspired a style.

### A · Model Engine styles

- **A1 Classic Black & White** — crisp black ink on white (A1.1) or white on black (A1.2), a few bright accents, visual metaphors (anxiety as a cage, attention as a battery running low). Science, psychology, personal growth, business breakdowns.
- **A2 Modern Pop** — red-beanie, yellow-shirt character. A2.1 Minimal Tech: white space, glass-like interfaces, cyan light. A2.2 Colorful Story: richer settings, depth, mood-driven lighting. AI tools, tech, tutorials, personal growth, everyday stories, adventures.
- **A3 Prehistoric Cave** — inspired by YouTube's [@Zenn0009](https://www.youtube.com/@Zenn0009) (200K subscribers). Rough hand-drawn lines, earthy cave/campfire settings, big reactions and comic pauses; modern problems in a prehistoric world. Workplace satire, human nature, what-ifs, dark comedy, fables, English-learning stories for children.
- **A4 Cozy Storytelling** — colorful everyday settings (stations, bedrooms, corner cafés), gentle light, understated gestures, emotional close-ups. Relationships, everyday emotions, personal growth, habits, anxiety and exhaustion.
- **A5 Historical Cartoon** — white round heads, bold ink outlines, colorful period settings; costumes, buildings, and props establish the era (Edo samurai, ancient Egypt). World history, civilizations, daily life in the past, historical figures, humorous history shorts. Style/prompt contribution: [Lawal Ridwan / @leksautomate](https://github.com/leksautomate).
- **A6 Amber Noir** — inspired by [@IfverseTales](https://www.youtube.com/@IfverseTales) (60K subscribers gained in 3 weeks). Orange-hooded figure, amber highlights, deep plum shadows, layered city scenes, restrained camera, no talking presenter. What-if scenarios, modern fables, psychology, unexpected discoveries, twists.
- **A7 Rubber Hose Animation** — fine-line stickman (white circular face, two curved hair tufts, thin-line body) in richly drawn vintage scenery; muted sage, ivory, tiny faded-red accents; elastic gestures, expressive faces, continuous character acting, prop interaction. Absurd comedy, everyday fables, twist stories, music-led shorts.
- **A8 Studio Ghibli** — hand-painted look: deep blue skies and seas, towering clouds, sun-warmed stone, textured gouache backgrounds, rich color blocks, crisp shadows; flat cel-color stick figures with round heads, dot eyes, thin ink limbs. Travel stories, everyday adventures, working life, whimsical fables.
- **A9 Voxel Sandbox** — white cube head, two square eyes, slim black limbs in a block-built world (glowing mushroom grove to sunlit rooftops); each mechanism interaction has a visible payoff. Short adventures, building puzzles, rescues, game-like stories with a clear objective.
- **A10 Paper Stop Motion** — miniature theater of layered cut paper; ivory paper head, thin charcoal paper limbs, visible fibers, cut edges, and shadows between layers; hand-posed stop-motion rhythm, props change shape. Everyday fables, dialogue-free shorts, playful prop-driven twists.

### B · Code Engine styles

- **B1 Minimal Line Art** — near-white paper, lively hand-drawn marks, purposeful headline text, expressive faces and a few colorful props, subtle animation. YouTube explainers, education, psychology, personal growth, workplace stories, product introductions.
- **B2 Colorful Hand-Drawn** — inspired by [@PsychToonsHQ](https://www.youtube.com/@PsychToonsHQ) (200K subscribers). Warm paper textures, fine ink lines, soft colors, handwritten touches, ivory paper captions, illustrated metaphors, gentle motion. Everyday psychology, sleep, habits, attention, personal growth.
- **B3 Retro TV** — inspired by [@BradikininVideos](https://www.youtube.com/@BradikininVideos) (55K subscribers gained in 3 weeks). Rounded white-and-gray characters, faint bloom, analog texture and scanlines, luminous figures on dark screens, clean white text. Everyday science, psychology, animal behavior, curious facts, short mysteries.
- **B4 Survival Thriller** — inspired by [@BeanieSurvives](https://www.youtube.com/@BeanieSurvives) (100K subscribers gained in 3 weeks). Round white heads, white gloves, stark light and shadow, half-shadowed openings, unnerving close-ups, threats from the dark. Sound: Brian-voice narration, quiet continuous ambient bed, story-driven effects. Survival rules, urban legends, disaster escapes, suspense with a twist.
- **B5 Avatar Explainer** — a distinctive presenter in the corner with the mic (using a well-known character requires permission) while expressive stickmen act out the idea; warm paper textures, bold black-and-red type, exaggerated weight/recoil/transforming props. Sound: narration leads, lip sync, expressions, and captions follow the voice; effects land on the action, light music stays out of the way. Explainers, everyday psychology, observations, pop culture, witty commentary.
- **B6 Meme Story Animation** — inspired by [@RicksClips3000](https://www.youtube.com/@RicksClips3000) (about 180,000 subscribers). Expressive meme faces, loose hand-drawn lines of varying weight, matte paint, soft colors and lighting; better results in portrait. Lateral tracking, layered depth, handoffs, reaction close-ups, pauses for visual punchlines. Historical oddities, con stories, absurd comedy, short stories with a twist.
- **B7 Pixel Theater** — crisp pixel art, expressive white stick-figure cast, scene-specific palettes, no blurred edges or smooth-vector substitutes; closing reflection, pixel keystrokes, softly pulsing text, fitting music. Choice-driven stories, ironic life lessons, dark comedy, emotional fables with a game-like twist.
- **B8 Greek Mythology** — inspired by [@HeyHistorically](https://www.youtube.com/@HeyHistorically) (about 1.65M subscribers). Consistent 2D cartoon cast, painterly temples/courtyards/palaces, warm golden light; natural touches lead to visible changes and reactions, wide shots to small details. Greek myths, legends, power, fate, difficult choices.
- **B9 Whiteboard Animation** — inspired by [@abettermind](https://www.youtube.com/@abettermind) (about 40K subscribers). Stick figures, objects, arrows, and notes drawn stroke by stroke into a growing diagram, with readable selections, text edits, and dragging; clean white canvas, fine black lines, restrained color accents, gray handwritten single-line captions; native landscape or portrait. Knowledge explainers, psychology and habits, processes, comparisons, visual demonstrations. Sample music credit: [Tiptoes — Myuu (Nicolas Gasparini)](https://www.youtube.com/watch?v=lJKeIzPzrWE).
- **B10 Slice of Life** — rounded, solid-white faceless figures in layered 2D environments; cool night scenes with soft cyan glow or warm scenes with restrained warm light; no narration by default; looks better in portrait. Natural grips, releases, and reactions; short animated semantic captions; synchronized SFX, music, and ambience. Everyday habits, attention, procrastination, personal choices and consequences.
- **B11** — new Code Engine styles and procedural animations in preparation upstream.

## Thumbnail & Publishing Kit

An integrated finishing pack for both modes, matched to the video's approved character, art style, color palette, and core conflict. After the final video is confirmed, the agent asks whether to run it; it is optional and skipping it does not delay video delivery. It can also be requested directly:

```text
Generate the Thumbnail & Publishing Kit for this video:
- 1 landscape 16:9 thumbnail image matching the approved art style
- 5 YouTube title options
- A description, relevant tags, and verified timestamps if available
- 1 engagement question for the pinned comment
- A pre-publish checklist with any pending checks clearly marked
```

What it delivers:

- **Thumbnail image**: one landscape 16:9 cover, generated directly when a suitable image tool is available and any required cost is approved. Design follows YouTube packaging practice: bold visual contradictions, clean silhouettes, mobile-readable typography. Example concepts: “NO CAMERA?”, “THE FIRST JOB”, “SAMURAI VS TAXES”, “YOU vs YOU”, “BUSY ≠ BETTER”, “3AM. AGAIN.” (files: `assets/readme/thumbnails/*.jpg`).
- **5 high-CTR title variants** for search intent, curiosity gaps, and broad appeal, backed by 30 built-in frameworks in `references/youtube-title-formats.md`.
- **YouTube Studio description & SEO**: topic summary, relevant tags, and timestamps when supported by the final cut or a verified timeline.
- **Pinned comment hook**: one relevant question inviting genuine discussion.
- **Pre-publish checklist**: mobile safe zones, contrast, content accuracy, media-rights review status. Content-ID clearance and monetization eligibility are not guaranteed.

If no image tool is available, the agent explains the gap and still delivers the text pack. An early request based on an approved script produces drafts with final-cut checks pending. Download the cover and copy the text into YouTube Studio or TikTok manually; nothing is uploaded or published automatically.

## FAQ

**Is it really free?** The skill itself is free and open-source under MIT, for personal and commercial projects, with no subscription fee (unlike SaaS tools charging $30–$60/month). Connected services have their own costs: the AI agent's plan (Codex or Claude Code), third-party image/voice API usage (such as Google Gemini or ElevenLabs), and, in Model Engine (A), video-generation credits on platforms such as Google Flow.

**Which tools are recommended?** Google Flow for A and Codex for B (see the mode sections above); either way, start with a short sample with audio to check style, captions, and sound before the full video.

**Can I start without a script?** Yes: paste a rough idea, a shower thought, a news link, or a blog post. The director extracts the core conflict, writes a 3-second hook, and structures story and shots for the topic, target length, and style, with comedic timing and voiceover cues.

**How does it keep retention up?** A 3-second hook (immediate visual contradiction or curiosity gap), visual metaphors for abstract ideas (anxiety as a shrinking hamster wheel, burnout as a 1% battery bar), and pacing with structured pauses, reaction shots, and SFX cues.

**Can the videos be monetized?** Yes, they are yours to publish and monetize; each video gets its own script, pacing, and staging rather than reused footage. YouTube Partner Program or TikTok Creator Rewards approval is still decided by each platform on the channel as a whole: add your own ideas and voice, publish consistently, and follow each platform's AI-generated-content rules.

**Do I need programming skills or an expensive GPU?** No. In A, clips are generated on online platforms; in B, the agent writes the code and renders locally. Computer performance affects production speed, not feasibility.

## Security, assets, and license

- Runs locally with Python, Node.js, and `ffmpeg`, with zero telemetry per upstream. Optional API keys are read strictly from environment variables, and only for `generativelanguage.googleapis.com`, `api.apimart.ai`, or `deeptimetoken.com` when configured. Machine-readable summary: [web overview](https://doorlessai.github.io/stickman-video-director/) and `llms.txt` in this folder.
- The B sound library (`references/b-audio-library.md`) holds 774 sound effects and transitions, 31 music tracks, and 85 short musical stingers, licensed and ready to use.
- Released under the [MIT License](https://github.com/doorlessai/stickman-video-director/blob/main/LICENSE): free to use, modify, distribute, and use commercially; keep the original copyright and license notice when distributing the project or substantial portions of it. Third-party music, sound effects, and other assets remain subject to their own licenses and attribution requirements; see the corresponding asset notices. Provided “as is,” without warranty.

## Detail Files

- `README-style-gallery.md` — upstream style gallery: full per-style descriptions, example titles and captions, preview GIFs, and sample-video links for A1–A10 and B1–B10. Open with `muse.read` when choosing a style by its samples or when a sample/preview link is needed.
- `README-upstream-extras.md` — upstream API-partner/sponsor offers, star roadmap, planned styles, community links, sister project (Explainer Video), and comparison table. Prices and offers there are upstream claims, not verified current; open with `muse.read` only when the user asks about sponsors, roadmap, planned styles, or community.
