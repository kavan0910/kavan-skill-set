import React from 'react';
import { useCurrentFrame } from 'remotion';
import { fill, reel } from '../config';
import { alpha, b, Center, EXIT, Glyph, Icon, io, mix, Phone, useSpring } from '../lib';

const T = reel.brand.accent;
const BG = '#031615';
const tealGlass: React.CSSProperties = {
  background: `linear-gradient(180deg, ${alpha(T, 0.22)}, rgba(4,30,28,.92))`,
  boxShadow: `inset 0 1px 0 ${alpha(T, 0.55)}, 0 0 0 1.5px ${alpha(T, 0.35)}, 0 20px 70px ${alpha(T, 0.25)}`,
  color: '#e4fbf6',
};

// ── 9. PILL → DOTS: teal pill smears across (speed-blur), splits into a dot column, dots fold into a dock ──
export const PillDots: React.FC = () => {
  const f = useCurrentFrame();
  const sp = useSpring();
  const appear = sp(f, 0, 14, 170);
  const smear = io(f, b(1), b(1.6), 0, 1);
  const smearBack = io(f, b(1.6), b(2), 0, 1);
  const split = io(f, b(2), b(2.6), 0, 1);
  const dock = io(f, b(3), b(3.75), 0, 1);
  const pillW = 260 + smear * 520 - smearBack * 620;
  const pillX = smear * 140 - smearBack * 140;
  return (
    <div style={{ position: 'absolute', inset: 0, background: `radial-gradient(70% 70% at 50% 50%, #062826, ${BG})` }}>
      {split < 1 && (
        <Center>
          <div style={{ width: Math.max(80, pillW), height: 130 - smear * 20 + smearBack * 10, borderRadius: 99, transform: `translateX(${pillX}px) scale(${appear * (1 - split)})`,
            background: `linear-gradient(90deg, ${mix(T, 0.2)}, ${T})`, filter: `blur(${(smear - smearBack) * 12}px)`, boxShadow: `0 0 60px ${alpha(T, 0.5)}` }} />
        </Center>
      )}
      {split > 0 && Array.from({ length: 13 }).map((_, i) => {
        const y = (i - 6) * 70 * split;
        const s = (i % 4 === 0 ? 46 : 30) * (1 - dock);
        const x = 960 + dock * ((i % 4) - 1.5) * 150;
        const yy = 540 + y * (1 - dock);
        return <div key={i} style={{ position: 'absolute', left: x - s / 2, top: yy - (i % 3 ? 15 : 23), width: s + dock * 90 * (i < 4 ? 1 : 0), height: (i % 4 === 0 ? 46 : 30) + dock * 70 * (i < 4 ? 1 : 0),
          borderRadius: 99, background: T, opacity: i < 4 ? 1 : 1 - dock, boxShadow: `0 0 24px ${alpha(T, 0.6)}` }} />;
      })}
    </div>
  );
};

// ── 10. DEVICE FLOW: glass dock → notification → round watch card → phone carousel with morphing blob ──
const Blob: React.FC<{ f: number; size: number }> = ({ f, size }) => {
  const pts = Array.from({ length: 9 }).map((_, i) => {
    const a = (i / 9) * Math.PI * 2;
    const r = 0.36 + 0.07 * Math.sin(f / 7 + i * 1.7) + 0.03 * Math.cos(f / 4 + i);
    return [0.5 + Math.cos(a) * r, 0.5 + Math.sin(a) * r];
  });
  const d = pts.map((p, i) => {
    const n = pts[(i + 1) % pts.length];
    const mx = (p[0] + n[0]) / 2, my = (p[1] + n[1]) / 2;
    return `${i === 0 ? `M${mx} ${my}` : ''} Q${n[0]} ${n[1]} ${(n[0] + pts[(i + 2) % pts.length][0]) / 2} ${(n[1] + pts[(i + 2) % pts.length][1]) / 2}`;
  }).join(' ');
  return <svg width={size} height={size} viewBox="0 0 1 1" style={{ filter: `drop-shadow(0 0 20px ${alpha(T, 0.7)})` }}><path d={d} fill={T} /></svg>;
};

export const DeviceFlow: React.FC = () => {
  const f = useCurrentFrame();
  const sp = useSpring();
  const dockIn = sp(f, 0, 16, 160);
  const notif = io(f, b(1.5), b(2.25), 0, 1);
  const watch = io(f, b(2.75), b(3.5), 0, 1);
  const car = io(f, b(4), b(4.75), 0, 1);
  const zoomOut = io(f, b(6.5), b(8), 0, 1);
  const pct = Math.round(io(f, b(4), b(8), 11, 64));
  const apps: Glyph[] = ['phone', 'chat', 'search', 'camera'];
  const out1 = 1 - watch;
  return (
    <div style={{ position: 'absolute', inset: 0, background: `radial-gradient(80% 80% at 50% 40%, #082a28, ${BG})` }}>
      {/* dock + notification */}
      {out1 > 0 && (
        <Center style={{ opacity: out1, transform: `scale(${1 - watch * 0.2})` }}>
          <div style={{ position: 'relative' }}>
            <div style={{ width: 560, height: 230, borderRadius: 56, ...tealGlass, transform: `translateY(${(1 - dockIn) * 120}px)`, opacity: dockIn * (1 - notif * 0.8), padding: 34 }}>
              <div style={{ display: 'flex', justifyContent: 'space-around' }}>{apps.map((g) => <div key={g} style={{ width: 76, height: 76, borderRadius: 99, background: alpha(T, 0.25), display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Icon g={g} size={34} color="#e4fbf6" /></div>)}</div>
              <div style={{ marginTop: 28, height: 70, borderRadius: 40, background: 'rgba(0,0,0,.35)', display: 'flex', alignItems: 'center', padding: '0 26px', gap: 16, fontSize: 26 }}><Icon g="plus" size={26} color="#e4fbf6" /><span style={{ flex: 1, opacity: 0.8 }}>{fill(reel.copy.assistant)}</span><Icon g="mic" size={26} color="#e4fbf6" /></div>
            </div>
            <div style={{ position: 'absolute', left: 40, right: 40, top: 40, padding: 26, borderRadius: 30, ...tealGlass, opacity: notif, transform: `translateY(${(1 - notif) * -60}px)`, fontSize: 24, display: 'flex', gap: 16, alignItems: 'center' }}>
              <Icon g="sparkle" size={30} color={T} fill /><span>{fill(reel.copy.notification)}</span>
            </div>
          </div>
        </Center>
      )}
      {/* round watch card */}
      {watch > 0 && car < 1 && (
        <Center style={{ opacity: watch * (1 - car) }}>
          <div style={{ width: 330, height: 330, borderRadius: '50%', ...tealGlass, transform: `scale(${0.7 + watch * 0.3})`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 18, fontSize: 22, textAlign: 'center', padding: 40 }}>
            <span style={{ opacity: 0.85 }}>Awesome, I made us a reservation. See you then!</span>
            <span style={{ padding: '12px 20px', borderRadius: 30, background: 'rgba(0,0,0,.4)', display: 'flex', gap: 8, alignItems: 'center' }}><Icon g="sparkle" size={18} color={T} fill />Add flight</span>
          </div>
        </Center>
      )}
      {/* phone carousel → tilted grid */}
      {car > 0 && (
        <div style={{ position: 'absolute', inset: 0, opacity: car, transform: `scale(${1 - zoomOut * 0.38}) rotate(${-zoomOut * 10}deg)` }}>
          {[-3, -2, -1, 0, 1, 2, 3].map((k) => {
            const slide = io(f, b(4), b(6.5), 0, -330);
            const x = 960 + k * 330 + slide;
            const center = Math.abs(x - 960) < 165;
            return (
              <div key={k} style={{ position: 'absolute', left: x - 140, top: 540 - 290 + Math.abs(k) * zoomOut * 30 }}>
                <Phone w={280} h={580} dark style={{ background: '#06201e', boxShadow: `0 0 0 2px ${alpha(T, 0.3)}, 0 20px 60px rgba(0,0,0,.5)` }}>
                  <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', color: '#e4fbf6', gap: 18 }}>
                    {center || k === 0 ? (<>
                      <div style={{ fontSize: 24, textAlign: 'center', width: 200 }}>{fill(reel.copy.crafting)}</div>
                      <div style={{ fontSize: 16, opacity: 0.6 }}>{pct}% complete</div>
                      <Blob f={f} size={150} />
                    </>) : (
                      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 52px)', gap: 16 }}>{Array.from({ length: 9 }).map((_, i) => <div key={i} style={{ width: 52, height: 52, borderRadius: 99, background: alpha(T, 0.18 + (i % 3) * 0.06) }} />)}</div>
                    )}
                  </div>
                </Phone>
              </div>
            );
          })}
        </div>
      )}
      <div style={{ position: 'absolute', inset: 0, background: '#000', opacity: io(f, b(7.6), b(8), 0, 0.0, EXIT) }} />
    </div>
  );
};
