# Hire-Me Motion Reel (vertical brand-motion showcase)

The target outcome when the user asks for "a video like that reel", "a hire-me reel",
"a motion-design reel for <company>", or "an Instagram reel showing off editing".

Reference studied: a 53s Instagram reel (1.7M likes) by a video editor pitching a big tech
company. It opens on a 3s selfie with the caption *"<Company> will you hire me your video
editor?"*, then plays a polished 16:9 product-motion piece about that company's AI products,
letterboxed inside the 9:16 frame. Everything below is measured from that file
(scene detection, 2fps contact sheets, librosa beat tracking).

Ready-made implementation: **`reel/`** (Remotion project; the only file to edit is `reel/src/config.ts`).

---

## 1. Why it works (keep these, whatever the brand)

1. **Human hook → slick payoff.** 3s raw selfie with a direct-address question. No motion
   graphics in the hook. The contrast between the casual hook and the polished reel is the pitch.
2. **Morph, don't cut.** Inside a section the next shape grows *out of* the previous one:
   light streak → pill outline → prompt bar; giant arc → logo → ring → dots → gradient hill;
   pill → "Create" button → clock widget → checklist → widget row; pill → smear → dot
   column → dock. Hard cuts only happen between sections, and always on a downbeat.
3. **One hero per beat.** A single centred object on a near-empty field. Density only spikes
   twice (icon-tile wall, UI constellation) and those moments are short (≤3 beats).
4. **Light/dark alternation** keeps a 50s piece from flattening:
   black → white → white tiles → black → black → colour-pop → black → deep teal → white → lavender-white → white.
5. **Brand colour as light.** The brand's 4 hues show up as glow (conic under-glow behind
   pills/inputs), as gradient fills (ring, hill, tiles), and as single dots. Never as flat UI chrome.
6. **Product truth, abstracted.** Real product moments (prompt bar, AI search chip + cursor
   click, voice waveform, assistant answering from the inbox, "crafting itinerary…" progress)
   rebuilt as clean, data-light vector UI. No screenshots, no clutter.
7. **Ending = icon run → brand hold.** One app icon per beat, each born from the last, landing
   on the brand mark held ≥1s.

## 2. Format

| Item | Value |
|---|---|
| Canvas | 1080×1920 @30fps, ~53s |
| Hook | 0–3.07s full-bleed 9:16 selfie, centred 2-line serif caption (white, soft shadow) at ~40% height |
| Stage | 16:9 band (1080×608) centred vertically, black bars; scenes authored on a 1920×1080 virtual canvas |
| Type | Geometric sans (Google Sans / SF Pro / Inter) for UI; serif only in the hook caption |
| Motion curve | "Emphasized": `cubic-bezier(0.2,0,0,1)` for moves; springs (damping 12–18, stiffness 140–220) for pops/morphs |
| Music | Enters at the first cut (3.07s); reference ≈112 BPM electronic; beat = 16.07f |
| Cut accuracy | Section cuts within ±1f of a beat; internal morphs on beats or 8ths |

## 3. Beat sheet (beats counted from the drop at 3.07s; 1 beat ≈ 0.536s)

| Beats | Ref time | Section | What happens | Bg |
|---|---|---|---|---|
| — | 0–3.07 | **Hook** | Selfie, caption on from frame 0, slow 3% push | footage |
| 0–8 | 3.1–7.4 | **Glow prompt** | Colour bloom sweeps along bottom edge → thin light streak slides in → wraps into pill outline (stroke draw) → dark pill with "＋ Ask anything" + rotating rainbow under-glow; comet tail rides the top edge | black |
| 8–17 | 7.4–12.3 | **Brand ring** | Giant gradient arc zooms out ×9→1 with blur → resolves to logo/wordmark → back to a spinning ring → ring emits 7 dots → dots line up bouncing while a huge gradient hill rises from the bottom; hill hues rotate every beat | white |
| 17–20 | 12.3–13.8 | **Icon wave** | Wall of glassy pastel icon tiles springs in as a diagonal wave, slight tilt, slow push-out | white |
| 20–25 | 13.8–16.4 | **Constellation** | Dark field of UI parts (icon buttons, chips, sliders, spinners) pops in by distance from centre; hero mic button morphs into a "Generating ●●●" pill; slow zoom + pan | black |
| 25–27 | 16.4–17.6 | **Sparkle** | Tiny gradient 4-point star breathes and spins: a palate cleanser | black |
| 27–31 | 17.6–19.7 | **Prompt phone** | Phone with greeting on pink halftone → camera pushes into the prompt bar → text types | near-black |
| 31–35 | 19.7–21.7 | **Colour pop** | One media card; on every beat the background colour swaps and the card morphs aspect + content | sky / red / pink / lilac |
| 35–40 | 21.7–24.3 | **Widget morph** | On a faint grid: glass pill → "Create" button → round clock → "Packing list" checklist ticking → row of widgets slides up | black |
| 40–44 | 24.3–26.4 | **Pill → dots** | Accent pill appears → smears sideways with speed blur → splits into a vertical dot column → dots fold into a 4-up dock | deep teal |
| 44–52 | 26.4–30.9 | **Device flow** | Glass dock with "Ask …" bar → notification drops in → round watch card → carousel of phones with morphing blob + "Crafting your itinerary… 11%" → zoom out to tilted grid | deep teal |
| 52–64 | 30.9–37.2 | **Light search** | Search homepage → push into the AI chip; cursor clicks on the beat → "Hi <user>" card with glowing input → input becomes live voice waveform → image card flips in (3D) → phone shows result | white |
| 64–79 | 37.2–45.4 | **Voice agent** | Phone bottom with glowing controls → "Hi <user>, start talking to Mail — Listening" → spoken question types → shimmering status pills ("Reviewing your request…", "Scanning your inbox…") → answer types → confirmation card slides up | lavender-white |
| 79–93.5 | 45.4–53.2 | **Icon outro** | First icon huge + blurred on a gradient, then one coloured app glyph per beat morphs from the last (phone, chat, mail, drive-ish, doc, image, play, wallet, pin, music) → brand mark holds ~2s | white |

## 4. Workflow when the user asks for one

1. **Collect inputs**. Ask only for what's missing, in one message:
   - target company / brand (name, 4 hues, optional logo file);
   - hook clip (their 3s selfie, 9:16) and caption wording (default `"{brand} will you hire me / your video editor?"`);
   - which of the brand's products/features should appear (maps onto the UI moments: prompt, AI search, voice assistant, widgets, device, mail…);
   - music (their track, or pick from `assets/audio/bgm/`; electronic/house around 105–125 BPM fits).
   If they say "just make it", use sensible defaults and keep going.
2. **Set up**: `cd reel && npm install`. Drop media into `reel/public/` (gitignored).
3. **Edit `reel/src/config.ts`**: brand, colours, copy (rename to the company's real product
   language), hook clip, pop images, music.
4. **Measure the music** (never guess the BPM): run librosa beat tracking, then fit the phase by
   maximising onset strength over a beat grid; put `bpm` and `offset` (seconds into the file of
   the beat that should hit the first cut) into config. See `music-beat-sync.md`.
   Tested example: `house-vibez.mp3` → `bpm: 123.05, offset: 5.92` (cut error median 0.4f).
   The whole timeline re-flows from `bpm`, so faster music = shorter reel.
5. **Adapt scenes**: add, remove or reorder sections in `reel/src/timeline.ts` (`SCENES`). Keep:
   the hook, at least one morph chain, light/dark alternation, the icon-run ending.
   Re-skin the UI moments to the target company's real products instead of the defaults.
6. **QA**: `npx remotion render src/index.ts HireMeReel out/draft.mp4 --scale=0.5`, then a
   2fps contact sheet of the band
   (`ffmpeg -i out/draft.mp4 -vf "fps=2,crop=540:304:0:328,scale=270:-1,tile=6x6" out/qa/sheet_%02d.jpg`)
   and check every tile against §5. Verify sync: scene-detect cuts vs librosa beats on the
   rendered audio, hard cuts ≤3f.
7. **Final**: `npx remotion render src/index.ts HireMeReel out/reel.mp4`. Deliver the mp4 and,
   if music is used, also a no-BGM version (set `bgm: null`).

## 5. Quality bar / checklist

- [ ] Hook caption readable in the first frame; no motion graphics over the selfie.
- [ ] Every section cut lands on a beat (±1f in code, ≤3f measured).
- [ ] Within sections, the next element visibly grows out of the previous one; no crossfades between unrelated layouts.
- [ ] No two overlapping heroes (e.g. ring still visible while the logo lands).
- [ ] No blank frames at section starts (tiles/elements are already visible on frame 0 of a cut).
- [ ] Typing finishes before the section ends (≈1f/char for prompts, 1–1.5f/char for answers).
- [ ] Light/dark alternation preserved; the 4 brand hues only appear as light/gradient/dots.
- [ ] Brand mark holds ≥1s at the end.
- [ ] Deterministic (no `Math.random`/`Date.now`). Use `rand(seed)` from `lib.tsx`.

## 6. Rights & honesty notes

- The template ships with a fictional brand ("Lumen") and original glyphs. When the user pitches a real
  company, they supply its logo and are responsible for using it in a fan or pitch piece; don't
  claim the reel is official.
- Don't copy the reference creator's footage or frames into the project; recreate the *grammar*.
