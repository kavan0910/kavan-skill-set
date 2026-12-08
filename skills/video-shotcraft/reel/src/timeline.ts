import { reel } from './config';

export const FPS = 30;
export const BEAT = (FPS * 60) / reel.music.bpm; // ≈16.07f @112 BPM
export const MUSIC_START = Math.round(reel.hook.seconds * FPS); // the drop: first cut after hook
export const beatF = (n: number) => Math.round(MUSIC_START + n * BEAT);

/**
 * Scene map measured from the reference reel (cut times → beats after the drop).
 * Every section change sits on a downbeat; internal morphs land on beats/8ths.
 */
export const SCENES = [
  { id: 'glow-prompt', from: 0, to: 8 },     // 3.1s  light bloom → streak → glowing prompt pill
  { id: 'brand-ring', from: 8, to: 17 },     // 7.4s  ring zoom → logo → ring → dots → gradient hill
  { id: 'icon-wave', from: 17, to: 20 },     // 12.3s glassy icon-tile grid wave
  { id: 'constellation', from: 20, to: 25 }, // 13.8s dark UI-component constellation
  { id: 'sparkle', from: 25, to: 27 },       // 16.4s 4-point sparkle breath
  { id: 'prompt-phone', from: 27, to: 31 },  // 17.6s phone greeting → push into typing prompt
  { id: 'color-pop', from: 31, to: 35 },     // 19.7s bg colour + card swap every beat
  { id: 'widget-morph', from: 35, to: 40 },  // 21.7s pill → Create → clock → list → widget row
  { id: 'pill-dots', from: 40, to: 44 },     // 24.3s teal pill stretch → dot column → dock
  { id: 'device-flow', from: 44, to: 52 },   // 26.4s glass dock → notification → watch → phone carousel
  { id: 'light-search', from: 52, to: 64 },  // 30.9s search page → AI chip click → glow input → voice → image
  { id: 'voice-agent', from: 64, to: 79 },   // 37.2s talk-to-mail agent: listen → status → answer → card
  { id: 'icon-outro', from: 79, to: 93.5 },  // 45.4s app-icon morph run → brand hold
] as const;

export type SceneId = (typeof SCENES)[number]['id'];
export const TOTAL = beatF(93.5);
