import React from 'react';
import { Img, staticFile, useCurrentFrame } from 'remotion';
import { fill, reel } from '../config';
import { alpha, b, C, Center, conic, EXIT, Glyph, Glow, Icon, io, mix, rand, typed, useSpring } from '../lib';

const BLUE = C[0];
const DEEP = '#1b2a6b';

// ── 4. CONSTELLATION: dark field of UI components popping in around a hero mic ──
export const Constellation: React.FC = () => {
  const f = useCurrentFrame();
  const sp = useSpring();
  const cam = io(f, 0, b(5), 1.0, 1.14);
  const panX = io(f, 0, b(5), 0, -60);
  const gen = io(f, b(2.5), b(3.25), 0, 1);
  const glyphs: Glyph[] = ['sparkle', 'heart', 'bolt', 'camera', 'mic', 'image', 'star', 'bell', 'tune', 'user', 'search', 'music'];
  const items = Array.from({ length: 46 }).map((_, i) => {
    let x = rand(i * 3 + 1) * 2100 - 90, y = rand(i * 3 + 2) * 1180 - 50;
    if (Math.abs(x - 960) < 260 && Math.abs(y - 540) < 120) x += 520 * Math.sign(x - 960 || 1);
    const kind = rand(i * 3 + 3);
    return { x, y, kind, i, d: Math.hypot(x - 960, y - 540) };
  });
  return (
    <div style={{ position: 'absolute', inset: 0, background: '#000' }}>
      <div style={{ position: 'absolute', inset: 0, transform: `translateX(${panX}px) scale(${cam})` }}>
        {items.map(({ x, y, kind, i, d }) => {
          const p = sp(f, d / 70, 15, 170);
          const drift = Math.sin((f + i * 9) / 22) * 6;
          const st: React.CSSProperties = { position: 'absolute', left: x, top: y + drift, transform: `translate(-50%,-50%) scale(${0.6 + p * 0.4})`, opacity: p };
          if (kind < 0.42) {
            const s = 56 + (i % 3) * 16;
            return <div key={i} style={{ ...st, width: s, height: s, borderRadius: '50%', background: i % 4 === 0 ? BLUE : DEEP, display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Icon g={glyphs[i % glyphs.length]} size={s * 0.45} color="#dfe6ff" /></div>;
          }
          if (kind < 0.72) {
            return <div key={i} style={{ ...st, padding: '14px 26px', borderRadius: 999, background: i % 2 ? '#1c1f26' : alpha(BLUE, 0.9), color: '#e7ebf5', fontSize: 24, display: 'flex', gap: 10, alignItems: 'center', whiteSpace: 'nowrap' }}><Icon g={glyphs[(i + 3) % glyphs.length]} size={22} color="#e7ebf5" />{reel.copy.chips[i % reel.copy.chips.length]}</div>;
          }
          if (kind < 0.86) {
            const fillW = 0.3 + 0.5 * ((Math.sin((f + i * 5) / 14) + 1) / 2);
            return <div key={i} style={{ ...st, width: 200, height: 40, borderRadius: 12, background: DEEP, overflow: 'hidden' }}><div style={{ width: `${fillW * 100}%`, height: '100%', background: BLUE, borderRadius: 12 }} /></div>;
          }
          return <div key={i} style={{ ...st, width: 70, height: 70, borderRadius: '50%', border: `10px solid ${DEEP}`, borderTopColor: BLUE, transform: `${st.transform} rotate(${f * 8}deg)` }} />;
        })}
        {/* hero mic → "Generating" pill */}
        <div style={{ position: 'absolute', left: 960, top: 540, transform: `translate(-50%,-50%) scale(${sp(f, 0, 14, 150)})` }}>
          <div style={{ width: 170 + gen * 190, height: 110 - gen * 20, borderRadius: 999, background: gen < 0.5 ? `linear-gradient(135deg, ${mix(BLUE, 0.5)}, ${BLUE})` : '#16181e',
            boxShadow: `0 0 0 2px ${alpha(BLUE, 0.6)}, 0 0 50px ${alpha(BLUE, 0.6)}`, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontSize: 32, gap: 16 }}>
            {gen < 0.5 ? <Icon g="mic" size={48} color="#fff" /> : <>
              <span>Generating</span>
              <span style={{ display: 'flex', gap: 6 }}>{[0, 1, 2].map((k) => <span key={k} style={{ width: 14, height: 14, borderRadius: 9, background: '#fff', opacity: 0.4 + 0.6 * Math.max(0, Math.sin((f - k * 4) / 4)) }} />)}</span>
            </>}
          </div>
        </div>
      </div>
    </div>
  );
};

// ── 5. SPARKLE: tiny 4-point star breathes on black (palate cleanser between worlds) ──
export const Sparkle: React.FC = () => {
  const f = useCurrentFrame();
  const sp = useSpring();
  const s = sp(f, 0, 10, 120) * io(f, b(1.6), b(2), 1, 0, EXIT);
  return (
    <div style={{ position: 'absolute', inset: 0, background: '#000' }}>
      <Center>
        <div style={{ transform: `scale(${s * (1 + 0.15 * Math.sin(f / 4))}) rotate(${f * 2}deg)`, filter: `drop-shadow(0 0 18px ${alpha(C[0], 0.9)})` }}>
          <svg width={110} height={110} viewBox="0 0 24 24"><defs><linearGradient id="sk" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor={C[0]} /><stop offset=".5" stopColor={C[1]} /><stop offset="1" stopColor={C[2]} /></linearGradient></defs>
            <path d="M12 2c.6 5.4 4.6 9.4 10 10-5.4.6-9.4 4.6-10 10-.6-5.4-4.6-9.4-10-10 5.4-.6 9.4-4.6 10-10z" fill="url(#sk)" /></svg>
        </div>
      </Center>
    </div>
  );
};

// ── 6. PROMPT PHONE: phone greeting on halftone → camera pushes into a typing prompt ──
export const PromptPhone: React.FC = () => {
  const f = useCurrentFrame();
  const push = io(f, b(1.25), b(2), 0, 1);
  const pink = C[1];
  return (
    <div style={{ position: 'absolute', inset: 0, background: '#07050a', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', inset: -40, backgroundImage: `radial-gradient(${alpha(pink, 0.55)} 1.6px, transparent 2px)`, backgroundSize: '14px 14px',
        WebkitMaskImage: 'radial-gradient(60% 70% at 50% 50%, #000, transparent)', transform: `translateY(${-f * 0.6}px)`, opacity: 0.7 }} />
      <Center style={{ transform: `scale(${1 + push * 1.6})`, opacity: 1 - push }}>
        <div style={{ width: 300, height: 620, borderRadius: 44, background: '#0e0b12', boxShadow: '0 0 0 2px #2b2530', padding: 26, color: '#ece7f2', display: 'flex', flexDirection: 'column', justifyContent: 'flex-end' }}>
          <div style={{ fontSize: 26, lineHeight: 1.25, marginBottom: 18 }}>{fill(reel.copy.greeting)}</div>
          <div style={{ height: 56, borderRadius: 28, border: `2px solid ${alpha(pink, 0.8)}`, boxShadow: `0 0 22px ${alpha(pink, 0.5)}` }} />
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(10, 1fr)', gap: 5, marginTop: 18 }}>{Array.from({ length: 30 }).map((_, i) => <div key={i} style={{ height: 30, borderRadius: 6, background: '#221d28' }} />)}</div>
        </div>
      </Center>
      <Center style={{ opacity: push }}>
        <div style={{ position: 'relative', width: 820, height: 104, borderRadius: 52, background: 'rgba(20,16,26,.85)', boxShadow: `0 0 0 1.5px ${alpha(pink, 0.5)}, 0 18px 60px ${alpha(pink, 0.35)}`, display: 'flex', alignItems: 'center', padding: '0 40px', gap: 24, color: '#efe9f6', fontSize: 32 }}>
          <Icon g="plus" size={32} color="#efe9f6" />
          <span style={{ flex: 1, whiteSpace: 'nowrap', overflow: 'hidden' }}>{typed(fill(reel.copy.imagine), f, b(2), 1)}<span style={{ opacity: Math.floor(f / 8) % 2 ? 1 : 0, color: pink }}>|</span></span>
          <Icon g="mic" size={30} color="#efe9f6" /><Icon g="wave" size={30} color="#efe9f6" />
        </div>
      </Center>
    </div>
  );
};

// ── 7. COLOUR POP: one card morphs aspect + art while the background colour swaps ON every beat ──
const POP_BG = ['#BFE6FB', '#EE4141', '#E9A5CF', '#E4C7F3'];
const Art: React.FC<{ k: number; f: number }> = ({ k, f }) => {
  const img = reel.popImages[k];
  if (img) return <Img src={staticFile(img)} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />;
  if (k === 0) return (<svg viewBox="0 0 100 60" preserveAspectRatio="none" style={{ width: '100%', height: '100%' }}><defs><linearGradient id="a0" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8fc9f2" /><stop offset="1" stopColor="#e9f5ff" /></linearGradient></defs><rect width="100" height="60" fill="url(#a0)" /><path d="M0 44 L18 26 L30 36 L46 18 L62 34 L76 24 L100 40 V60 H0z" fill="#5a7a96" /><path d="M0 50 L20 40 L40 48 L60 40 L80 46 L100 42 V60 H0z" fill="#26384a" /></svg>);
  if (k === 1) return <div style={{ width: '100%', height: '100%', background: `radial-gradient(60% 50% at ${55 + Math.sin(f / 6) * 6}% 75%, #ff2a2a, #3a0505 70%, #120202)` }} />;
  if (k === 2) return <div style={{ width: '100%', height: '100%', background: 'radial-gradient(40% 35% at 50% 38%, #f7d3c4, transparent 70%), radial-gradient(70% 60% at 50% 100%, #7b3f5a, transparent), linear-gradient(#e6a0bd, #c9779c)' }} />;
  return (<svg viewBox="0 0 60 60" style={{ width: '100%', height: '100%' }}><rect width="60" height="60" fill="#d6ecd2" />{[0, 1, 2, 3, 4].map((i) => <circle key={i} cx={22 + i * 4} cy={14 + i * 8} r={5} fill="#a46fd3" opacity={0.9} />)}<path d="M30 60 V12" stroke="#4b8a3d" strokeWidth="1.6" /></svg>);
};
export const ColorPop: React.FC = () => {
  const f = useCurrentFrame();
  const sp = useSpring();
  const k = Math.min(3, Math.floor(f / b(1)));
  const lf = f - k * b(1);
  const sizes = [[520, 330], [300, 420], [330, 460], [400, 400]];
  const prev = sizes[Math.max(0, k - 1)], cur = sizes[k];
  const p = sp(lf, 0, 16, 220);
  const w = prev[0] + (cur[0] - prev[0]) * p, h = prev[1] + (cur[1] - prev[1]) * p;
  return (
    <div style={{ position: 'absolute', inset: 0, background: POP_BG[k] }}>
      <Center>
        <div style={{ width: w, height: h, borderRadius: 34, overflow: 'hidden', transform: `scale(${0.92 + 0.08 * p})`, boxShadow: '0 30px 80px rgba(0,0,0,.18)' }}><Art k={k} f={f} /></div>
      </Center>
    </div>
  );
};

// ── 8. WIDGET MORPH: one glass shape morphs pill → Create → clock → list, then the widget row assembles ──
export const WidgetMorph: React.FC = () => {
  const f = useCurrentFrame();
  const sp = useSpring();
  const st = Math.min(3, Math.floor(f / b(1)));
  const p = st === 0 ? sp(f, 0, 16, 180) : sp(f - st * b(1), 0, 15, 190);
  const shapes = [[150, 70, 35], [200, 86, 43], [230, 230, 115], [300, 400, 40]];
  const a = shapes[Math.max(0, st - 1)], c = shapes[st];
  const lerp = (i: number) => (st === 0 ? c[i] : a[i] + (c[i] - a[i]) * p);
  const row = io(f, b(3.75), b(4.25), 0, 1);
  const glass: React.CSSProperties = { background: 'linear-gradient(180deg, #1d2130, #0f1118)', boxShadow: `inset 0 1px 0 rgba(255,255,255,.12), 0 0 0 1.5px ${alpha(BLUE, 0.55)}, 0 14px 50px ${alpha(BLUE, 0.35)}` };
  const list = ['Base Layers', 'Hiking Boots', 'Camera', 'Water Bottle', 'Snacks', 'Sun Protection'];
  const hero = (
    <div style={{ width: lerp(0), height: lerp(1), borderRadius: lerp(2), ...glass, overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#e9edf8', position: 'relative', transform: `scale(${st === 0 ? p : 1})` }}>
      {st === 1 && <span style={{ fontSize: 30, opacity: p }}>{fill(reel.copy.create)}</span>}
      {st === 2 && (<div style={{ position: 'absolute', inset: 18, borderRadius: '50%', opacity: p }}>
        {[0, 1].map((h) => <div key={h} style={{ position: 'absolute', left: '50%', top: '50%', width: 6, height: h ? 70 : 52, marginLeft: -3, marginTop: -(h ? 70 : 52), background: '#fff', borderRadius: 3, transformOrigin: '50% 100%', transform: `rotate(${(h ? f * 9 : f * 1.2) + 40}deg)` }} />)}
        <div style={{ position: 'absolute', bottom: -10, left: '20%', right: '20%', height: 60, borderRadius: '50%', background: BLUE, filter: 'blur(26px)' }} />
      </div>)}
      {st === 3 && (<div style={{ position: 'absolute', inset: 28, opacity: p, fontSize: 22 }}>
        <div style={{ fontSize: 30, marginBottom: 18 }}>Packing list</div>
        {list.map((t, i) => { const on = f > b(3) + 6 + i * 4; return (<div key={t} style={{ display: 'flex', gap: 12, alignItems: 'center', margin: '12px 0', opacity: 0.9 }}>
          <div style={{ width: 22, height: 22, borderRadius: 6, border: '2px solid #9aa3b8', background: on ? BLUE : 'transparent', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{on && <Icon g="check" size={16} color="#fff" stroke={3} />}</div>{t}</div>); })}
      </div>)}
    </div>
  );
  const others = [[120, 56, 28], [200, 120, 24], [180, 180, 90], [190, 260, 28], [300, 400, 40], [230, 470, 32]];
  return (
    <div style={{ position: 'absolute', inset: 0, background: '#05060a' }}>
      <div style={{ position: 'absolute', inset: 0, backgroundImage: 'linear-gradient(rgba(255,255,255,.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.05) 1px, transparent 1px)', backgroundSize: '240px 240px', backgroundPosition: '960px 540px' }} />
      <Center style={{ opacity: 1 - row }}>{hero}</Center>
      {row > 0 && (
        <div style={{ position: 'absolute', left: 0, right: 0, bottom: 230, display: 'flex', alignItems: 'flex-end', justifyContent: 'center', gap: 26, transform: `scale(${0.8 + 0.08 * io(f, b(3.75), b(5))})`, transformOrigin: '50% 100%' }}>
          {others.map(([w, h, r], i) => (
            <div key={i} style={{ width: w, height: h, borderRadius: r, ...glass, transform: `translateY(${(1 - sp(f - b(3.75), i * 1.2, 16, 190)) * 260}px)`, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#e9edf8', fontSize: 22 }}>
              {i === 0 ? fill(reel.copy.create) : i === 2 ? <Icon g="clock" size={90} color="#e9edf8" stroke={1.4} /> : i === 4 ? 'Packing list' : <Icon g={(['image', 'chat', 'image', 'doc', 'tri', 'sparkle'] as Glyph[])[i]} size={48} color="#e9edf8" />}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

