# Dual Melody v0.6 — Bass Guitar voice (micro:bit V2)

This is a separate bass-guitar-style voice for micro:bit V2. It uses MakeCode's
sound-effect API with a triangle waveform and a falling volume envelope to
approximate a plucked bass. It is not a sampled/real bass-guitar recording and
may sound different on the built-in speaker.

Blocks:
- set bass guitar phrase to `E1 A1 D2 G2`
- set bass guitar tempo to ... BPM
- set bass guitar volume to ... %
- play bass guitar
- stop bass guitar

Notes use scientific pitch notation (E1, A1, D2, G2). Use spaces between notes.
Optional duration suffixes: `:1` whole, `:2` half, `:4` quarter, `:8` eighth.
Example: `E1:4 A1:4 D2:4 G2:4`.

The phrase field is a text input, not a piano-roll grid. The MakeCode melody
editor's internal text representation is not a stable public interface for
custom instrument synthesis, so this build avoids pretending that its grid
editor is a dedicated bass-guitar keyboard.

Install by uploading main.ts, pxt.json and README.md to a public GitHub repo,
then add the repo URL in MakeCode > Extensions.

Experimental: this source has not been compiled or validated on a physical
micro:bit. Check MakeCode compile errors before relying on it. Bass frequencies
may be weak on a small built-in speaker; headphones or a suitable external
speaker are not recommended unless electrically compatible with the board.
