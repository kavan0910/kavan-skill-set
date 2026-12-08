import React from 'react';
import { AbsoluteFill, Audio, Sequence, staticFile } from 'remotion';
import { reel } from './config';
import { CutIn, StageBand } from './lib';
import { beatF, MUSIC_START, SCENES, SceneId, TOTAL } from './timeline';
import { Hook } from './scenes/Hook';
import { BrandRing, GlowPrompt, IconWave } from './scenes/Opening';
import { ColorPop, Constellation, PromptPhone, Sparkle, WidgetMorph } from './scenes/Middle';
import { DeviceFlow, PillDots } from './scenes/Devices';
import { IconOutro, LightSearch, VoiceAgent } from './scenes/Light';

const MAP: Record<SceneId, React.FC> = {
  'glow-prompt': GlowPrompt, 'brand-ring': BrandRing, 'icon-wave': IconWave, constellation: Constellation,
  sparkle: Sparkle, 'prompt-phone': PromptPhone, 'color-pop': ColorPop, 'widget-morph': WidgetMorph,
  'pill-dots': PillDots, 'device-flow': DeviceFlow, 'light-search': LightSearch, 'voice-agent': VoiceAgent, 'icon-outro': IconOutro,
};
// sections that hard-cut in on the downbeat get the entrance punch; morph-continuations don't
const PUNCH = new Set<SceneId>(['glow-prompt', 'constellation', 'color-pop', 'widget-morph', 'device-flow', 'light-search', 'voice-agent']);

export const Reel: React.FC = () => (
  <AbsoluteFill style={{ background: '#000' }}>
    <Sequence durationInFrames={MUSIC_START}><Hook /></Sequence>
    {SCENES.map((s) => {
      const C = MAP[s.id];
      const from = beatF(s.from);
      return (
        <Sequence key={s.id} from={from} durationInFrames={beatF(s.to) - from} name={s.id}>
          <StageBand>{PUNCH.has(s.id) ? <CutIn><C /></CutIn> : <C />}</StageBand>
        </Sequence>
      );
    })}
    {reel.music.bgm && (
      <Sequence from={MUSIC_START} durationInFrames={TOTAL - MUSIC_START}>
        <Audio src={staticFile(reel.music.bgm)} startFrom={Math.round(reel.music.offset * 30)} volume={(f) => reel.music.volume * Math.min(1, (TOTAL - MUSIC_START - f) / 20)} />
      </Sequence>
    )}
  </AbsoluteFill>
);
