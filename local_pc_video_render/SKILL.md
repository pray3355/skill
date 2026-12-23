# 3D Video Render on the Chosen Host

## Choose the host for this task

- Treat the execution host as a choice for the current task, not a standing rule carried over from an earlier project. The user ordered a factory reset on 2026-12-19, cancelling all projects and deleting VM tools and all rules while keeping only skills, so do not cite a pre-reset always use the local PC rule, project folder rule or temperature limit as if it still stands unless the user states it again.

- Run on the host the user names for the task. When no host is named, state the host you propose and why before a long job starts, weighing the local GPU speed against the PC being on and reachable and the VM being available without a GPU. Verify which host the job is actually running on, because a silent switch stretches every estimate and changes what the test proves.

- If the chosen host is off, unreachable or too slow for the estimate, say so before switching to the other host or a paid route, and let the user choose to wait, turn the PC on, or accept the slower route. Keep assets on the chosen host between revisions instead of transferring them again each round, and confirm the project folder for this task rather than assuming a folder from before the reset.

- When the user sets a CPU temperature limit for the task, keep the CPU at or below it and pause at a safe frame boundary before a render crosses it. Measure CPU and GPU load and temperature before claiming either processor is lightly loaded or cooler, since frame capture and scene code can keep the CPU busy while the GPU draws. For Blender denoising on this PC (i5-12400, stock cooler, RTX 3050), the GPU (OptiX) denoiser peaked at about 74 to 75 °C, whereas the CPU denoiser (OpenImageDenoise) pushed the CPU to 95 °C even with fresh thermal paste.

## Keep the work off the user's screen

- Work headless by default. Do not open app windows, terminals or log viewers on the user's screen, and send logs to a file instead of a visible console. A GUI opened briefly for an export or a test gets closed again, and you verify from the process or window list that it is really closed before you report the job stopped or finished, since a leftover log window has already outlived a claim that it was closed.

- Show the process on the PC only when the user asks for it on that task, and say plainly what they will actually see. A script built scene appears as a finished preview or a played animation, not as manual sculpting moving step by step, so do not claim the viewport is live or identical to the working scene unless you have verified it is updating.

- Close the shown window and verify it is gone as soon as the user asks not to see it, and keep later work in the background. If the user wants to use the same app themselves, keep your job in its own file and process and do not take over their window.

## Work one heavy job at a time

- Run heavy work on a single GPU, or on the VM, one job at a time in sequence. Do not split attention across parallel renders, model installs and clip generations, because the queue stretches every estimate and the quality check on each job gets rushed.

- Keep a queue you can report to the user when more work arrives. Finish the current job including its quality check and delivery before starting the next heavy one, unless the user explicitly asks for parallel work on that project.

## Prove a long job is progressing

- Before a long install, engine or character test, render or encode starts, name an observable progress marker and a checkpoint time. Use frames done out of the total for a render, a growing download or install folder, a log line or timestamp, an output file size and modification time, or measured process activity for other work. Record the starting value so the next check can show change.

- Treat an active delegated task as proof only that the task has not returned. Never say a download, install, build or render is running solely because the task is active or because no error has been reported. Say which marker changed since the last check and when it was observed.

- Answer a status question with the current stage, the marker now compared with before, the elapsed time, and a percent or remaining time only when the total and measured rate are known. Name what is still unverified, what you checked for it, and the exact next check instead of repeating that it is unverified. Answer which host, tool, method and skills are actually in use from the assignment or job record, and say plainly when that was not recorded rather than guessing.

- Warn the user without waiting to be asked when the marker has not changed by its checkpoint or when the measured pace implies the quoted upper estimate or a user deadline will be missed. Inspect the process, log and output file first, then offer a new checkpoint, a different method or cancellation. Do not promise completion by a deadline when no marker or measured rate supports it, and do not repeat the original estimate as if it were current progress.

- Prove an unproven engine or tool with the smallest end to end test that produces a checkable file before committing to a long build in it. Give that test its own timebox and marker, so a failure is found in minutes rather than after an open ended wait.

## Check every narration beat before the full render

- Write a beat list before rendering, one row per narration sentence, naming what must be visible while that sentence plays. Check each beat against a still at final quality, including transformation beats where one thing becomes another, since a missing transformation is invisible in a generic scene check.

- Check world logic in motion, not only in stills. Vehicles stay on their road surface with wheels touching it for the whole path including ramps and joins, boats stay on water, trees and houses sit on ground with foundations, cables stay attached, and nothing floats, sinks or clips through ground or walls between the sampled stills.

- Inventory every visible animal and the ground cover in each beat still, including background animals that carry no narration beat, and inspect each animal in a close still before the full render. Check the anatomy the species needs at that size, such as legs and feet that meet the ground, tail, wings or ears, and check the movement matches it, with legs stepping, wings flapping or a body swimming instead of the animal gliding or floating. Check the ground the camera sees is not empty where the scene calls for cover, with grass tufts, plants or small trees varied across the foreground and edges rather than a bare surface. A background chicken without legs has already reached the user because the beat and interaction checks never listed it.

- Check composition and relative scale in each beat still, not only whether the right things are present. Compare every animal and prop against the people, doors, fences and plants near it, keep background figures fully inside the frame or clearly out of it instead of cut at an edge, and measure how much of the frame an empty foreground surface takes before it crowds out the action. Vary the shot across beats with establishing, medium, close, reaction, tracking or push in framings that fit the action instead of repeating one camera setup, and give the animal or object the beat turns on a close enough view that its defining detail reads without enlarging it past a believable size. Check that no animal, character or prop passes through another object while moving, especially through fences, gates, bushes and held props. A video has already passed stills checks and been scheduled with an oversized lead animal, background figures cut at the frame edge, an empty foreground taking nearly half the frame and simple umbrella shaped trees, and needed a full revision once those shortcomings were listed.

- List every character and object interaction in the beat list, then check the frames before, during and after contact. A door or gate is open far enough before a character crosses its plane, the hand that knocks, grabs or gestures holds nothing else, held props stay in the other hand, feet meet the ground or step without sliding, and clothing and body parts clear doors, furniture and other characters for the whole movement.

- Sample frames densely around moving objects, character interactions and scene transitions, at least every half second there, and look at the sheet yourself. A sparse contact sheet misses a car dipping into the ground or a character crossing a closed door between samples.

- Fix what the check finds and repeat the check on the changed range, then show the stills for approval before the full render unless the user directed a direct build for this project. Do not claim a clean quality check that the dense sheet did not support, and do not present or schedule the video as passing while a fixable scale, frame edge, foreground, collision or key detail shortcoming from these checks remains unlisted.

## Verify what is installed before concluding

- Check more than one place before you say a program is not installed. On Windows look at the installed apps list, both Program Files folders and per user install folders. On any host check the PATH and any running process or listening port the program normally uses.

- Report installed, running and ready as three separate states. A desktop app can be installed while it is not running and while its models or assets are still missing.

- Name the places you actually checked when the answer is negative. Say what remains unchecked instead of presenting a partial search as a complete one.

- Recheck the chosen host directly before you repeat an earlier conclusion about its software, free disk or render speed. State can change between sessions.

## Estimate from measured frames

- Measure representative frames on the chosen host at the final resolution and quality settings before you quote a total. Include the heaviest scene, not only the opening frames.

- Multiply the measured seconds per frame by the full frame count, then add scene setup, file transfer, assembly, caption or audio muxing and quality checks as separate time.

- Account for parallel render processes inside the one running job competing for the same GPU, CPU and disk. Measure with the same number of processes you plan to run, and keep other heavy jobs queued until this one finishes.

- Quote a range with the frame count and measured rate behind it, and bias the upper end generously. A single point estimate invites a broken promise when one scene renders slower than the sample.

## Scope a revision before rendering it

- Map each requested change to the first frame it affects. A change to a persistent object, colour or set usually affects every later frame, while an isolated scene change affects only that scene.

- Add overlap frames at both joins of a re-rendered range so the new segment blends with the kept frames. Count those frames in the estimate, since widening the range is a common reason a small revision runs long.

- Present the small revision and the global change as separate options with their frame counts and time ranges when both are possible. Let the user choose the scope before you start.

- Keep the project files and rendered frames until the user has the final file and is satisfied with it. Kept frames are what make a partial re-render cheap.

## Assemble and deliver

- Verify the finished file before delivery. Check duration, resolution, frame count, black or frozen frames, caption timing against the voice track and audio levels.

- Look at a dense frame sheet taken from the finished file itself, not from the pre-render stills. Look for flicker between neighbouring frames, captions merging or lagging, objects appearing or vanishing at cuts, any beat from the beat list that is no longer visible in the final encode, every inventoried animal still complete, believably scaled and moving as its anatomy requires, no figure cut awkwardly at a frame edge, no empty foreground dominating the shot, no animal or prop passing through another object, the key animal or object detail readable in its close view, the camera framing varied across beats, and every listed character interaction in sequence rather than as isolated stills.

- If encoding video and audio in one process stalls on the PC, treat it as a workaround to test rather than a universal rule. Encode the video with captions first, then mux the audio with stream copy.

- Report the actual time taken against the range you quoted. Record the measured rate so the next estimate starts from evidence.

- When delivering a delegated or scheduled render, do not report from the worker summary alone if it omits fields the task asked for. Read the production log or notes the work references first, then report the host, actual render time, skills actually used, quality checks and fixes, and remaining shortcomings, with any publication or scheduling state kept separate as verified or unverified. Name a field as not recorded when the log does not hold it, instead of dropping it silently, since a compressed summary has already delivered a finished video without its quality findings or remaining shortcomings even though the log held them. Treat a summary claim that minor shortcomings were recorded as unproven until the log entry itself lists them, and when the log omits them, inspect the final stills yourself and list what you find in the first delivery instead of waiting for the user to ask, since a scheduled video was reported as passing quality checks with no shortcomings named and only listed five of them after the user asked, which then required a full revision and a schedule swap.

## Available connectors

- [Tailscale](/opt/hatch/connectors/tailscale/CONNECTOR.md) for reaching the user's own PC on their private network when the render runs there.

- Use `muse.connector_search` to find other connectors and `muse.skill_search` to find related skills.

- If nothing here fits, look on the web for a maintained API or MCP server and set it up with [Custom Connectors and MCPs](/opt/muse/skills/custom-connector-setup/SKILL.md), or build a custom connector.

## Alternatives for better results

- Render a short test clip at final quality and get the user's approval on the look before committing to the full frame count.

- Offer a lower resolution or a reduced frame range when the measured estimate is longer than the user wants to wait, and state what quality or scope each option gives up.

- Use a rented GPU route only when the user approves the spend, since a render on the chosen host and a paid render differ in cost even when the scene is identical.
