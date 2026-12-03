import fs from 'node:fs';
import path from 'node:path';
import {execFileSync} from 'node:child_process';

const AUDIO_DIR = path.resolve('public/audio');
const PROPS_PATH = path.resolve('render-props.json');

fs.mkdirSync(AUDIO_DIR, {recursive: true});

const SAMPLE_RATE = 44100;

/**
 * Write a stereo 16-bit PCM WAV file from Float32Array samples [-1, 1]
 */
function writeStereoWav(filePath, left, right) {
  const numFrames = left.length;
  const bytesPerSample = 2;
  const numChannels = 2;
  const dataSize = numFrames * numChannels * bytesPerSample;
  const buffer = Buffer.alloc(44 + dataSize);

  buffer.write('RIFF', 0);
  buffer.writeUInt32LE(36 + dataSize, 4);
  buffer.write('WAVE', 8);
  buffer.write('fmt ', 12);
  buffer.writeUInt32LE(16, 16);
  buffer.writeUInt16LE(1, 20); // PCM
  buffer.writeUInt16LE(numChannels, 22);
  buffer.writeUInt32LE(SAMPLE_RATE, 24);
  buffer.writeUInt32LE(SAMPLE_RATE * numChannels * bytesPerSample, 28);
  buffer.writeUInt16LE(numChannels * bytesPerSample, 32);
  buffer.writeUInt16LE(16, 34);
  buffer.write('data', 36);
  buffer.writeUInt32LE(dataSize, 40);

  let offset = 44;
  for (let i = 0; i < numFrames; i++) {
    const l = Math.max(-1, Math.min(1, left[i]));
    const r = Math.max(-1, Math.min(1, right[i]));
    buffer.writeInt16LE(Math.round(l * 32767), offset);
    buffer.writeInt16LE(Math.round(r * 32767), offset + 2);
    offset += 4;
  }

  fs.writeFileSync(filePath, buffer);
}

function wavToMp3(wavPath, mp3Path) {
  execFileSync(
    'ffmpeg',
    ['-y', '-i', wavPath, '-codec:a', 'libmp3lame', '-q:a', '3', mp3Path],
    {stdio: 'inherit'}
  );
  fs.unlinkSync(wavPath);
}

/**
 * Generate a warm, upbeat, copyright-free corporate/fintech lo-fi BGM (60s)
 * Progression: Cmaj7 -> Am7 -> Fmaj7 -> G6 at 105 BPM
 */
function generateDefaultBgm(outMp3) {
  const durationSec = 80;
  const totalSamples = SAMPLE_RATE * durationSec;
  const left = new Float32Array(totalSamples);
  const right = new Float32Array(totalSamples);

  const bpm = 105;
  const beatDur = 60 / bpm;
  const barDur = beatDur * 4;

  // Chord frequencies (Hz)
  const chords = [
    [261.63, 329.63, 392.0, 493.88], // Cmaj7
    [220.0, 261.63, 329.63, 392.0],  // Am7
    [174.61, 220.0, 261.63, 329.63], // Fmaj7
    [196.0, 246.94, 293.66, 329.63], // G6
  ];
  const bassNotes = [130.81, 110.0, 87.31, 98.0];

  // Deterministic pseudo-random for soft shaker texture
  let seed = 1337;
  const nextRand = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed / 2147483647) * 2 - 1;
  };

  for (let i = 0; i < totalSamples; i++) {
    const t = i / SAMPLE_RATE;
    const barIndex = Math.floor(t / barDur);
    const chordIdx = barIndex % chords.length;
    const barTime = t % barDur;
    const beatPos = (t % beatDur) / beatDur;
    const eighthPos = (t % (beatDur / 2)) / (beatDur / 2);

    const chord = chords[chordIdx];
    const bassFreq = bassNotes[chordIdx];

    // Warm electric piano pad with gentle bar swell
    const padEnv =
      Math.min(1, barTime / 0.12) * Math.exp(-barTime * 0.45) * 0.7 + 0.3;
    let padL = 0;
    let padR = 0;
    for (let n = 0; n < chord.length; n++) {
      const f = chord[n];
      const tone =
        Math.sin(2 * Math.PI * f * t) * 0.7 +
        Math.sin(2 * Math.PI * f * 2 * t) * 0.15;
      const pan = n % 2 === 0 ? 0.62 : 0.38;
      padL += tone * pan;
      padR += tone * (1 - pan);
    }
    padL = (padL / chord.length) * padEnv * 0.28;
    padR = (padR / chord.length) * padEnv * 0.28;

    // Gentle plucked arpeggio on eighth notes
    const arpIdx = Math.floor(t / (beatDur / 2)) % chord.length;
    const arpFreq = chord[arpIdx] * 2;
    const arpEnv = Math.exp(-eighthPos * 5.5);
    const arp = Math.sin(2 * Math.PI * arpFreq * t) * arpEnv * 0.11;

    // Warm sub-bass pulse on beats 1 and 3
    const beatInBar = Math.floor(barTime / beatDur);
    const bassEnv =
      beatInBar === 0 || beatInBar === 2 ? Math.exp(-beatPos * 3.8) : 0.15;
    const bass = Math.sin(2 * Math.PI * bassFreq * t) * bassEnv * 0.26;

    // Soft muted kick on beats 1 and 3
    let kick = 0;
    if ((beatInBar === 0 || beatInBar === 2) && beatPos < 0.22) {
      const kt = beatPos * beatDur;
      const kFreq = 120 * Math.exp(-kt * 28) + 45;
      kick = Math.sin(2 * Math.PI * kFreq * kt) * Math.exp(-kt * 22) * 0.28;
    }

    // Soft shaker on off-beats
    const shakerEnv = Math.exp(-eighthPos * 24);
    const shaker = nextRand() * shakerEnv * 0.025;

    left[i] = padL + arp * 0.6 + bass + kick + shaker;
    right[i] = padR + arp * 0.4 + bass + kick + shaker;
  }

  const tmpWav = path.join(AUDIO_DIR, '_tmp_bgm.wav');
  writeStereoWav(tmpWav, left, right);
  wavToMp3(tmpWav, outMp3);
}

/**
 * Generate subtle studio UI SFX: chime, alert, whoosh
 */
function generateSfx() {
  // 1. Pleasant success chime (C6 -> E6 -> G6)
  {
    const dur = 0.9;
    const n = Math.floor(SAMPLE_RATE * dur);
    const l = new Float32Array(n);
    const r = new Float32Array(n);
    const notes = [
      {f: 1046.5, start: 0},
      {f: 1318.5, start: 0.08},
      {f: 1568.0, start: 0.16},
    ];
    for (let i = 0; i < n; i++) {
      const t = i / SAMPLE_RATE;
      let v = 0;
      for (const note of notes) {
        if (t >= note.start) {
          const dt = t - note.start;
          v += Math.sin(2 * Math.PI * note.f * dt) * Math.exp(-dt * 6.5) * 0.35;
        }
      }
      l[i] = v;
      r[i] = v;
    }
    const wav = path.join(AUDIO_DIR, '_tmp_chime.wav');
    writeStereoWav(wav, l, r);
    wavToMp3(wav, path.join(AUDIO_DIR, 'sfx_chime.mp3'));
  }

  // 2. Soft double-beep alert (Over Budget / Saldo Kritis)
  {
    const dur = 0.65;
    const n = Math.floor(SAMPLE_RATE * dur);
    const l = new Float32Array(n);
    const r = new Float32Array(n);
    for (let i = 0; i < n; i++) {
      const t = i / SAMPLE_RATE;
      const pulse1 = t < 0.18 ? Math.sin(2 * Math.PI * 660 * t) * Math.exp(-t * 9) : 0;
      const pulse2 =
        t >= 0.22 && t < 0.55
          ? Math.sin(2 * Math.PI * 520 * (t - 0.22)) * Math.exp(-(t - 0.22) * 8)
          : 0;
      const v = (pulse1 + pulse2) * 0.4;
      l[i] = v;
      r[i] = v;
    }
    const wav = path.join(AUDIO_DIR, '_tmp_alert.wav');
    writeStereoWav(wav, l, r);
    wavToMp3(wav, path.join(AUDIO_DIR, 'sfx_alert.mp3'));
  }

  // 3. Soft transition whoosh
  {
    const dur = 0.45;
    const n = Math.floor(SAMPLE_RATE * dur);
    const l = new Float32Array(n);
    const r = new Float32Array(n);
    let seed = 42;
    let prev = 0;
    for (let i = 0; i < n; i++) {
      const t = i / SAMPLE_RATE;
      seed = (seed * 16807) % 2147483647;
      const white = (seed / 2147483647) * 2 - 1;
      // Simple low-pass filter sweep
      const env = Math.sin((t / dur) * Math.PI);
      prev = prev * 0.88 + white * 0.12;
      const v = prev * env * 0.55;
      l[i] = v;
      r[i] = v;
    }
    const wav = path.join(AUDIO_DIR, '_tmp_whoosh.wav');
    writeStereoWav(wav, l, r);
    wavToMp3(wav, path.join(AUDIO_DIR, 'sfx_whoosh.mp3'));
  }
}

function findFirstExisting(baseName, exts) {
  for (const ext of exts) {
    const candidate = path.join(AUDIO_DIR, `${baseName}.${ext}`);
    if (fs.existsSync(candidate)) {
      return candidate;
    }
  }
  return null;
}

// 1. Prepare User Voiceover if present
const voSource = findFirstExisting('vo_video1', ['mp3', 'wav', 'm4a', 'ogg', 'aac']);
let hasVoiceover = false;
if (voSource) {
  console.log(`Found user voiceover: ${voSource}`);
  const voOut = path.join(AUDIO_DIR, 'vo_video1_ready.mp3');
  // Clean vocal processing: highpass 85Hz + gentle noise reduction (afftdn) + loudness normalization
  execFileSync(
    'ffmpeg',
    [
      '-y',
      '-i',
      voSource,
      '-af',
      'highpass=f=85,afftdn=nf=-25,loudnorm=I=-16:TP=-1.5:LRA=11',
      '-codec:a',
      'libmp3lame',
      '-q:a',
      '2',
      voOut,
    ],
    {stdio: 'inherit'}
  );
  hasVoiceover = true;
} else {
  console.log('No custom voiceover found in public/audio/vo_video1.* — rendering with BGM + SFX only.');
}

// 2. Prepare Background Music (custom or auto-synthesized)
const bgmSource = findFirstExisting('bgm', ['mp3', 'wav', 'm4a', 'ogg']);
const bgmOut = path.join(AUDIO_DIR, 'bgm_ready.mp3');
if (bgmSource) {
  console.log(`Found custom BGM: ${bgmSource}`);
  execFileSync(
    'ffmpeg',
    [
      '-y',
      '-i',
      bgmSource,
      '-af',
      'loudnorm=I=-18:TP=-2:LRA=11',
      '-codec:a',
      'libmp3lame',
      '-q:a',
      '3',
      bgmOut,
    ],
    {stdio: 'inherit'}
  );
} else {
  console.log('Generating upbeat copyright-free corporate/fintech BGM...');
  generateDefaultBgm(bgmOut);
}

// 3. Generate Studio UI SFX
console.log('Generating studio SFX (chime, alert, whoosh)...');
generateSfx();

// 4. Write Remotion props JSON
const props = {
  hasVoiceover,
  hasBgm: true,
  hasSfx: true,
};
fs.writeFileSync(PROPS_PATH, JSON.stringify(props, null, 2));
console.log('Audio preparation complete. Render props:', props);
