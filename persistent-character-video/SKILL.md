---
name: persistent-character-video
description: "Keep one character visually consistent across a serial video series using a shared character module, bible, and reference sheet."
---

# Persistent Character for Serial Video

Use this skill when the user wants one character to appear across many videos, or gives a photo and asks for a character like the one in it. The goal is a character that looks the same in every episode and matches the reference photo in full, not only in the head or the colors.

## Extract the character from the reference

- Read the reference photo and list every distinguishing feature before you draw anything.

- Record the face shape, the hair shape and direction, the eyebrows, the eyes, the skin tone, and any signature expression.

- Record each clothing item with its color, the shoes, and every accessory with the exact side it sits on, such as which wrist holds a watch or which hand gives a thumbs up.

- Record the body proportions, the stance, and the signature pose, and note which features make the character look filled and large rather than thin.

- Save the original reference photo unchanged in the character folder so later checks can compare against it directly.

## Build the shared module and bible

- Draw the character from the reference as a new body, and do not edit an older character skeleton and swap its head or colors.

- Draw the torso, the legs, the stance, the hair silhouette, the clothing details, and the props from the feature list, and check the left and right sides against the photo instead of mirroring them by guess.

- Put the drawing code in one shared module that every later render imports, and never redraw the character inside an episode script.

- Write a character bible beside the module with the color values, the proportions, the expressions, the poses, and the feature list from the reference.

- Render a reference sheet with several poses from the shared module, and keep the sheet next to the module and the bible.

- When the user replaces the character, archive the old module under a clear name, write the new module from the new photo, and do not mix parts of the old skeleton into the new character.

## Verify the character before any render

- Compare the reference sheet against the original photo feature by feature, and fix the module instead of explaining the difference away.

- Inspect a close up of the head and confirm the hairline does not cover the eyebrows or cut the eyes, because a small hairline error hides the most recognizable facial feature.

- Inspect a full body frame and confirm the torso is filled and tapered, the stance matches the photo, the clothing has its details, and the character is large in the frame rather than a thin stick figure.

- Confirm every prop and accessory sits on the same side as in the photo, and confirm the signature pose matches the photo.

- Regenerate the reference sheet after every fix and repeat the comparison until the sheet matches the photo, then show the sheet to the user.

- Wait for the user to approve the reference sheet before you render an episode, because a rejected sheet is cheap to fix and a rendered episode is not.

## Render serial episodes from the module

- Import the shared module in every new episode render, and use the bible for colors, proportions, expressions, and poses.

- Keep the character identical across scenes, and vary only the pose, the expression, the background, and the action the story needs.

- Check a frame from each scene against the reference sheet before you deliver, and fix the module or the scene code when a feature drifts.

- Report what you verified in plain terms, such as which features you compared and what you fixed, and name any feature you could not match.

## Transform the character into another style

- When the user asks for the same character in another style, such as Pixar-style 3D, pass the original reference photo to `media.generate_video` and list the identity features that must survive the transformation: face shape, hair, eyebrows, clothing colors, shoes, accessory sides, and signature pose.

- Treat one generated clip as about 10 seconds. For a longer video, generate separate scene clips and stitch them during assembly.

- Inspect frames from the generated clip against the reference before delivery, especially clothing, accessory side, and signature pose. Name any drift plainly instead of claiming an exact match.

## Available connectors

- Use `muse.connector_search` to find other connectors and `muse.skill_search` to find related skills.

- If nothing here fits, look on the web for a maintained API or MCP server and set it up with [Custom Connectors and MCPs](/opt/muse/skills/custom-connector-setup/SKILL.md), or build a custom connector.

## Alternatives for better results

- Use the motion graphic skill for voiceover timing, scene timing, and the render pipeline, and use this skill only for the character module, the bible, and the verification gate.

- Ask the user for a clearer reference photo or a second angle when the first photo hides a feature such as the back of the hair or the far side accessories, and state what stays uncertain until then.

- Keep one approved reference sheet as the visual source of truth for the serial, and update it only when the user changes the character on purpose.
