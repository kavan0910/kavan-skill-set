import React from 'react';
import { Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { reel } from './config';
import { BEAT } from './timeline';

// ── motion ──────────────────────────────────────────────────
/** Material-style "emphasized" curve: fast out, long soft landing. The reel's signature feel. */
export const EMPH = Easing.bezier(0.2, 0, 0, 1);
export const EXIT = Easing.bezier(0.3, 0, 0.8, 0.15);

export const io = (f: number, a: number, b: number, from = 0, to = 1, easing = EMPH) =>
  interpolate(f, [a, b], [from, to], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing });

export const useSpring = () => {
  const { fps } = useVideoConfig();
  return (f: number, delay = 0, damping = 18, stiffness = 140, mass = 0.9) =>
    spring({ frame: f - delay, fps, config: { damping, stiffness, mass } });
};

/** Local beat index helpers inside a scene (scene starts on a downbeat). */
export const b = (n: number) => Math.round(n * BEAT);

/** Deterministic PRNG: never Math.random in renders. */
export const rand = (seed: number) => {
  let t = (seed + 0x6d2b79f5) | 0;
  t = Math.imul(t ^ (t >>> 15), t | 1);
  t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};

// ── colour ──────────────────────────────────────────────────
export const C = reel.brand.colors;
export const conic = (rot = 0) => `conic-gradient(from ${rot}deg, ${C[0]}, ${C[1]}, ${C[2]}, ${C[3]}, ${C[0]})`;
export const linear = (deg = 90) => `linear-gradient(${deg}deg, ${C[3]}, ${C[0]}, ${C[1]}, ${C[2]})`;
export const mix = (hex: string, w: number) => {
  // mix with white by w (0..1)
  const n = parseInt(hex.slice(1), 16);
  const r = (n >> 16) & 255, g = (n >> 8) & 255, bl = n & 255;
  const m = (c: number) => Math.round(c + (255 - c) * w);
  return `rgb(${m(r)},${m(g)},${m(bl)})`;
};
export const alpha = (hex: string, a: number) => {
  const n = parseInt(hex.slice(1), 16);
  return `rgba(${(n >> 16) & 255},${(n >> 8) & 255},${n & 255},${a})`;
};

export const FONT = `"Google Sans", "Product Sans", "SF Pro Display", -apple-system, "Helvetica Neue", Inter, sans-serif`;
export const SERIF = `"Instagram Sans Condensed", "Tiempos Text", Georgia, "Times New Roman", serif`;

// ── stage: 1920×1080 virtual canvas letterboxed into the 9:16 frame ──
export const StageBand: React.FC<{ children: React.ReactNode; bg?: string }> = ({ children, bg = '#000' }) => {
  const { width, height } = useVideoConfig();
  const s = width / 1920;
  const h = 1080 * s;
  return (
    <div style={{ position: 'absolute', inset: 0, background: '#000' }}>
      <div style={{ position: 'absolute', left: 0, top: (height - h) / 2, width, height: h, overflow: 'hidden', background: bg }}>
        <div style={{ width: 1920, height: 1080, transform: `scale(${s})`, transformOrigin: '0 0', position: 'relative', fontFamily: FONT }}>
          {children}
        </div>
      </div>
    </div>
  );
};

/** Entrance punch every scene gets on its downbeat cut (scale settle + blur clear). */
export const CutIn: React.FC<{ children: React.ReactNode; from?: number }> = ({ children, from = 1.05 }) => {
  const f = useCurrentFrame();
  const s = io(f, 0, 9, from, 1);
  const bl = io(f, 0, 6, 8, 0);
  return <div style={{ position: 'absolute', inset: 0, transform: `scale(${s})`, filter: bl > 0.1 ? `blur(${bl}px)` : undefined }}>{children}</div>;
};

export const Center: React.FC<{ children: React.ReactNode; style?: React.CSSProperties }> = ({ children, style }) => (
  <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', ...style }}>{children}</div>
);

// ── glyphs (24×24 stroke icons, original drawings) ──────────
const P: Record<string, string> = {
  plus: 'M12 5v14M5 12h14',
  mic: 'M12 3a3 3 0 0 1 3 3v6a3 3 0 0 1-6 0V6a3 3 0 0 1 3-3zM5 11a7 7 0 0 0 14 0M12 18v3',
  sparkle: 'M12 2c.6 5.4 4.6 9.4 10 10-5.4.6-9.4 4.6-10 10-.6-5.4-4.6-9.4-10-10 5.4-.6 9.4-4.6 10-10z',
  heart: 'M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z',
  bolt: 'M13 2 4 14h7l-1 8 9-12h-7l1-8z',
  camera: 'M4 8h3l2-3h6l2 3h3v11H4zM12 17a4 4 0 1 0 0-8 4 4 0 0 0 0 8z',
  search: 'M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM16 16l5 5',
  phone: 'M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z',
  mail: 'M3 6h18v12H3zM3 7l9 6 9-6',
  doc: 'M6 3h8l4 4v14H6zM14 3v4h4M9 13h6M9 17h4',
  image: 'M3 5h18v14H3zM3 16l5-5 4 4 3-3 6 6M16 9.5a1.5 1.5 0 1 0 0-.01',
  clock: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 7v5l3 2',
  check: 'M5 12l5 5 9-10',
  send: 'M12 19V5M6 11l6-6 6 6',
  bell: 'M6 16V11a6 6 0 0 1 12 0v5l2 2H4zM10 20h4',
  star: 'M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z',
  pin: 'M12 22s7-6.2 7-12a7 7 0 0 0-14 0c0 5.8 7 12 7 12zM12 12.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z',
  play: 'M7 4l13 8-13 8z',
  user: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21a8 8 0 0 1 16 0',
  wave: 'M3 12h2M7 8v8M11 5v14M15 9v6M19 11v2',
  grid: 'M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z',
  chat: 'M4 5h16v11H9l-5 4z',
  wallet: 'M3 7h18v12H3zM3 7l13-3v3M16 13h2',
  tri: 'M12 4l9 15H3z',
  music: 'M9 18V5l11-2v13M9 18a3 3 0 1 1-3-3 3 3 0 0 1 3 3zM20 16a3 3 0 1 1-3-3 3 3 0 0 1 3 3z',
  x: 'M6 6l12 12M18 6 6 18',
  tune: 'M4 7h10M18 7h2M4 17h4M12 17h8M14 4v6M8 14v6',
};
export type Glyph = keyof typeof P;
export const GLYPHS = Object.keys(P) as Glyph[];

export const Icon: React.FC<{ g: Glyph; size?: number; color?: string; stroke?: number; fill?: boolean }> = ({
  g, size = 24, color = 'currentColor', stroke = 2, fill = false,
}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={fill ? color : 'none'} stroke={fill ? 'none' : color} strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round">
    <path d={P[g]} />
  </svg>
);

/** Rainbow under-glow: the reel's defining material. Put behind any pill/card. */
export const Glow: React.FC<{ w: number; h: number; r: number; rot: number; strength?: number; blur?: number; y?: number }> = ({
  w, h, r, rot, strength = 1, blur = 28, y = 10,
}) => (
  <>
    <div style={{ position: 'absolute', left: -4, top: y - 4, width: w + 8, height: h + 8, borderRadius: r + 4, background: conic(rot), filter: `blur(${blur}px)`, opacity: 0.85 * strength }} />
    <div style={{ position: 'absolute', left: -2, top: -2, width: w + 4, height: h + 4, borderRadius: r + 2, background: conic(rot), opacity: strength }} />
  </>
);

/** Thin phone frame (original, generic). */
export const Phone: React.FC<{ w?: number; h?: number; dark?: boolean; children?: React.ReactNode; style?: React.CSSProperties }> = ({
  w = 360, h = 760, dark = false, children, style,
}) => (
  <div style={{
    position: 'relative', width: w, height: h, borderRadius: w * 0.14, overflow: 'hidden',
    background: dark ? '#0b0f12' : '#fff',
    boxShadow: dark ? '0 0 0 2px #2a3036, 0 30px 80px rgba(0,0,0,.6)' : '0 0 0 2px #e6e8ee, 0 30px 80px rgba(60,70,120,.18)',
    ...style,
  }}>
    <div style={{ position: 'absolute', top: w * 0.04, left: '50%', width: w * 0.06, height: w * 0.06, marginLeft: -w * 0.03, borderRadius: 99, background: '#000', zIndex: 5 }} />
    {children}
  </div>
);

/** Typewriter: reveal text by frames (3f/char reads naturally on UI text). */
export const typed = (s: string, f: number, start: number, perChar = 2) =>
  s.slice(0, Math.max(0, Math.floor((f - start) / perChar)));
