import React from 'react';
import { Img, staticFile, useCurrentFrame } from 'remotion';
import { fill, reel } from '../config';
import { alpha, b, C, Center, conic, EXIT, GLYPHS, Glow, Icon, io, linear, mix, useSpring } from '../lib';

// ── 1. GLOW PROMPT: bloom → light streak → streak wraps into a glowing prompt pill ──
export const GlowPrompt: React.FC = () => {
  const f = useCurrentFrame();
  const bloom = io(f, 0, b(1), 0, 1) * io(f, b(2), b(3), 1, 0.25);
  const sweep = io(f, 0, b(2), -30, 130);
  const streakX = io(f, b(1), b(2.25), -700, 0);
  const streakW = io(f, b(1), b(2), 60, 260);
  const draw = io(f, b(2.25), b(3.5), 0, 1);
  const content = io(f, b(3.25), b(4), 0, 1);
  const rot = f * 3;
  const out = io(f, b(7.5), b(8), 1, 0, EXIT);
  const W = 640, H = 120;
  const per = 2 * (W - H) + Math.PI * H;
  return (
    <div style={{ position: 'absolute', inset: 0, background: '#000' }}>
      {/* low colour bloom sweeping across the bottom edge */}
      <div style={{ position: 'absolute', left: `${sweep - 60}%`, bottom: -380, width: '120%', height: 640, opacity: bloom,
        background: `radial-gradient(closest-side, ${alpha(C[3], 0.8)}, transparent), radial-gradient(closest-side at 70% 50%, ${alpha(C[1], 0.7)}, transparent)`, filter: 'blur(60px)' }} />
      <div style={{ position: 'absolute', left: `${sweep - 20}%`, bottom: -300, width: '80%', height: 500, opacity: bloom * 0.8, background: `radial-gradient(closest-side, ${alpha(C[0], 0.8)}, transparent)`, filter: 'blur(70px)' }} />
      <Center style={{ opacity: out, transform: `scale(${1 + (1 - out) * 0.15})` }}>
        <div style={{ position: 'relative', width: W, height: H }}>
          {/* the streak */}
          {draw < 1 && (
            <div style={{ position: 'absolute', top: -6, left: W / 2 - streakW / 2 + streakX + draw * 200, width: streakW * (1 - draw), height: 6, borderRadius: 6,
              background: `linear-gradient(90deg, transparent, ${C[0]}, #cfe3ff)`, boxShadow: `0 0 24px ${C[0]}, 0 0 60px ${C[0]}`, opacity: io(f, b(1), b(1.3)) }} />
          )}
          {/* glow builds as outline closes */}
          <div style={{ position: 'absolute', inset: 0, opacity: content }}>
            <Glow w={W} h={H} r={H / 2} rot={rot} strength={0.9} y={14} />
          </div>
          <div style={{ position: 'absolute', inset: 0, borderRadius: H / 2, background: '#0b0c10', opacity: content }} />
          <svg width={W + 8} height={H + 8} style={{ position: 'absolute', left: -4, top: -4, overflow: 'visible' }}>
            <defs>
              <linearGradient id="gp" x1="0" x2="1">
                <stop offset="0" stopColor={C[3]} /><stop offset=".35" stopColor={C[0]} /><stop offset=".7" stopColor={C[1]} /><stop offset="1" stopColor={C[2]} />
              </linearGradient>
            </defs>
            <rect x={4} y={4} width={W} height={H} rx={H / 2} fill="none" stroke="url(#gp)" strokeWidth={4}
              strokeDasharray={per} strokeDashoffset={per * (1 - draw)} style={{ filter: `drop-shadow(0 0 10px ${C[0]})` }} />
          </svg>
          <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', gap: 22, paddingLeft: 46, color: '#e8eaf0', fontSize: 34, opacity: content, transform: `translateX(${(1 - content) * 20}px)` }}>
            <Icon g="plus" size={34} color="#e8eaf0" />
            <span style={{ opacity: 0.85 }}>{fill(reel.copy.prompt)}</span>
          </div>
          {/* comet tail riding the top edge */}
          <div style={{ position: 'absolute', top: -3, left: W * 0.3 + io(f, b(4), b(7.5), 0, W * 0.6), width: 260, height: 4, borderRadius: 4,
            background: `linear-gradient(90deg, transparent, ${mix(C[0], 0.4)})`, boxShadow: `0 0 18px ${C[0]}`, opacity: content * io(f, b(7), b(7.5), 1, 0) }} />
        </div>
      </Center>
    </div>
  );
};

// ── 2. BRAND RING: giant arc zooms out → logo → ring → dots burst → gradient hill ──
export const BrandRing: React.FC = () => {
  const f = useCurrentFrame();
  const sp = useSpring();
  const zoom = io(f, 0, b(1.75), 9, 1);
  const spin = io(f, 0, b(1.75), -140, 0);
  const blur = io(f, 0, b(1.5), 18, 0);
  const logoIn = io(f, b(1.85), b(2.3), 0, 1);
  const logoOut = io(f, b(3), b(3.4), 1, 0);
  const ring2 = sp(f, b(3.1), 14, 160);
  const dotsT = f - b(4);
  const hill = sp(f, b(5), 20, 90);
  const ringDrop = io(f, b(5), b(5.75), 0, 1);
  const hue = Math.floor(Math.max(0, f - b(5)) / b(1)) % 4;
  const R = 150;
  const ringStyle = (scale: number, rot: number, thick = 34): React.CSSProperties => ({
    position: 'absolute', width: R * 2, height: R * 2, left: -R, top: -R, borderRadius: '50%',
    background: conic(rot), transform: `scale(${scale})`,
    WebkitMask: `radial-gradient(farthest-side, transparent calc(100% - ${thick}px), #000 calc(100% - ${thick - 1}px))`,
    mask: `radial-gradient(farthest-side, transparent calc(100% - ${thick}px), #000 calc(100% - ${thick - 1}px))`,
  });
  const word = reel.brand.name;
  return (
    <div style={{ position: 'absolute', inset: 0, background: '#fff' }}>
      <div style={{ position: 'absolute', left: 960, top: 540 }}>
        {/* phase A: arc zoom-out */}
        {f < b(2) && <div style={{ ...ringStyle(zoom, spin, 34), filter: `blur(${blur}px)`, opacity: io(f, b(1.45), b(1.8), 1, 0) }} />}
        {/* phase B: logo / wordmark */}
        <div style={{ position: 'absolute', left: 0, top: 0, transform: `translate(-50%,-50%) scale(${0.85 + logoIn * 0.15})`, opacity: logoIn * logoOut }}>
          {reel.brand.logo ? (
            <Img src={staticFile(reel.brand.logo)} style={{ height: 150 }} />
          ) : (
            <div style={{ fontSize: 150, fontWeight: 700, letterSpacing: -4, whiteSpace: 'nowrap' }}>
              {word.split('').map((ch, i) => <span key={i} style={{ color: C[i % 4] }}>{ch}</span>)}
            </div>
          )}
        </div>
        {/* phase C/D: ring returns, emits dots */}
        {f >= b(3.1) && (
          <div style={{ position: 'absolute', transform: `translateY(${ringDrop * 700}px) scale(${1 + ringDrop * 3})`, opacity: 1 - ringDrop }}>
            <div style={ringStyle(ring2 * 0.7, f * 4, 40)} />
          </div>
        )}
        {f >= b(4) && Array.from({ length: 7 }).map((_, i) => {
          const a = (i / 7) * Math.PI * 2 - Math.PI / 2;
          const p = sp(dotsT, i * 1.5, 11, 150);
          const settle = io(f, b(5), b(6), 0, 1);
          const dist = 150 + p * 120;
          const tx = Math.cos(a) * dist * (1 - settle) + (i - 3) * 70 * settle;
          const bounce = Math.abs(Math.sin((f - b(5)) / b(1) * Math.PI + i)) * 60 * settle;
          const ty = Math.sin(a) * dist * (1 - settle) + (-230 - bounce) * settle;
          const sz = (i % 3 === 0 ? 44 : 26) * (1 - settle * (i % 2) * 0.4);
          return <div key={i} style={{ position: 'absolute', left: tx - sz / 2, top: ty - sz / 2, width: sz, height: sz, borderRadius: '50%', background: C[(i + hue) % 4], opacity: p * io(f, b(8.4), b(9), 1, 0) }} />;
        })}
      </div>
      {/* phase E: gradient hill rising from the bottom, colour cycles each beat */}
      <div style={{ position: 'absolute', left: 960 - 520, top: 1080 - hill * 420, width: 1040, height: 1040, borderRadius: '50%',
        background: `radial-gradient(circle at 30% 30%, ${C[(hue + 3) % 4]}, transparent 65%), radial-gradient(circle at 75% 35%, ${C[(hue + 1) % 4]}, transparent 60%), ${C[hue]}`,
        filter: 'blur(2px) saturate(1.1)', transition: 'none' }} />
    </div>
  );
};

// ── 3. ICON WAVE: glassy pastel tile grid ripples in diagonally ──
export const IconWave: React.FC = () => {
  const f = useCurrentFrame();
  const sp = useSpring();
  const cols = 14, rows = 8, S = 128, G = 18;
  const push = io(f, 0, b(3), 1.15, 1.0);
  return (
    <div style={{ position: 'absolute', inset: 0, background: '#fff', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', left: 960, top: 540, transform: `translate(-50%,-50%) scale(${push}) rotate(-4deg)`, display: 'grid', gridTemplateColumns: `repeat(${cols}, ${S}px)`, gap: G }}>
        {Array.from({ length: cols * rows }).map((_, i) => {
          const x = i % cols, y = Math.floor(i / cols);
          const d = x + y * 0.8;
          const p = sp(f + 5, d * 1.0, 13, 170);
          const t = (x / cols + y / rows / 2) * 4;
          const base = C[Math.floor(t) % 4];
          const next = C[(Math.floor(t) + 1) % 4];
          const wave = Math.sin((f - d * 2) / 6) * 0.04 * io(f, b(1), b(1.5));
          return (
            <div key={i} style={{ width: S, height: S, borderRadius: 34, transform: `scale(${p * (1 + wave)})`, opacity: Math.min(1, p * 1.4),
              background: `linear-gradient(145deg, ${mix(base, 0.35)}, ${mix(next, 0.05)})`,
              boxShadow: `inset 0 2px 0 rgba(255,255,255,.55), 0 10px 24px ${alpha(base, 0.25)}`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Icon g={GLYPHS[(i * 7) % GLYPHS.length]} size={54} color="rgba(255,255,255,.95)" stroke={2.2} />
            </div>
          );
        })}
      </div>
      <div style={{ position: 'absolute', inset: 0, background: linear(120), mixBlendMode: 'soft-light', opacity: 0.25 }} />
    </div>
  );
};
