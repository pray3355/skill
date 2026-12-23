---
name: cartoon-short-kit
description: "Make vertical 9:16 cartoon story shorts with 2D bean-head characters in an inked, painted three.js 3D world, timed to Indonesian voiceover, with music, SFX, contact-sheet QA, and a finished MP4. Use for Cerita Singkat-style moral stories and short animated story examples."
---

# Cartoon Short Kit

Audio in, finished vertical cartoon short out. The bundled engine renders 2D bean-head character cards in an inked, painted 3D world with three.js in headless Chromium. It does not require Remotion.

## Workflow

1. Confirm or choose the story, duration, characters, setting, and voiceover. For Cerita Singkat, default to an original Indonesian moral story, 9:16, 1080×1920, 30 fps, simple captions, and a cinematic camera that keeps faces, hands, important props, and the main action unobstructed.
2. Create a project outside this skill folder with `bash tools/setup.sh <project_dir>`. Setup copies the engine and example, fetches three.js r160 and the upstream Pen/head/face library, and links Playwright. Inspect setup changes before running it on a new machine; do not run it blindly when the project already has the required files.
3. Rewrite the copied `web/story.js` for the new story and `audio.py` for the music/SFX cue table. Keep character identity, clothing, props, and left/right placement consistent across shots.
4. Generate or obtain the voiceover before final timing. Use `tools/timing.py voice.mp3 script.txt --out work` to create word and phrase timings. Check the timing against the script and audio; do not trust automatic alignment blindly.
5. Render stills/contact sheets before the full render. Inspect every shot for obstructed characters, cropped faces, unreadable text, incorrect facing or walking direction, feet not touching the ground, hands not holding props, characters passing through objects, and reactions occurring at the wrong time. Fix major defects before rendering all frames.
6. Render frames with `tools/render.mjs`. The bundled renderer uses Playwright Chromium with SwiftShader, so it can run in the VM on CPU when the local PC is unavailable. Report CPU/software rendering honestly. Adapt to GPU rendering only after verifying the actual renderer string and frame quality.
7. Finish with `tools/finish.sh "Title Of Short"` or an equivalent verified FFmpeg path. Check duration, resolution, fps, codecs, loudness, black frames, frozen frames, caption synchronization, and the final contact sheet.
8. Analyze the finished video and report remaining shortcomings honestly: story clarity, camera/obstruction, physical logic, visual quality, voiceover, music/SFX, captions, and technical file details.

## Example

`example/soldier/` contains the worked example “The Soldier Who Never Left”, including `story.js`, `audio.py`, and `stills.jpg`. Use it as a reference for shot structure and visual quality, not as a story or character design to copy unchanged.

## Attribution and limits

The kit README states that it is built on `github.com/mromidev/claude-animated-shorts` (MIT) for the toon base, look values, and readability rules. No separate license file for this kit was included in the uploaded ZIP, so preserve attribution and do not redistribute the kit as original work.
