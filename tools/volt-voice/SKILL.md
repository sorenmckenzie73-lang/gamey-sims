---
name: volt-voice
description: Makes voice-overs with the owner's own voice generator, Volt Voice - twelve original voices, eight moods, captions included, no credits or fees. Use for any narration, character voice, dialogue or game line, for videos, Shorts, games or websites.
---

# Volt Voice

Our own voice-over generator. It runs here, on any computer with Node, and in any web page. No account, no key, no credits, no limit on length.

**Volt is the channel's voice.** Use `volt` for The Science Codex and Gamey Sims unless the owner names somebody else. Don't change his pitch or speed unless asked.

## Set up once per machine (a minute or two)
```
cp -r <this folder> ~/volt-voice && cd ~/volt-voice     # the skill folder may be read-only
node setup.mjs --ears                                   # must end with VOLT VOICE READY
```
It fetches the speaking model from GitHub and the pronunciation data from npm, and checks the model arrived whole. `--ears` adds the listener from GitHub that checks every line. If GitHub isn't reachable, leave it off and don't use `--check`. ffmpeg is needed for MP3; without it you get WAV.

## Use it
```
node say.mjs "Welcome back!" hello.mp3 --voice volt --mood host --check
node say.mjs --file script.txt show.mp3 --srt show.srt --check
node say.mjs --lines lines.json folder/ --check          # one file per line
node say.mjs --list                                      # voices and moods
node say.mjs --words "Ouagadougou, 1066"                 # how it will be said, without making sound
```
`lines.json` is `[{"id":"q1","text":"What's the capital of Peru?","voice":"volt","mood":"tease"}]`. One call for many lines is far quicker than one call each, because the model loads once.
Other settings: `--speed 0.7-1.4`, `--energy 0.4-1.7` (how lively), `--pitch -4..4` (half steps), `--pauses 0.5-2`, `--rate 192k`, `--json words.json` (time of every word, for captions or lip sync), `--no-air` (quicker, slightly less sparkle).

## He must never stick
Until 29 December 2026 the engine put its pauses in the quietest spots it could find, and some were in the middle of a word ("has h...it"). The model now says exactly when it reaches each full stop and comma, and pauses go only there. Keep it that way: never add a pause by looking for quiet spots, never cut or stretch a finished line, and run `node setup.mjs` at the start of a job, because it brings the newest engine from the website. `--times` keeps a .json of when each word is said, for captions and mouths.

## Voices
| Voice | Good for |
|---|---|
| volt | the channel's own voice: host, science, how-to |
| nova | host, adverts, energy |
| rex | trailers, big reveals |
| dash | countdowns, quick-fire |
| pearl | British, grand, dry jokes |
| winston | British, history, museums |
| luna | bedtime, calm |
| zip | children's games |
| juno | facts, documentaries |
| otis | stories, easy-going |
| maple | lessons, help |
| flint | pirates, villains |

Moods: `own` natural · `host` · `win` · `oops` · `tease` · `tense` · `calm` · `quick`.

## Writing for it
- Write the way people talk: short sentences, contractions, one idea in each. Full stops are where it breathes.
- `[0.8]` is a silence of 0.8 seconds. `*this*` leans on a word. A line starting `Nova: ` is said by Nova, so a whole conversation is one file.
- Numbers, money, dates, units and kings are read out properly. No need to spell them.
- An unusual name comes out wrong? Look with `--words`, then pass `--dict mine.json`: `{"Negril":"neh grill"}`. Real words that sound right work best.
- Mood does more than exclamation marks. Change it between lines, not on every line.

## Before you hand it over
1. Use `--check`. It writes down what it hears and compares by sound. `.93` and up is good. Under `.85` it lists the line: reword it or fix the name.
2. Join lines with 0.25 to 0.45 seconds between them. Never cut a file at a guessed time, use its real length. If a recording from before 29 December 2026 is used again, record it again first.
3. Music sits about 18 dB under the voice.
4. A machine can't hear charm. Say that a person should listen before it's published.

## In a web page or a game
Copy `engine/`, plus the files `setup.mjs` fetched, as `references/web.md` says. Finished voice files are lighter for a game than shipping the generator: make the lines here and ship the MP3s.

## Rules
- These voices are ours, made by mixing licensed ones and tuning them. Never tune one to sound like a real person, and don't copy anybody's voice without their written permission.
- On YouTube and TikTok, follow the current rule on labelling AI voices. If anybody asks, it's made with AI tools.
- Keep `references/licences.md` with any copy you give away.
