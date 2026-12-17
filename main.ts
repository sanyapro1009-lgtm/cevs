//% color=#5B7BD5 icon="♫" block="Dual Melody"
namespace dualMelody {
    let bassPattern = "C2 D2 E2 G2";
    let bpm = 120;
    let bassVolume = 75;

    const noteNames = ["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"];

    function noteToFrequency(note: string): number {
        note = note.trim();
        if (note == "" || note == "-" || note.toUpperCase() == "R") return 0;
        let name = note.charAt(0).toUpperCase();
        let pos = 1;
        if (note.charAt(1) == "#" || note.charAt(1) == "b") {
            name += note.charAt(1);
            pos = 2;
        }
        let octave = parseInt(note.substr(pos));
        if (isNaN(octave)) octave = 2;
        let idx = -1;
        for (let i = 0; i < noteNames.length; i++) {
            if (noteNames[i] == name) idx = i;
        }
        if (idx < 0 && name.length == 2 && name.charAt(1) == "b") {
            if (name.charAt(0) == "D") idx = 1;
            else if (name.charAt(0) == "E") idx = 3;
            else if (name.charAt(0) == "G") idx = 6;
            else if (name.charAt(0) == "A") idx = 8;
            else if (name.charAt(0) == "B") idx = 10;
        }
        if (idx < 0) return 0;
        let midi = (octave + 1) * 12 + idx;
        return 440 * Math.pow(2, (midi - 69) / 12);
    }

    /**
     * Bass-guitar phrase editor. Enter notes such as E1 A1 D2 G2.
     * The V2 plucked voice uses a decaying triangle-wave sound effect.
     */
    //% block="set bass guitar phrase to $phrase"
    //% phrase.defl="E1 A1 D2 G2"
    //% blockId=dual_melody_bass_phrase
    export function setBassPhrase(phrase: string): void {
        bassPattern = phrase;
    }

    /**
     * Set bass guitar tempo.
     */
    //% block="set bass guitar tempo to $value BPM"
    //% value.min=40 value.max=200 value.defl=120
    //% blockId=dual_melody_bass_tempo
    export function setBassTempo(value: number): void {
        bpm = Math.max(40, Math.min(200, value));
    }

    /**
     * Set bass guitar volume from 0 to 100.
     */
    //% block="set bass guitar volume to $value %"
    //% value.min=0 value.max=100 value.defl=75
    //% blockId=dual_melody_bass_volume
    export function setBassVolume(value: number): void {
        bassVolume = Math.max(0, Math.min(100, value));
    }

    /**
     * Play the bass phrase with a short plucked/decaying tone.
     */
    //% block="play bass guitar"
    //% blockId=dual_melody_play_bass_guitar
    export function playBassGuitar(): void {
        let notes = bassPattern.split(" ");
        let beat = 60000 / bpm;
        for (let i = 0; i < notes.length; i++) {
            let token = notes[i].trim();
            if (token == "") continue;
            let divider = 1;
            let colon = token.indexOf(":");
            if (colon >= 0) {
                let d = parseInt(token.substr(colon + 1));
                if (!isNaN(d) && d > 0) divider = d;
                token = token.substr(0, colon);
            }
            let duration = Math.max(50, beat * 4 / divider);
            let frequency = noteToFrequency(token);
            if (frequency <= 0) {
                basic.pause(duration);
            } else {
                // A fast-decaying triangle sound is a plucked-bass approximation,
                // not a sampled or physically modelled bass guitar.
                let peak = Math.round(bassVolume);
                let effect = music.createSoundEffect(
                    WaveShape.Triangle,
                    Math.round(frequency),
                    Math.round(frequency * 0.92),
                    peak,
                    0,
                    Math.min(500, Math.max(60, duration * 0.85)),
                    SoundExpressionEffect.None
                );
                music.playSoundEffect(effect, music.PlaybackMode.UntilDone);
                if (duration > 60) basic.pause(Math.max(0, duration - Math.min(500, Math.max(60, duration * 0.85))));
            }
        }
    }

    /**
     * Stop the current sound.
     */
    //% block="stop bass guitar"
    //% blockId=dual_melody_stop_bass_guitar
    export function stopBassGuitar(): void {
        music.stopAllSounds();
    }
}
