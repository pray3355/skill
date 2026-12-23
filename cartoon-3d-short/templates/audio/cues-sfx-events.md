# The Bridge That Fell for a Song — full SFX event list and loudness cross-check

Detail file for `cues.md` in this folder. That cue sheet's complete event list —
358 events, 0.000-67.413 s, every instance with its exact time, frame,
description, naive/applied level, mix loudness, and pan — is split verbatim
across the five part files in Detail Files below, by story section. Open the
part covering the time you need when checking or reproducing an individual
event; `cues.md` holds
the summary (counts and level ranges per cue) and the level convention the
columns use.

Note: `mix.py` regenerates `cues.md` on each run and does not write this file
or the parts, so after a re-render this table can be stale — regenerate the
parts from the new `cues.md` SFX section, keeping the same split or re-splitting
by section.

Landmarks: hook march from 0.000 s, bridge starts bouncing 16.000 s, chains
groaning from 28.900 s, bolt snap 34.620 s, splash 36.950 s, golden hour
from 43.300 s, swing 47.628 s, golden march reprise 54.000 s, sign hammered
59.700-61.690 s, tourists from
62.021 s to the last footstep at 67.413 s.

## ffmpeg ebur128 cross-check (full block)

```
Summary:
  Integrated loudness:
    I:         -15.0 LUFS
    Threshold: -25.0 LUFS
  Loudness range:
    LRA:         2.6 LU
    Threshold: -35.0 LUFS
    LRA low:   -16.2 LUFS
    LRA high:  -13.6 LUFS
  True peak:
    Peak:       -1.2 dBFS
```

## Detail Files

- `~/workspace/custom-skills/cartoon-3d-short/templates/audio/cues-sfx-events-01-march.md` — events 1-108,
  0.000-28.500 s: hook, town, march, first bounce, whistling column. Open with
  `muse.read` for any event before the chains start groaning.
- `~/workspace/custom-skills/cartoon-3d-short/templates/audio/cues-sfx-events-02-snap-and-fall.md` — events 109-158,
  28.900-42.700 s: chain groan, bolt strain/ticks/snap, timber tear, splash,
  groans in the shallows. Open for the collapse and its aftermath.
- `~/workspace/custom-skills/cartoon-3d-short/templates/audio/cues-sfx-events-03-golden-to-town.md` — events 159-208,
  43.300-62.000 s: golden-hour sway, swing, golden march reprise, sign
  hammering, rebuilt-bridge town bed and murmur. Open for the calm second half
  up to the tourists.
- `~/workspace/custom-skills/cartoon-3d-short/templates/audio/cues-sfx-events-04-tourists-a.md` — events 209-283,
  62.021-64.654 s: out-of-step tourist footsteps, first half, plus the
  crossfade to the rebuilt bridge and the camera move along the tourists.
  Open for an exact event time, level, or pan in that range.
- `~/workspace/custom-skills/cartoon-3d-short/templates/audio/cues-sfx-events-05-tourists-b.md` — events 284-358,
  64.756-67.413 s: out-of-step tourist footsteps, second half, to the end.
  Open for an exact footstep time, level, or pan in that range.
