---
name: short-educational-videos
description: "Make short educational videos in a chosen style and format, including Pixar-style 3D talking characters or objects and timelapse, with consistent characters, voiceover, and subtitles."
---

# Short Educational Videos

## Confirm the brief

- Ask for the topic, duration, aspect ratio, visual style, language and audience when any of them is missing.

- Reuse the style, duration and ratio from the last video in the same series unless the user asks for a change.

- Keep the brief short and repeat it back in one line before you generate anything.

- Check any health claim against a reliable source before you put it in the script.

## Generate and check the video

- Generate the video with `media.generate_video` using the confirmed brief. One generated clip is about 10 seconds; a longer video is assembled from multiple scene clips with ffmpeg, not generated directly at 60 seconds. Generate at most 6 clips per user message.

- For Pixar-style educational scenes, give each talking character/object one clear emotion, setting, and short Indonesian dialogue line per clip. Keep character design and setting consistent across scenes, request no burned-in text, then add readable Indonesian subtitles during assembly.
- Lock the character first with one strong reference image (large in frame, distinctive surface/features) and reuse it for every scene; check each clip for drift before assembly. Do not rely on generated dialogue voices across clips, because they can be unclear and change between scenes: generate silent acting, then add one consistent TTS voiceover and timed subtitles in editing.

- For timelapse, keep the camera position stable and describe the visible stages in order, such as seed, sprout, leaves, bud, and full bloom, so the change reads clearly within the clip.

- Check frames from every clip before assembly and check the finished video for duration, ratio, subtitles, and audio before delivery.

- Never deliver a partial video or describe a video you did not receive.

- Do not repeat a failed generation with the same request in the same turn.

## Deliver a script and storyboard when generation fails

- Tell the user plainly that video generation is unavailable and give the reason you received.

- Deliver a timed script in the same turn that matches the confirmed style and language.

- Deliver a scene by scene storyboard in the same turn with the visual, on screen text and narration for each scene in the requested ratio.

- Record the unfinished video as a pending follow up with its topic, duration, ratio and style so a later session can retry it.

- Offer one retry later instead of asking the user to choose between the script and the storyboard first.

## Narrate at a natural pace

- Write the narration in natural spoken Indonesian when the video is in Indonesian, using the words people actually say instead of formal written sentences.

- Narrate at a normal pace and let the video run longer than the target duration when the script needs more time.

- Never speed up the voiceover to fit a target duration.

- Use a neutral voice unless the user asks for a regional accent or a specific voice.

- Check the finished voiceover for pace and naturalness before you deliver the video, and re-record it at a normal pace when it sounds rushed or unnatural.

## Available connectors

- Use `muse.connector_search` to find other connectors and `muse.skill_search` to find related skills.

- If nothing here fits, look on the web for a maintained API or MCP server and set it up with [Custom Connectors and MCPs](/opt/muse/skills/custom-connector-setup/SKILL.md), or build a custom connector.

## Alternatives for better results

- Offer the script as a document the user can keep and reuse when the video is made later.

- Keep the same opening line, visual style and closing line across a series so episodes feel connected.

- Offer a shorter cut or a single topic focus when the requested duration cannot hold the whole idea.
