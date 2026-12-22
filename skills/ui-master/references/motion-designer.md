# Claude Motion Designer toolkit (video, demos and audio-synced motion)

Source: https://novitckii.com/resources/claude-motion-designer/ (Artem Novitckii, 10 Dec 2026). Five open-source tools that make Claude a motion designer. Read this file when the job is a video, a product demo, an intro film, or motion synced to audio or speech; ordinary interface and website motion doesn't need it. Put the tools you use in the Library picks table. Nothing here is installed by default: check `ls ~/.claude/skills` first, and install only what the job needs.

Needs: Claude Code; Node 22+ (cinetic, motionmaxxing); Bun 1.1+ (reanimate); ffmpeg 6+ (cinetic, motionmaxxing); Google Chrome (motionmaxxing); Python + pip (librosa, WhisperX).

| Tool | Kind, licence | Use it when | Install |
|---|---|---|---|
| **cinetic** (Leonxlnx/cinetic) | Skill, MIT. Directs launch films, teasers and UI walkthroughs in Remotion; 192-piece motion library | A product film, teaser or walkthrough video. Example: "Make a 30-second launch film for <product>." | `npx skills add Leonxlnx/cinetic -g -a claude-code -y` (or `/plugin marketplace add Leonxlnx/cinetic` then `/plugin install cinetic@cinetic`) |
| **reanimate** (NiazMorshed2007/reanimate) | Skill, MIT. Records an animation (site, mp4, gif, Lottie), rebuilds it, films the rebuild and compares, 2 to 5 rounds | Cloning a reference animation or hero entrance into a component. Example: `/reanimate the hero entrance on <url>, into components/Hero.tsx`. Say "match it exactly" for pixel-level fidelity (at most 2% mean mismatch). Also a good way to prove our own entrance animations: record, compare, fix | `npx skills add NiazMorshed2007/reanimate -g -a claude-code` |
| **motionmaxxing** (Tejashmakwana/motionmaxxing) | Skill, Apache-2.0, early release. Timing from 53 measured motion moments, 12 named eases (softLand, snapSettle...), gates, can rate and repair a draft | Choosing durations and eases, and reviewing a draft animation or video for timing. Example: `/motionmaxxing rate and repair draft.mp4 + index.html, run gates, fix`. Bundles GSAP (not open source) | `git clone https://github.com/Tejashmakwana/motionmaxxing ~/.claude/skills/motionmaxxing && bash ~/.claude/skills/motionmaxxing/install.sh` |
| **librosa** | Python library, ISC | Cutting video or motion to music: `librosa.beat.beat_track` gives tempo and beat times; save to `beats.json` and land cuts on beats | `pip install librosa` (1.0.1 needs Python 3.12+) |
| **WhisperX** | Python tool, BSD-2 | Word-level timestamps for captions and voiceover sync (1 to 4 word captions to `captions.json` / `.srt`). Numbers like "2014." get no timing | `pip install whisperx` (Python 3.10 to 3.13); CPU: `whisperx audio.wav --compute_type int8 --device cpu` |

## Chain for a full motion piece (the page calls it untested end to end)
1. librosa: beats to `beats.json`. 2. WhisperX: words to `words.json`. 3. reanimate: a reference hero entrance. 4. cinetic: build with hard cuts on beats and short captions. 5. motionmaxxing: rate the preview and fix timing before the final render. Ask for the story and beat list first; sessions run 30 to 90 minutes.

## How this plugs into ui-master
- Step 5 (make it alive): take timing and easing from motionmaxxing's named eases where installed; otherwise from `motion.md`. Say which.
- Step 6 (test): for a signature entrance, film it and compare against the reference with reanimate where a reference exists.
- Landing pages and product videos: cinetic is the first choice for any video asset; Remotion licence is free for individuals and companies up to 3 people.
- Credits: repos by Leonxlnx, Niaz Morshed, Tejas Makwana, the librosa team and Max Bain. Add to `CREDITS.md`.
