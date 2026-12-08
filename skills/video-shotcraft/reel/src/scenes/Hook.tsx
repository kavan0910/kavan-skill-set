import React from 'react';
import { AbsoluteFill, OffthreadVideo, staticFile, useCurrentFrame } from 'remotion';
import { fill, reel } from '../config';
import { io, SERIF } from '../lib';

/**
 * 0–3s: the human hook. Full-bleed 9:16 selfie, a centered two-line serif caption
 * over the face/cap. It's a still, intimate beat: no motion graphics. The contrast with the
 * slick reel that follows IS the joke/pitch. Caption is on from frame 0 (must read before scroll).
 */
export const Hook: React.FC = () => {
  const f = useCurrentFrame();
  const push = io(f, 0, 92, 1.0, 1.035);
  return (
    <AbsoluteFill style={{ background: '#0d3b2c' }}>
      {reel.hook.video ? (
        <OffthreadVideo src={staticFile(reel.hook.video)} style={{ width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${push})` }} />
      ) : (
        <AbsoluteFill style={{ transform: `scale(${push})`, background: 'radial-gradient(120% 70% at 50% 35%, #1f6b4f 0%, #0e3d2d 55%, #07261c 100%)' }}>
          {/* placeholder silhouette: replace with your selfie clip (reel.hook.video) */}
          <div style={{ position: 'absolute', left: '50%', top: '18%', width: 640, height: 300, marginLeft: -320, borderRadius: '320px 320px 60px 60px', background: '#121826' }} />
          <div style={{ position: 'absolute', left: '50%', top: '33%', width: 760, height: 90, marginLeft: -380, borderRadius: 400, background: '#0f1420' }} />
          <div style={{ position: 'absolute', left: '50%', top: '38%', width: 420, height: 520, marginLeft: -210, borderRadius: '45% 45% 40% 40%', background: '#5b3a2b' }} />
          <div style={{ position: 'absolute', left: '50%', top: '62%', width: 1000, height: 900, marginLeft: -500, borderRadius: '50% 50% 0 0', background: '#d9dccf' }} />
        </AbsoluteFill>
      )}
      <AbsoluteFill style={{ alignItems: 'center', top: '-9%', justifyContent: 'center' }}>
        <div style={{ fontFamily: SERIF, color: '#fff', fontSize: 66, lineHeight: 1.12, textAlign: 'center', textShadow: '0 2px 14px rgba(0,0,0,.45)', letterSpacing: 0.2 }}>
          {reel.hook.caption.map((l) => <div key={l}>{fill(l)}</div>)}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
