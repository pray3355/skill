// TEKNIKA 3D - SUARA: VO, musik orisinal (tools/score.py), SFX sintesis (tools/sfx.py -> public/sfx/*.wav).
import React from "react";
import { Audio, Sequence, staticFile, useVideoConfig } from "remotion";
import P from "../project.json";
import { cameraCues, Rig } from "./camera";

const PP = P as { voice: string | null; music: string | null; sfxGain?: number };

const LOOPS = new Set(["water", "wind", "traffic", "hum"]);

/** satu SFX di detik t. gain 0..1 (dikali sfxGain proyek). dur memotong.
 *  Suasana (water, wind, traffic, hum) otomatis diputar berulang selama `dur` dengan fade masuk/keluar 1 detik. */
export const Sfx: React.FC<{ name: SfxName; t: number; gain?: number; dur?: number }> = ({ name, t, gain = 1, dur }) => {
  const { fps } = useVideoConfig();
  const g = gain * (PP.sfxGain ?? 0.35), loop = LOOPS.has(name) && dur != null;
  const n = dur ? Math.max(1, Math.round(dur * fps)) : undefined;
  const vol = loop && n ? (f: number) => g * Math.min(1, f / fps, (n - f) / fps) : g;
  return <Sequence from={Math.max(0, Math.round(t * fps))} durationInFrames={n} layout="none">
    <Audio src={staticFile(`sfx/${name}.wav`)} volume={vol} loop={loop} />
  </Sequence>;
};

/** whoosh / whip / zoom otomatis di setiap perpindahan kamera yang terasa */
export const CameraSfx: React.FC<{ rig: Rig; gain?: number }> = ({ rig, gain = 1 }) => <>
  {cameraCues(rig).map((c, i) => <Sfx key={i} name={c.kind} t={c.t} gain={(c.kind === "whip" ? 0.6 : c.kind === "zoom" ? 0.55 : 0.42) * gain} />)}
</>;

/** VO + musik dari project.json */
export const Soundtrack: React.FC = () => <>
  {PP.voice ? <Audio src={staticFile(PP.voice)} /> : null}
  {PP.music ? <Audio src={staticFile(PP.music)} /> : null}
</>;

export type SfxName =
  | "whoosh" | "whoosh-low" | "whip" | "zoom"            // kamera
  | "slice" | "rumble" | "lift" | "slide" | "thud"        // membelah & memindah blok
  | "tick" | "pop" | "chime" | "count"                    // label, sorotan, angka
  | "boom" | "riser" | "crack" | "clank" | "splash"       // kejadian
  | "water" | "wind" | "traffic" | "hum";                 // suasana (loop, pakai dur)
