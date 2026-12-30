# BongSynth

BongSynth is GhettoMachine's instrument-track synth as a browser instrument, by BongSoft, provided by BongTech, part of
BongCult. The DSP in `dsp/` is copied unchanged from GhettoMachine `app/dsp` (see `firmware-engine.json`)
and compiled to WebAssembly with a small bridge (`bridge.c`) that plays one instrument track.

Signal path, in blocks of 32 samples at 44.1 kHz, as on the FM-1:
keys or sequencer → oscillators → voice shaper, drive and filter (voice shaper PRE/POST) → amplitude → dry stereo
level/pan → master volume. The browser engine has no Color insert, reverb, or delay returns.

## Play

    python3 -m http.server 4190 --bind 127.0.0.1 --directory web

then open http://127.0.0.1:4190. Serve it over HTTPS away from localhost; `file://` will not work.

- **SOUND:** 240 factory sounds in eleven banks, MONO / POLY, and the firmware's pages of four knobs: OSC, TONE, FILTER,
  AMP ENV, FILTER ENV, MORE, VOICE, OSC 2, SHAPER, MOD ENV, LFO 2, MACRO.
- **MATRIX:** the six mod-matrix slots (source, destination, amount).
- **SEQUENCE:** 16 steps with note, accent and slide (slides hold into the next note and glide, as a 303), five
  phrases, a generator and transpose.
- **MIX:** track LFO 1, dry pan and master volume.
- **Keys:** the on-screen keyboard, or `A`–`K` / `W E T Y U` on a computer keyboard, `Z` / `X` for octaves, Shift for
  louder, Space to play / stop, Esc to silence.
- State saves in the browser only. Sounds can be shared as `.txt` from the ☰ menu. Older files keep their voice parameters but ignore their obsolete `COLOR` setting.

## Build

Needs Emscripten (or `EMCC`) and Python 3: `./build.sh` generates the original BongSynth oscillator tables and writes `web/bongsynth.wasm`.

## Licence

GPL-3.0-only (see `LICENSE`). The original BongSynth voice core is built from `dsp/bongsynth_voice.h`. Unlinked legacy reference sources retain their respective licences. Toolchain licences
for the WASM runtime are in `web/licenses/`.

`firmware-engine.json` records the FM-1 snapshot and file hashes for the
shared synth. The web bridge and controls are maintained here.
