// TEKNIKA 3D - TEKS MINIMAL. Tidak ada judul/header, tidak ada kartu, tidak ada kotak gelap.
// Hanya tiga jenis teks, semuanya putih bersih dengan bayangan lembut:
//   Tag      - nama bagian, 1-2 kata, menempel ke titik 3D lewat garis tipis (maks 2 di layar)
//   Num      - satu angka besar yang menghitung naik (maks 2-3 per film)
//   Captions - teks ucapan pendek (maks 3 kata), kata yang sedang diucapkan berwarna aksen
import "@fontsource/sora/600.css";
import "@fontsource/sora/800.css";
import React, { useEffect, useState } from "react";
import { AbsoluteFill, continueRender, delayRender } from "remotion";
import P from "../project.json";
import { project } from "./camera";
import { Chunk } from "./clock";
import { LOOK } from "./look";
import { clamp, ramp, V3, win } from "./math";
import { usePose } from "./stage";
import { useT } from "./time";

export const FONT = "Sora, 'Segoe UI', sans-serif";
const SHADOW = "0 2px 3px rgba(0,0,0,0.35), 0 6px 22px rgba(0,0,0,0.45)";

/** tunggu font siap sebelum frame difoto */
export const useFonts = () => {
  const [h] = useState(() => delayRender("font Sora"));
  useEffect(() => {
    Promise.all(["600 40px Sora", "800 40px Sora"].map((f) => document.fonts.load(f))).then(() => continueRender(h)).catch(() => continueRender(h));
  }, [h]);
};

const portrait = () => (P as { height: number; width: number }).height > (P as { width: number }).width;

/** label menempel ke titik dunia `at`. side: "auto" | "kiri" | "kanan". rise = tinggi siku garis (px) */
export const Tag: React.FC<{ at: V3; text: string; show: [number, number]; side?: "auto" | "kiri" | "kanan"; rise?: number; color?: string }> = ({ at, text, show, side = "auto", rise = 120, color = LOOK.aksen }) => {
  const { pose, w, h } = usePose(); const t = useT();
  const v = win(t, show[0], show[1], 0.3, 0.35);
  if (v <= 0) return null;
  if (text.trim().split(/\s+/).length > 3) console.warn(`Tag "${text}" terlalu panjang: maks 2 kata.`);
  const p = project(pose, w, h, at); if (!p.vis) return null;
  const s = side === "kiri" ? -1 : side === "kanan" ? 1 : p.x > w * 0.56 ? -1 : 1;
  const k = ramp(t, show[0], show[0] + 0.5, "out"), kt = ramp(t, show[0] + 0.25, show[0] + 0.65, "out");
  const ex = clamp(p.x + s * rise * 0.55, 90, w - 90), ey = clamp(p.y - rise, h * 0.12, h * 0.74), hx = ex + s * 54;
  const len = Math.hypot(ex - p.x, ey - p.y) + 54;
  const fs = portrait() ? 46 : 42;
  return <AbsoluteFill style={{ opacity: v, pointerEvents: "none" }}>
    <svg width={w} height={h} style={{ position: "absolute", overflow: "visible" }}>
      <circle cx={p.x} cy={p.y} r={22 * k} fill="none" stroke={color} strokeWidth={2} opacity={0.5 * (1 - k * 0.6)} />
      <circle cx={p.x} cy={p.y} r={11} fill={color} stroke="#fff" strokeWidth={3} transform={`translate(${p.x} ${p.y}) scale(${k}) translate(${-p.x} ${-p.y})`} />
      <polyline points={`${p.x},${p.y} ${ex},${ey} ${hx},${ey}`} fill="none" stroke="#fff" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round"
        strokeDasharray={len} strokeDashoffset={len * (1 - k)} style={{ filter: "drop-shadow(0 2px 4px rgba(0,0,0,0.4))" }} />
    </svg>
    <div style={{
      position: "absolute", top: ey - fs * 0.62, left: s > 0 ? hx + 14 : undefined, right: s < 0 ? w - hx + 14 : undefined,
      fontFamily: FONT, fontWeight: 800, fontSize: fs, letterSpacing: "0.01em", color: "#fff", whiteSpace: "nowrap",
      textShadow: SHADOW, opacity: kt, transform: `translateX(${s * (1 - kt) * -18}px)`,
    }}>{text}</div>
  </AbsoluteFill>;
};

/** angka besar yang menghitung naik. Letakkan di titik 3D (`at`) atau posisi layar (`pos`, 0..1) */
export const Num: React.FC<{ value: number; unit?: string; show: [number, number]; at?: V3; pos?: [number, number]; from?: number; decimals?: number; prefix?: string; note?: string }> = ({ value, unit = "", show, at, pos = [0.5, 0.3], from = 0, decimals = 0, prefix = "", note }) => {
  const { pose, w, h } = usePose(); const t = useT();
  const v = win(t, show[0], show[1], 0.25, 0.35); if (v <= 0) return null;
  const c = ramp(t, show[0], show[0] + 0.9, "outQuart");
  const n = from + (value - from) * c;
  let x = pos[0] * w, y = pos[1] * h;
  if (at) { const p = project(pose, w, h, at); if (!p.vis) return null; x = clamp(p.x, 200, w - 200); y = clamp(p.y - 150, h * 0.14, h * 0.7); }
  const fs = portrait() ? 150 : 120, pop = 1 + 0.08 * (1 - ramp(t, show[0], show[0] + 0.3, "out"));
  const txt = n.toLocaleString("id-ID", { minimumFractionDigits: decimals, maximumFractionDigits: decimals });
  return <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%,-50%) scale(${pop})`, opacity: v, textAlign: "center", fontFamily: FONT, color: "#fff", textShadow: SHADOW, whiteSpace: "nowrap" }}>
    <div style={{ fontWeight: 800, fontSize: fs, lineHeight: 1, fontVariantNumeric: "tabular-nums", letterSpacing: "-0.02em" }}>
      {prefix}{txt}<span style={{ fontSize: fs * 0.36, color: LOOK.aksen, marginLeft: 10, fontWeight: 800 }}>{unit}</span>
    </div>
    {note ? <div style={{ fontWeight: 600, fontSize: fs * 0.17, opacity: 0.85, marginTop: 10, letterSpacing: "0.06em", textTransform: "uppercase" }}>{note}</div> : null}
  </div>;
};

/** teks ucapan pendek. keywords: kata yang selalu berwarna aksen. hide: rentang detik tanpa caption */
export const Captions: React.FC<{ chunks: Chunk[]; keywords?: string[]; hide?: [number, number][] }> = ({ chunks, keywords = [], hide = [] }) => {
  const t = useT(); const { w, h } = usePose();
  if ((P as { captions?: boolean }).captions === false) return null;
  if (hide.some(([a, b]) => t >= a && t < b)) return null;
  const i = chunks.findIndex((c, k) => t >= c.s - 0.05 && t < (chunks[k + 1]?.s ?? c.e + 0.5) - 0.05);
  if (i < 0) return null;
  const c = chunks[i], next = chunks[i + 1];
  const end = Math.min(next ? next.s : c.e + 0.6, c.e + 0.7);
  if (t > end) return null;
  const pop = ramp(t, c.s - 0.05, c.s + 0.13, "out"), out = 1 - ramp(t, end - 0.12, end, "smooth");
  const kw = new Set(keywords.map((k) => k.toLowerCase()));
  const fs = portrait() ? 62 : 52;
  return <div style={{ position: "absolute", left: w * 0.08, right: w * 0.08, top: h * (portrait() ? 0.765 : 0.84), textAlign: "center", fontFamily: FONT, fontWeight: 800, fontSize: fs, lineHeight: 1.15, opacity: out, transform: `translateY(${(1 - pop) * 14}px) scale(${0.96 + 0.04 * pop})` }}>
    {c.words.map((wd, k) => {
      const clean = wd.w.replace(/[.,!?;:…"“”]/g, "");
      const now = t >= wd.s - 0.04, active = now && t < wd.e + 0.05;
      const hot = active || kw.has(clean.toLowerCase());
      return <span key={k} style={{ color: hot ? LOOK.aksen : "#fff", opacity: now ? 1 : 0.45, textShadow: SHADOW, marginRight: "0.28em", display: "inline-block", transform: active ? "scale(1.06)" : undefined }}>{clean}</span>;
    })}
  </div>;
};
