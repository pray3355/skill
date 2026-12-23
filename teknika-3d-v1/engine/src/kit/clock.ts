// TEKNIKA 3D - JAM NASKAH.
// Semua yang terjadi di film (kamera, belahan, label, suara) ditulis dari frasa naskah: T.belah = S.at("kita belah").
// - Ada VO: waktu kata dari src/words.json (hasil `npm run align -- --script naskah.txt`).
// - Belum ada VO: waktu "rencana" dari teks naskah (± 2,6 kata/detik, jeda di tanda baca) - untuk cek tampilan awal.
// Rekam ulang / ganti naskah -> seluruh film ikut bergeser sendiri.
import WJ from "../words.json";

export type Word = { w: string; s: number; e: number };
export type Chunk = { s: number; e: number; words: Word[] };
type WFile = { method?: string; duration?: number; words?: Word[] };

export const norm = (x: string) => x.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]+/g, "");

/** buang tag ekspresi [..], catatan ((..)), judul (#), baris arahan (UPPERCASE:) -> daftar kata yang diucapkan */
export const spokenWords = (script: string): string[] => {
  const out: string[] = [];
  for (const raw of script.split(/\r?\n/)) {
    const s = raw.trim();
    if (!s || s.startsWith("#") || /^[-=*_]{3,}$/.test(s) || /^[A-Z][A-Z ]{2,}:/.test(s)) continue;
    out.push(...s.replace(/\[[^\]]*\]/g, " ").replace(/\(\([^)]*\)\)/g, " ").replace(/<[^>]+>/g, " ").split(/\s+/).filter(Boolean));
  }
  return out;
};

const planned = (script: string, wps: number, lead: number): Word[] => {
  const ws = spokenWords(script);
  const avg = 1 / wps; let t = lead; const out: Word[] = [];
  for (const w of ws) {
    const letters = norm(w).length;
    const d = avg * (0.55 + 0.09 * letters);             // kata panjang sedikit lebih lama
    out.push({ w, s: +t.toFixed(3), e: +(t + d * 0.92).toFixed(3) });
    t += d;
    if (/[.!?…]$/.test(w)) t += 0.42; else if (/[,;:—–-]$/.test(w)) t += 0.16;
  }
  return out;
};

export type Clock = {
  words: Word[]; method: string; end: number; duration: number;
  /** detik mulai frasa (kemunculan ke-n, atau yang pertama setelah detik `after`); offset ditambahkan */
  at: (phrase: string, opt?: { n?: number; after?: number; offset?: number }) => number;
  /** detik selesai frasa */
  endOf: (phrase: string, opt?: { n?: number; after?: number; offset?: number }) => number;
  /** potongan caption: maks `max` kata, pecah di tanda baca & jeda */
  caps: (max?: number) => Chunk[];
};

export const makeClock = (script: string, opt: { wps?: number; lead?: number } = {}): Clock => {
  const F = WJ as unknown as WFile;
  const fromVo = Boolean(F.words && F.words.length);
  const words: Word[] = fromVo ? (F.words as Word[]) : planned(script, opt.wps ?? 2.6, opt.lead ?? 0.5);
  const method = fromVo ? F.method ?? "vo" : "rencana";
  const N = words.map((w) => norm(w.w));
  const find = (phrase: string, o: { n?: number; after?: number } = {}) => {
    const q = phrase.split(/\s+/).map(norm).filter(Boolean); let hit = 0;
    for (let i = 0; i + q.length <= N.length; i++) {
      if (o.after != null && words[i].s < o.after) continue;
      let ok = true; for (let j = 0; j < q.length; j++) if (N[i + j] !== q[j]) { ok = false; break; }
      if (ok && ++hit === (o.n ?? 1)) return [i, q.length] as const;
    }
    throw new Error(`jam naskah: frasa "${phrase}" tidak ada di naskah/words.json (kemunculan ${o.n ?? 1}). Tulis frasa persis seperti di naskah.`);
  };
  const end = words.length ? words[words.length - 1].e : 0;
  const caps = (max = 3): Chunk[] => {
    const out: Chunk[] = []; let cur: Word[] = [];
    const flush = () => { if (cur.length) out.push({ s: cur[0].s, e: cur[cur.length - 1].e, words: cur }); cur = []; };
    words.forEach((w, i) => {
      const prev = words[i - 1];
      if (cur.length && prev && w.s - prev.e > 0.38) flush();
      cur.push(w);
      const chars = cur.reduce((a, x) => a + x.w.length + 1, 0);
      if (cur.length >= max || chars > 20 || /[.!?,;:…]$/.test(w.w)) flush();
    });
    flush();
    return out;
  };
  return {
    words, method, end,
    duration: fromVo && F.duration ? F.duration : end,
    at: (p, o = {}) => { const [i] = find(p, o); return words[i].s + (o.offset ?? 0); },
    endOf: (p, o = {}) => { const [i, n] = find(p, o); return words[Math.min(words.length - 1, i + n - 1)].e + (o.offset ?? 0); },
    caps,
  };
};
