import React from 'react';
import { Img, staticFile, useCurrentFrame } from 'remotion';
import { fill, reel } from '../config';
import { alpha, b, C, Center, conic, Glow, Glyph, Icon, io, mix, Phone, typed, useSpring } from '../lib';

const Wordmark: React.FC<{ size: number }> = ({ size }) => (
  <div style={{ fontSize: size, fontWeight: 600, letterSpacing: -size * 0.02 }}>
    {reel.brand.name.split('').map((ch, i) => <span key={i} style={{ color: C[i % 4] }}>{ch}</span>)}
  </div>
);

// ── 11. LIGHT SEARCH: homepage → push to AI chip → cursor click → greeting card w/ glow input → voice waveform → image card → phone result ──
export const LightSearch: React.FC = () => {
  const f = useCurrentFrame();
  const sp = useSpring();
  const push = io(f, b(1.5), b(2.5), 0, 1);
  const cursor = io(f, b(2.25), b(3), 0, 1);
  const press = f > b(3) && f < b(3) + 5 ? 0.94 : 1;
  const card = io(f, b(3.5), b(4.25), 0, 1);
  const voice = io(f, b(6), b(6.5), 0, 1);
  const image = sp(f, b(8), 15, 140);
  const phone = io(f, b(10), b(10.75), 0, 1);
  const s1 = 1 - card;
  return (
    <div style={{ position: 'absolute', inset: 0, background: '#fff', color: '#202124' }}>
      {s1 > 0 && (
        <div style={{ position: 'absolute', inset: 0, opacity: s1, transform: `scale(${1 + push * 1.7})`, transformOrigin: '1180px 560px' }}>
          <Center style={{ flexDirection: 'column', gap: 46, top: -60 }}>
            <Wordmark size={120} />
            <div style={{ width: 760, height: 84, borderRadius: 42, boxShadow: '0 1px 6px rgba(32,33,36,.18), 0 0 0 1px #dfe1e5', display: 'flex', alignItems: 'center', padding: '0 18px 0 30px', gap: 18 }}>
              <Icon g="search" size={28} color="#9aa0a6" /><span style={{ flex: 1 }} />
              <div style={{ position: 'relative', padding: '12px 22px', borderRadius: 30, background: '#fff', boxShadow: '0 0 0 1px #dfe1e5', fontSize: 24, display: 'flex', gap: 10, alignItems: 'center', transform: `scale(${press})` }}>
                <div style={{ position: 'absolute', left: 8, right: 8, bottom: -6, height: 14, borderRadius: 10, background: conic(f * 4), filter: 'blur(8px)', opacity: push }} />
                <span style={{ position: 'relative', display: 'flex', gap: 10, alignItems: 'center' }}><Icon g="sparkle" size={22} color="#202124" />{fill(reel.copy.aiChip)}</span>
              </div>
            </div>
          </Center>
          {/* cursor */}
          <svg width={30} height={40} viewBox="0 0 15 20" style={{ position: 'absolute', left: 1180 + (1 - cursor) * 220, top: 580 + (1 - cursor) * 160, opacity: cursor, transform: `scale(${press})` }}>
            <path d="M1 1 L1 16 L5 12 L8 19 L10.5 18 L7.5 11 L13 11 Z" fill="#fff" stroke="#111" strokeWidth="1.2" strokeLinejoin="round" />
          </svg>
        </div>
      )}
      {card > 0 && phone < 1 && (
        <Center style={{ opacity: card * (1 - phone) }}>
          <div style={{ position: 'relative', transform: `scale(${0.9 + card * 0.1})` }}>
            {/* greeting card */}
            <div style={{ position: 'relative', width: 520, height: 560, borderRadius: 40, background: '#fff', boxShadow: '0 20px 70px rgba(60,64,120,.18), 0 0 0 1px #eceef3', opacity: 1 - voice, overflow: 'visible' }}>
              <div style={{ position: 'absolute', top: 170, width: '100%', textAlign: 'center', fontSize: 40, color: C[0] }}>Hi {reel.user}</div>
              <div style={{ position: 'absolute', left: 30, right: 30, bottom: 30, height: 110 }}>
                <Glow w={460} h={110} r={30} rot={f * 3} blur={16} y={6} strength={0.7} />
                <div style={{ position: 'absolute', inset: 0, borderRadius: 30, background: '#fff', padding: 22, fontSize: 22, color: '#80868b' }}>Ask anything…</div>
              </div>
            </div>
            {/* voice input */}
            {voice > 0 && (
              <div style={{ position: 'absolute', left: '50%', top: '50%', width: 760, height: 110, marginLeft: -380, marginTop: -55, opacity: voice * (1 - image) }}>
                <Glow w={760} h={110} r={55} rot={f * 3} blur={22} y={-8} strength={0.6} />
                <div style={{ position: 'absolute', inset: 0, borderRadius: 55, background: '#f6f7fb', display: 'flex', alignItems: 'center', padding: '0 24px', gap: 18 }}>
                  <div style={{ width: 54, height: 54, borderRadius: 30, background: '#e8eaf0', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><div style={{ width: 16, height: 16, background: '#202124', borderRadius: 3 }} /></div>
                  <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 5 }}>
                    {Array.from({ length: 44 }).map((_, i) => { const h = 6 + Math.abs(Math.sin(f / 3 + i * 0.7) * Math.sin(i / 6)) * 58 * Math.exp(-Math.pow((i - 22) / 14, 2)); return <div key={i} style={{ width: 5, height: h, borderRadius: 3, background: C[0] }} />; })}
                  </div>
                  <div style={{ width: 54, height: 54, borderRadius: 30, background: C[0], display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Icon g="send" size={28} color="#fff" stroke={2.6} /></div>
                </div>
              </div>
            )}
            {image > 0.01 && (
              <div style={{ position: 'absolute', left: '50%', top: '50%', width: 360, height: 400, marginLeft: -180, marginTop: -200, borderRadius: 34, overflow: 'hidden',
                transform: `perspective(1200px) rotateY(${(1 - image) * -60}deg) scale(${0.6 + image * 0.4})`, boxShadow: '0 30px 80px rgba(0,0,0,.25)' }}>
                <div style={{ width: '100%', height: '100%', background: `linear-gradient(180deg, #0b1d2a, #133f3a 55%, #0a1716), radial-gradient(60% 30% at 50% 30%, ${alpha('#36f0a8', 0.9)}, transparent)`, backgroundBlendMode: 'screen' }} />
                <div style={{ position: 'absolute', left: 0, right: 0, top: '22%', height: '30%', background: `radial-gradient(70% 50% at ${50 + Math.sin(f / 9) * 10}% 50%, rgba(80,255,170,.65), transparent)`, filter: 'blur(10px)' }} />
                <svg viewBox="0 0 100 40" preserveAspectRatio="none" style={{ position: 'absolute', bottom: 0, width: '100%', height: '40%' }}><path d="M0 40 V22 L8 10 L12 22 L20 6 L26 24 L34 14 L40 26 L50 12 L58 28 L66 16 L74 28 L82 8 L90 26 L100 18 V40Z" fill="#06100f" /></svg>
              </div>
            )}
          </div>
        </Center>
      )}
      {phone > 0 && (
        <Center style={{ opacity: phone }}>
          <Phone w={300} h={620} style={{ transform: `translateY(${(1 - phone) * 200}px)` }}>
            <div style={{ position: 'absolute', top: 60, left: 0, right: 0, textAlign: 'center' }}><Wordmark size={34} /></div>
            <div style={{ position: 'absolute', top: 120, left: 22, right: 22, height: 220, borderRadius: 22, background: 'linear-gradient(180deg, #0b1d2a, #1b6050)', transform: `translateY(${-io(f, b(10.75), b(12), 0, 60)}px)` }} />
            {[0, 1, 2, 3, 4, 5].map((i) => <div key={i} style={{ position: 'absolute', top: 360 + i * 30 - io(f, b(10.75), b(12), 0, 60), left: 22, width: `${80 - (i % 3) * 15}%`, height: 12, borderRadius: 6, background: '#e8eaed' }} />)}
          </Phone>
        </Center>
      )}
    </div>
  );
};

// ── 12. VOICE AGENT: talk-to-your-inbox story in soft lavender light ──
export const VoiceAgent: React.FC = () => {
  const f = useCurrentFrame();
  const sp = useSpring();
  const intro = io(f, 0, b(2), 0, 1);
  const hello = io(f, b(2), b(2.75), 0, 1);
  const helloOut = io(f, b(4), b(4.5), 0, 1);
  const ph = sp(f, b(4.25), 16, 150);
  const status = f >= b(7) && f < b(9.5);
  const statusIdx = f < b(8.25) ? 0 : 1;
  const answer = f >= b(9.5);
  const conf = sp(f, b(11.5), 16, 150);
  const lav = mix(C[0], 0.7);
  const shimmer = (f * 18) % 600;
  return (
    <div style={{ position: 'absolute', inset: 0, background: '#fff', color: '#1f1f1f' }}>
      {/* soft lavender wash */}
      <div style={{ position: 'absolute', inset: 0, background: `radial-gradient(70% 60% at 60% 70%, ${alpha(C[0], 0.16)}, transparent), radial-gradient(50% 40% at 30% 80%, ${alpha(C[1], 0.1)}, transparent)` }} />
      {/* intro: phone bottom with glowing record controls */}
      {intro < 1.01 && f < b(2.25) && (
        <Center style={{ opacity: io(f, b(1.75), b(2.25), 1, 0) }}>
          <Phone w={420} h={500} style={{ transform: `translateY(${180 - intro * 120}px)` }}>
            <div style={{ position: 'absolute', inset: 0, background: `linear-gradient(180deg, #fff 30%, ${mix(C[1], 0.5)} 85%, ${C[1]})` }} />
            <div style={{ position: 'absolute', bottom: 90, left: 0, right: 0, display: 'flex', justifyContent: 'center', gap: 22 }}>
              {(['mic', 'camera', 'grid'] as Glyph[]).map((g) => <div key={g} style={{ width: 70, height: 70, borderRadius: 40, background: 'rgba(255,255,255,.9)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Icon g={g} size={30} color="#333" /></div>)}
            </div>
          </Phone>
        </Center>
      )}
      {/* "Hi user, start talking to Mail" */}
      {hello > 0 && helloOut < 1 && (
        <Center style={{ flexDirection: 'column', gap: 18, opacity: hello * (1 - helloOut), filter: `blur(${(1 - hello) * 10}px)` }}>
          <div style={{ fontSize: 58, textAlign: 'center', lineHeight: 1.15, color: C[0] }}>Hi {reel.user},<br /><span style={{ color: '#1f1f1f' }}>start talking to {reel.copy.mailApp}</span></div>
          <div style={{ fontSize: 24, color: '#80868b' }}>— Listening</div>
        </Center>
      )}
      {/* phone conversation */}
      {helloOut > 0 && (
        <Center>
          <div style={{ position: 'relative', transform: `translateY(${(1 - ph) * 300}px)` }}>
            <Phone w={360} h={620}>
              <div style={{ position: 'absolute', inset: 0, background: `linear-gradient(180deg, #fff 25%, ${lav} 100%)` }} />
              <div style={{ position: 'absolute', bottom: 40, left: 0, right: 0, display: 'flex', justifyContent: 'center', gap: 20 }}>
                <div style={{ width: 64, height: 64, borderRadius: 40, background: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Icon g="mic" size={28} color="#333" /></div>
                <div style={{ width: 64, height: 64, borderRadius: 40, background: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Icon g="x" size={28} color={C[1]} /></div>
              </div>
            </Phone>
            {/* question bubble */}
            {f < b(7) && (
              <div style={{ position: 'absolute', left: 230, top: 170, padding: '18px 24px', borderRadius: 24, background: '#fff', boxShadow: '0 10px 30px rgba(0,0,0,.1)', fontSize: 22, whiteSpace: 'nowrap' }}>
                {typed(reel.copy.question, f, b(5), 1.2)}
              </div>
            )}
            {status && (
              <div style={{ position: 'absolute', left: '50%', top: 260, transform: 'translateX(-50%)', padding: '20px 32px', borderRadius: 40, background: '#fff', boxShadow: '0 10px 40px rgba(60,64,140,.15)', fontSize: 24, display: 'flex', gap: 12, alignItems: 'center', whiteSpace: 'nowrap',
                backgroundImage: `linear-gradient(100deg, transparent ${shimmer - 120}px, ${alpha(C[0], 0.12)} ${shimmer}px, transparent ${shimmer + 120}px)` }}>
                <Icon g="search" size={24} color={C[0]} /><span style={{ color: C[0] }}>{reel.copy.status[statusIdx]}</span>
              </div>
            )}
            {answer && (
              <div style={{ position: 'absolute', left: -170, top: 190, width: 700 }}>
                <div style={{ display: 'inline-flex', gap: 10, alignItems: 'center', padding: '16px 22px', borderRadius: 22, background: '#fff', boxShadow: '0 10px 30px rgba(0,0,0,.08)', fontSize: 22 }}>
                  <Icon g="sparkle" size={20} color={C[0]} fill />{typed(reel.copy.answer, f, b(9.75), 1.5)}
                </div>
                <div style={{ marginTop: 16, marginLeft: 60, width: 520, padding: 22, borderRadius: 22, background: '#fff', boxShadow: '0 16px 40px rgba(60,64,140,.16)', opacity: conf, transform: `translateY(${(1 - conf) * 40}px)`, display: 'flex', gap: 16, alignItems: 'center', fontSize: 20 }}>
                  <div style={{ width: 44, height: 44, borderRadius: 12, background: mix(C[1], 0.85), display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Icon g="mail" size={24} color={C[1]} /></div>
                  {reel.copy.confirmation}
                </div>
              </div>
            )}
          </div>
        </Center>
      )}
    </div>
  );
};

// ── 13. ICON OUTRO: one app icon per beat, each morphing out of the last, landing on the brand ──
const OUTRO: { g: Glyph; c: number }[] = [
  { g: 'phone', c: 3 }, { g: 'chat', c: 3 }, { g: 'mail', c: 1 }, { g: 'tri', c: 2 }, { g: 'doc', c: 0 },
  { g: 'image', c: 3 }, { g: 'play', c: 0 }, { g: 'wallet', c: 1 }, { g: 'pin', c: 2 }, { g: 'music', c: 0 },
];
export const IconOutro: React.FC = () => {
  const f = useCurrentFrame();
  const sp = useSpring();
  const i = Math.floor(f / b(1));
  const lf = f - i * b(1);
  const final = i >= OUTRO.length;
  const p = sp(lf, 0, 12, 190);
  const first = i === 0;
  return (
    <div style={{ position: 'absolute', inset: 0, background: first ? `linear-gradient(180deg, ${mix(C[0], 0.5)}, ${C[3]})` : '#fff', transition: 'none' }}>
      <Center>
        {!final ? (
          <div style={{ transform: `scale(${(first ? 4 - p * 1.2 : 0.7 + p * 0.3)})`, filter: `blur(${(1 - p) * 8}px)` }}>
            <Icon g={OUTRO[i].g} size={170} color={first ? '#fff' : C[OUTRO[i].c]} stroke={first ? 3 : 2.6} />
          </div>
        ) : (
          <div style={{ transform: `scale(${0.85 + sp(lf, 0, 14, 120) * 0.15})` }}>
            {reel.brand.logo ? <Img src={staticFile(reel.brand.logo)} style={{ height: 120 }} /> : (
              <div style={{ width: 120, height: 120, borderRadius: '50%', background: conic(-40), WebkitMask: 'radial-gradient(farthest-side, transparent calc(100% - 26px), #000 calc(100% - 25px))', mask: 'radial-gradient(farthest-side, transparent calc(100% - 26px), #000 calc(100% - 25px))' }} />
            )}
          </div>
        )}
      </Center>
    </div>
  );
};
