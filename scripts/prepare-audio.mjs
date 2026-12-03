import fs from 'node:fs';
import path from 'node:path';
import {execFileSync} from 'node:child_process';

const AUDIO_DIR = path.resolve('public/audio');
const TMP_TTS_DIR = path.resolve('public/audio/_tts_tmp');
const PROPS_PATH = path.resolve('render-props.json');

fs.mkdirSync(AUDIO_DIR, {recursive: true});

const SAMPLE_RATE = 44100;
const FPS = 30;

const SCENE_LABELS = [
  '01 • Masalah Gaji',
  '02 • Kebocoran Halus',
  '03 • Pembagi Otomatis',
  '04 • Alarm Over Budget',
  '05 • 7 Tab Lengkap',
  '06 • Promo Lynk.id',
];

const SCENE_STYLES = [
  'Ucapkan dalam Bahasa Indonesia yang natural dengan nada kaget, ekspresif, dan relatable seperti konten kreator TikTok',
  'Ucapkan dalam Bahasa Indonesia yang natural dengan nada santai, ramah, namun tegas memperingatkan seperti teman berbagi tips finansial',
  'Ucapkan dalam Bahasa Indonesia yang natural dengan nada rapi, antusias, dan informatif seperti presenter muda',
  'Ucapkan dalam Bahasa Indonesia yang natural dengan nada jelas, energik, lalu tegas di akhir kalimat',
  'Ucapkan dalam Bahasa Indonesia yang natural dengan nada profesional, antusias, dan ramah',
  'Ucapkan dalam Bahasa Indonesia yang natural dengan nada semangat, ceria, dan persuasif untuk mengajak penonton',
];

const SCRIPT_LINES = [
  {
    id: 1,
    sceneIndex: 0,
    text: 'Baru tanggal 15... tapi saldo rekening udah tinggal segini?!',
    spokenText: 'Baru tanggal lima belas, tapi saldo rekening udah tinggal segini?!',
    highlight: 'tanggal 15',
    expression: 'shocked',
  },
  {
    id: 2,
    sceneIndex: 0,
    text: 'Tiap bulan rasanya gaji cuma numpang lewat doang ya!',
    highlight: 'numpang lewat',
    expression: 'shocked',
  },
  {
    id: 3,
    sceneIndex: 1,
    text: 'Aslinya, bukan karena gajimu kurang — tapi karena nggak langsung dibagi posnya.',
    highlight: 'nggak langsung dibagi',
    expression: 'explaining',
  },
  {
    id: 4,
    sceneIndex: 1,
    text: 'Akhirnya bocor halus ke kopi, checkout impulsif, sampai cicilan yang menumpuk!',
    highlight: 'bocor halus',
    expression: 'warning',
  },
  {
    id: 5,
    sceneIndex: 2,
    text: 'Makanya, mulai gajian besok pakai sistem otomatis ini dari KalaDigital.',
    spokenText: 'Makanya, mulai gajian besok pakai sistem otomatis ini dari Kala Digital.',
    highlight: 'sistem otomatis',
    expression: 'pointing',
  },
  {
    id: 6,
    sceneIndex: 2,
    text: 'Kamu cukup ketik angka gajimu di kotak kuning — mau 5 juta atau 8 juta...',
    spokenText: 'Kamu cukup ketik angka gajimu di kotak kuning, mau lima juta atau delapan juta.',
    highlight: 'kotak kuning',
    expression: 'pointing',
  },
  {
    id: 7,
    sceneIndex: 2,
    text: 'Kebutuhan, jajan, tabungan, cicilan, dan grafik 12 bulan langsung kebagi otomatis!',
    spokenText:
      'Kebutuhan, jajan, tabungan, cicilan, dan grafik dua belas bulan langsung kebagi otomatis!',
    highlight: 'langsung kebagi otomatis',
    expression: 'excited',
  },
  {
    id: 8,
    sceneIndex: 3,
    text: 'Yang paling ampuh: ada rem otomatis biar kamu nggak kalap belanja!',
    highlight: 'rem otomatis',
    expression: 'explaining',
  },
  {
    id: 9,
    sceneIndex: 3,
    text: 'Tinggal catat jajan di jurnal harian — butuh kurang dari 2 menit sehari kok!',
    spokenText: 'Tinggal catat jajan di jurnal harian, butuh kurang dari dua menit sehari kok!',
    highlight: '2 menit sehari',
    expression: 'pointing',
  },
  {
    id: 10,
    sceneIndex: 3,
    text: 'Begitu jatah jajan lewat batas, alarm OVER BUDGET langsung nyala merah!',
    highlight: 'OVER BUDGET',
    expression: 'warning',
  },
  {
    id: 11,
    sceneIndex: 4,
    text: 'Total ada 7 tab otomatis plus 7 grafik visual dalam satu file rapi.',
    spokenText: 'Total ada tujuh tab otomatis plus tujuh grafik visual dalam satu file rapi.',
    highlight: '7 tab otomatis',
    expression: 'pointing',
  },
  {
    id: 12,
    sceneIndex: 4,
    text: 'Mulai dari target Dana Darurat, hitung kapan bebas utang, sampai Kekayaan Bersih.',
    highlight: 'bebas utang',
    expression: 'excited',
  },
  {
    id: 13,
    sceneIndex: 4,
    text: 'Bisa dipakai di Excel laptop maupun Google Sheets di HP — tanpa jago rumus!',
    highlight: 'Excel & Google Sheets',
    expression: 'explaining',
  },
  {
    id: 14,
    sceneIndex: 5,
    text: 'Mumpung promo peluncuran, cuma 49 ribu aja — sekali bayar pakai selamanya!',
    spokenText:
      'Mumpung promo peluncuran, cuma empat puluh sembilan ribu aja, sekali bayar pakai selamanya!',
    highlight: 'cuma 49 ribu',
    expression: 'excited',
  },
  {
    id: 15,
    sceneIndex: 5,
    text: 'Mau coba yang versi GRATIS nol rupiah dulu? Ada juga di paling atas etalase!',
    highlight: 'GRATIS nol rupiah',
    expression: 'pointing',
  },
  {
    id: 16,
    sceneIndex: 5,
    text: 'Langsung klik link di bio @kaladigital.id sekarang sebelum harga normal!',
    spokenText: 'Langsung klik link di bio Kala Digital sekarang sebelum harga normal!',
    highlight: '@kaladigital.id',
    expression: 'excited',
  },
];

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

function getAudioDurationSec(filePath) {
  const out = execFileSync(
    'ffprobe',
    [
      '-v',
      'error',
      '-show_entries',
      'format=duration',
      '-of',
      'default=noprint_wrappers=1:nokey=1',
      filePath,
    ],
    {encoding: 'utf8'}
  ).trim();
  return parseFloat(out);
}

function createSilenceWav(outPath, durationSec) {
  execFileSync(
    'ffmpeg',
    [
      '-y',
      '-f',
      'lavfi',
      '-i',
      `anullsrc=r=${SAMPLE_RATE}:cl=stereo`,
      '-t',
      durationSec.toFixed(3),
      '-c:a',
      'pcm_s16le',
      outPath,
    ],
    {stdio: 'ignore'}
  );
}

/**
 * Gemini TTS per SCENE (only 6 API calls total instead of 16 -> saves Free Tier daily quota!)
 */
async function generateGeminiSceneWav(apiKey, voiceName, text, sceneIndex, outWavPath) {
  const stylePrompt = SCENE_STYLES[sceneIndex] || SCENE_STYLES[1];
  const fullPrompt = `${stylePrompt}: "${text}"`;
  const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-tts:generateContent?key=${encodeURIComponent(apiKey)}`;

  let lastErr;
  for (let attempt = 1; attempt <= 3; attempt++) {
    const res = await fetch(url, {
      method: 'POST',
      headers: {'Content-Type': 'application/json'},
      body: JSON.stringify({
        contents: [{parts: [{text: fullPrompt}]}],
        generationConfig: {
          responseModalities: ['AUDIO'],
          speechConfig: {
            voiceConfig: {
              prebuiltVoiceConfig: {voiceName},
            },
          },
        },
      }),
    });

    if (res.status === 429 || res.status >= 500) {
      const errText = await res.text();
      lastErr = new Error(`Gemini TTS HTTP ${res.status}: ${errText}`);
      // If daily quota exhausted, fail fast so Edge-TTS fallback kicks in cleanly
      if (errText.includes('PerDay') || errText.includes('daily')) {
        throw lastErr;
      }
      const waitMs = attempt * 22000;
      console.log(`[Gemini TTS] Rate limit (${res.status}). Waiting ${waitMs / 1000}s before retry ${attempt}/3...`);
      await sleep(waitMs);
      continue;
    }

    if (!res.ok) {
      const errText = await res.text();
      throw new Error(`Gemini TTS API error (${res.status}): ${errText}`);
    }

    const json = await res.json();
    const inlineData = json?.candidates?.[0]?.content?.parts?.find((p) => p.inlineData)?.inlineData;
    if (!inlineData?.data) {
      throw new Error(`Gemini TTS returned no audio data.`);
    }

    const mime = inlineData.mimeType || 'audio/L16;codec=pcm;rate=24000';
    const rateMatch = mime.match(/rate=(\d+)/);
    const inputRate = rateMatch ? rateMatch[1] : '24000';
    const rawBuf = Buffer.from(inlineData.data, 'base64');

    const rawPath = outWavPath.replace(/\.wav$/, '.pcm');
    fs.writeFileSync(rawPath, rawBuf);

    const inputArgs =
      mime.includes('L16') || mime.includes('pcm')
        ? ['-f', 's16le', '-ar', inputRate, '-ac', '1', '-i', rawPath]
        : ['-i', rawPath];

    execFileSync(
      'ffmpeg',
      [
        '-y',
        ...inputArgs,
        '-ar',
        String(SAMPLE_RATE),
        '-ac',
        '2',
        '-af',
        'silenceremove=start_periods=1:start_silence=0.05:start_threshold=-45dB',
        '-c:a',
        'pcm_s16le',
        outWavPath,
      ],
      {stdio: 'ignore'}
    );

    fs.unlinkSync(rawPath);
    return;
  }

  throw lastErr || new Error('Gemini TTS failed after retries.');
}

/**
 * ULTRA-EFFICIENT MODE: Only 1 single Gemini TTS API call for the entire video!
 * - Uses only 1 request/video (allows 10-15 voice generations/day on Free Tier!)
 * - Finishes in ~5 seconds with zero RPM rate-limit waiting
 * - Measures exact total audio duration via ffprobe and maps all 6 scenes + 16 captions cleanly
 */
async function buildGeminiSingleCallVoiceover(apiKey, voiceName) {
  fs.rmSync(TMP_TTS_DIR, {recursive: true, force: true});
  fs.mkdirSync(TMP_TTS_DIR, {recursive: true});

  const INTRO_GAP = 0.25;
  const OUTRO_GAP = 1.2;

  const fullSpokenScript = SCRIPT_LINES.map((l) => l.spokenText || l.text).join(' ');
  const fullPrompt =
    'Bacakan seluruh naskah video TikTok ini dalam Bahasa Indonesia yang sangat natural, tidak kaku, ekspresif seperti konten kreator finansial muda Indonesia. Mulai dengan nada kaget di dua kalimat pertama, lalu santai menjelaskan, tegas saat menyebut alarm OVER BUDGET, dan semangat persuasif di akhir promo: "' +
    fullSpokenScript +
    '"';

  const voiceWav = path.join(TMP_TTS_DIR, 'full_voice.wav');
  console.log(`[Gemini TTS] Generating entire script in 1 single API call (voice: ${voiceName})...`);

  const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-tts:generateContent?key=${encodeURIComponent(apiKey)}`;

  let lastErr;
  let success = false;
  for (let attempt = 1; attempt <= 3; attempt++) {
    const res = await fetch(url, {
      method: 'POST',
      headers: {'Content-Type': 'application/json'},
      body: JSON.stringify({
        contents: [{parts: [{text: fullPrompt}]}],
        generationConfig: {
          responseModalities: ['AUDIO'],
          speechConfig: {
            voiceConfig: {
              prebuiltVoiceConfig: {voiceName},
            },
          },
        },
      }),
    });

    if (res.status === 429 || res.status >= 500) {
      const errText = await res.text();
      lastErr = new Error(`Gemini TTS HTTP ${res.status}: ${errText}`);
      if (errText.includes('PerDay') || errText.includes('daily')) {
        throw lastErr;
      }
      const waitMs = attempt * 20000;
      console.log(`[Gemini TTS] Temporary 429/5xx. Waiting ${waitMs / 1000}s before retry ${attempt}/3...`);
      await sleep(waitMs);
      continue;
    }

    if (!res.ok) {
      const errText = await res.text();
      throw new Error(`Gemini TTS API error (${res.status}): ${errText}`);
    }

    const json = await res.json();
    const inlineData = json?.candidates?.[0]?.content?.parts?.find((p) => p.inlineData)?.inlineData;
    if (!inlineData?.data) {
      throw new Error('Gemini TTS returned no audio data.');
    }

    const mime = inlineData.mimeType || 'audio/L16;codec=pcm;rate=24000';
    const rateMatch = mime.match(/rate=(\d+)/);
    const inputRate = rateMatch ? rateMatch[1] : '24000';
    const rawBuf = Buffer.from(inlineData.data, 'base64');

    const rawPath = path.join(TMP_TTS_DIR, 'full_voice.pcm');
    fs.writeFileSync(rawPath, rawBuf);

    const inputArgs =
      mime.includes('L16') || mime.includes('pcm')
        ? ['-f', 's16le', '-ar', inputRate, '-ac', '1', '-i', rawPath]
        : ['-i', rawPath];

    execFileSync(
      'ffmpeg',
      [
        '-y',
        ...inputArgs,
        '-ar',
        String(SAMPLE_RATE),
        '-ac',
        '2',
        '-af',
        'silenceremove=start_periods=1:start_silence=0.05:start_threshold=-45dB',
        '-c:a',
        'pcm_s16le',
        voiceWav,
      ],
      {stdio: 'ignore'}
    );

    fs.unlinkSync(rawPath);
    success = true;
    break;
  }

  if (!success) {
    throw lastErr || new Error('Gemini TTS failed.');
  }

  return finalizeSingleAudioTrack('Gemini TTS (1-Call)', voiceWav, INTRO_GAP, OUTRO_GAP);
}

function finalizeSingleAudioTrack(label, voiceWavPath, introGap, outroGap) {
  fs.mkdirSync(TMP_TTS_DIR, {recursive: true});
  const introSil = path.join(TMP_TTS_DIR, 'sil_intro.wav');
  const outroSil = path.join(TMP_TTS_DIR, 'sil_outro.wav');
  createSilenceWav(introSil, introGap);
  createSilenceWav(outroSil, outroGap);

  const voiceDur = getAudioDurationSec(voiceWavPath);
  const totalSec = introGap + voiceDur + outroGap;

  const listFile = path.join(TMP_TTS_DIR, 'concat_single.txt');
  fs.writeFileSync(
    listFile,
    [introSil, voiceWavPath, outroSil].map((p) => `file '${p.replace(/\\/g, '/')}'`).join('\n')
  );

  const voOut = path.join(AUDIO_DIR, 'vo_video1_ready.mp3');
  execFileSync(
    'ffmpeg',
    [
      '-y',
      '-f',
      'concat',
      '-safe',
      '0',
      '-i',
      listFile,
      '-af',
      'loudnorm=I=-16:TP=-1.5:LRA=11',
      '-codec:a',
      'libmp3lame',
      '-q:a',
      '2',
      voOut,
    ],
    {stdio: 'inherit'}
  );

  fs.rmSync(TMP_TTS_DIR, {recursive: true, force: true});

  // Proportionally map all 16 cues and 6 scenes cleanly across exact voiceDur
  const totalWeight = SCRIPT_LINES.reduce((sum, l) => sum + (l.spokenText || l.text).length + 6, 0);
  const cues = [];
  const sceneBounds = new Map();
  let cursor = introGap;

  for (const line of SCRIPT_LINES) {
    const weight = ((line.spokenText || line.text).length + 6) / totalWeight;
    const dur = voiceDur * weight;
    const startSec = Number(cursor.toFixed(2));
    const endSec = Number((cursor + dur - 0.05).toFixed(2));

    cues.push({
      id: line.id,
      sceneIndex: line.sceneIndex,
      startSec,
      endSec,
      text: line.text,
      highlight: line.highlight,
      expression: line.expression,
    });

    if (!sceneBounds.has(line.sceneIndex)) {
      sceneBounds.set(line.sceneIndex, {startSec, endSec});
    } else {
      sceneBounds.get(line.sceneIndex).endSec = endSec;
    }

    cursor += dur;
  }

  const totalFrames = Math.max(1560, Math.ceil(totalSec * FPS));
  const scenes = [];
  for (let s = 0; s < SCENE_LABELS.length; s++) {
    const fromFrame =
      s === 0 ? 0 : Math.max(0, Math.round((sceneBounds.get(s).startSec - 0.1) * FPS));
    scenes.push({from: fromFrame, duration: 0, label: SCENE_LABELS[s]});
  }
  for (let s = 0; s < scenes.length; s++) {
    const nextFrom = s + 1 < scenes.length ? scenes[s + 1].from : totalFrames;
    scenes[s].duration = Math.max(30, nextFrom - scenes[s].from);
  }

  const cue6 = cues.find((c) => c.id === 6);
  const cue10 = cues.find((c) => c.id === 10);
  const cue14 = cues.find((c) => c.id === 14);
  const sfx = {
    hookAlert: 60,
    salaryChime: cue6 ? Math.round((cue6.startSec + 0.5) * FPS) : scenes[2].from + 120,
    overBudgetAlert: cue10 ? Math.round((cue10.startSec + 0.8) * FPS) : scenes[3].from + 220,
    offerChime: cue14 ? Math.round((cue14.startSec + 0.4) * FPS) : scenes[5].from + 35,
    transitions: scenes.slice(1).map((sc) => Math.max(0, sc.from - 2)),
  };

  console.log(`[${label}] Sync complete! Duration: ${totalSec.toFixed(2)}s (${totalFrames} frames)`);
  return {totalFrames, cues, scenes, sfx};
}

/**
 * Build voiceover using 6 Gemini TTS calls (1 per scene), then distribute subtitles cleanly inside each scene.
 */
async function buildGeminiSceneSyncedVoiceover(apiKey, voiceName) {
  fs.rmSync(TMP_TTS_DIR, {recursive: true, force: true});
  fs.mkdirSync(TMP_TTS_DIR, {recursive: true});

  const INTRO_GAP = 0.25;
  const SCENE_GAP = 0.42;
  const OUTRO_GAP = 1.2;

  const concatParts = [];
  const cues = [];
  const scenes = [];

  const introSil = path.join(TMP_TTS_DIR, 'sil_intro.wav');
  createSilenceWav(introSil, INTRO_GAP);
  concatParts.push(introSil);

  let cursorSec = INTRO_GAP;

  for (let s = 0; s < SCENE_LABELS.length; s++) {
    const linesInScene = SCRIPT_LINES.filter((l) => l.sceneIndex === s);
    const combinedSpoken = linesInScene.map((l) => l.spokenText || l.text).join(' ');
    const sceneWav = path.join(TMP_TTS_DIR, `scene_${s}.wav`);

    console.log(`[Gemini TTS] Scene ${s + 1}/6 (${linesInScene.length} lines): "${combinedSpoken}"`);
    await generateGeminiSceneWav(apiKey, voiceName, combinedSpoken, s, sceneWav);

    const sceneDur = getAudioDurationSec(sceneWav);
    const sceneStartSec = cursorSec;
    const sceneFromFrame = s === 0 ? 0 : Math.max(0, Math.round((sceneStartSec - 0.12) * FPS));
    scenes.push({from: sceneFromFrame, duration: 0, label: SCENE_LABELS[s]});

    // Proportionally distribute subtitle cues inside this scene by spoken character count
    const totalChars = linesInScene.reduce((sum, l) => sum + (l.spokenText || l.text).length, 0);
    let subCursor = sceneStartSec;
    for (const line of linesInScene) {
      const weight = (line.spokenText || line.text).length / totalChars;
      const lineDur = sceneDur * weight;
      cues.push({
        id: line.id,
        sceneIndex: s,
        startSec: Number(subCursor.toFixed(2)),
        endSec: Number((subCursor + lineDur - 0.05).toFixed(2)),
        text: line.text,
        highlight: line.highlight,
        expression: line.expression,
      });
      subCursor += lineDur;
    }

    concatParts.push(sceneWav);
    cursorSec += sceneDur;

    if (s < SCENE_LABELS.length - 1) {
      const silPath = path.join(TMP_TTS_DIR, `sil_scene_${s}.wav`);
      createSilenceWav(silPath, SCENE_GAP);
      concatParts.push(silPath);
      cursorSec += SCENE_GAP;
      // Polite 15s spacing keeps us safely under Free Tier RPM
      await sleep(15000);
    }
  }

  const outroSil = path.join(TMP_TTS_DIR, 'sil_outro.wav');
  createSilenceWav(outroSil, OUTRO_GAP);
  concatParts.push(outroSil);
  cursorSec += OUTRO_GAP;

  const listFile = path.join(TMP_TTS_DIR, 'concat.txt');
  fs.writeFileSync(listFile, concatParts.map((p) => `file '${p.replace(/\\/g, '/')}'`).join('\n'));

  const voOut = path.join(AUDIO_DIR, 'vo_video1_ready.mp3');
  execFileSync(
    'ffmpeg',
    [
      '-y',
      '-f',
      'concat',
      '-safe',
      '0',
      '-i',
      listFile,
      '-af',
      'loudnorm=I=-16:TP=-1.5:LRA=11',
      '-codec:a',
      'libmp3lame',
      '-q:a',
      '2',
      voOut,
    ],
    {stdio: 'inherit'}
  );

  fs.rmSync(TMP_TTS_DIR, {recursive: true, force: true});

  const totalFrames = Math.max(1560, Math.ceil(cursorSec * FPS));
  for (let s = 0; s < scenes.length; s++) {
    const nextFrom = s + 1 < scenes.length ? scenes[s + 1].from : totalFrames;
    scenes[s].duration = Math.max(30, nextFrom - scenes[s].from);
  }

  const cue6 = cues.find((c) => c.id === 6);
  const cue10 = cues.find((c) => c.id === 10);
  const cue14 = cues.find((c) => c.id === 14);
  const sfx = {
    hookAlert: 60,
    salaryChime: cue6 ? Math.round((cue6.startSec + 0.5) * FPS) : scenes[2].from + 120,
    overBudgetAlert: cue10 ? Math.round((cue10.startSec + 0.8) * FPS) : scenes[3].from + 220,
    offerChime: cue14 ? Math.round((cue14.startSec + 0.4) * FPS) : scenes[5].from + 35,
    transitions: scenes.slice(1).map((sc) => Math.max(0, sc.from - 2)),
  };

  console.log(`[Gemini TTS] 6-scene auto-sync complete! Duration: ${cursorSec.toFixed(2)}s (${totalFrames} frames)`);
  return {totalFrames, cues, scenes, sfx};
}

/**
 * 100% Free Unlimited Fallback: Microsoft Edge-TTS (id-ID-ArdiNeural) per line with exact sync!
 */
function generateEdgeTtsLineWav(text, outWavPath) {
  const rawMp3 = outWavPath.replace(/\.wav$/, '.mp3');
  execFileSync(
    'edge-tts',
    ['--voice', 'id-ID-ArdiNeural', '--rate=+6%', '--text', text, '--write-media', rawMp3],
    {stdio: 'ignore'}
  );
  execFileSync(
    'ffmpeg',
    [
      '-y',
      '-i',
      rawMp3,
      '-ar',
      String(SAMPLE_RATE),
      '-ac',
      '2',
      '-af',
      'silenceremove=start_periods=1:start_silence=0.05:start_threshold=-45dB',
      '-c:a',
      'pcm_s16le',
      outWavPath,
    ],
    {stdio: 'ignore'}
  );
  fs.unlinkSync(rawMp3);
}

async function buildLineSyncedVoiceover(providerLabel, synthesizeLineFn) {
  fs.rmSync(TMP_TTS_DIR, {recursive: true, force: true});
  fs.mkdirSync(TMP_TTS_DIR, {recursive: true});

  const INTRO_GAP = 0.25;
  const LINE_GAP = 0.22;
  const SCENE_GAP = 0.42;
  const OUTRO_GAP = 1.2;

  const concatParts = [];
  const cues = [];
  const sceneBounds = new Map();

  const introSil = path.join(TMP_TTS_DIR, 'sil_intro.wav');
  createSilenceWav(introSil, INTRO_GAP);
  concatParts.push(introSil);

  let cursorSec = INTRO_GAP;

  for (let i = 0; i < SCRIPT_LINES.length; i++) {
    const line = SCRIPT_LINES[i];
    const textToSpeak = line.spokenText || line.text;
    const lineWav = path.join(TMP_TTS_DIR, `line_${line.id}.wav`);

    console.log(`[${providerLabel}] Line ${line.id}/${SCRIPT_LINES.length}: "${textToSpeak}"`);
    await synthesizeLineFn(textToSpeak, lineWav);

    const dur = getAudioDurationSec(lineWav);
    const startSec = Number(cursorSec.toFixed(2));
    const endSec = Number((cursorSec + dur).toFixed(2));

    cues.push({
      id: line.id,
      sceneIndex: line.sceneIndex,
      startSec,
      endSec,
      text: line.text,
      highlight: line.highlight,
      expression: line.expression,
    });

    if (!sceneBounds.has(line.sceneIndex)) {
      sceneBounds.set(line.sceneIndex, {startSec, endSec});
    } else {
      sceneBounds.get(line.sceneIndex).endSec = endSec;
    }

    concatParts.push(lineWav);
    cursorSec += dur;

    const nextLine = SCRIPT_LINES[i + 1];
    if (nextLine) {
      const gap = nextLine.sceneIndex !== line.sceneIndex ? SCENE_GAP : LINE_GAP;
      const silPath = path.join(TMP_TTS_DIR, `sil_${line.id}.wav`);
      createSilenceWav(silPath, gap);
      concatParts.push(silPath);
      cursorSec += gap;
    }
  }

  const outroSil = path.join(TMP_TTS_DIR, 'sil_outro.wav');
  createSilenceWav(outroSil, OUTRO_GAP);
  concatParts.push(outroSil);
  cursorSec += OUTRO_GAP;

  const listFile = path.join(TMP_TTS_DIR, 'concat.txt');
  fs.writeFileSync(listFile, concatParts.map((p) => `file '${p.replace(/\\/g, '/')}'`).join('\n'));

  const voOut = path.join(AUDIO_DIR, 'vo_video1_ready.mp3');
  execFileSync(
    'ffmpeg',
    [
      '-y',
      '-f',
      'concat',
      '-safe',
      '0',
      '-i',
      listFile,
      '-af',
      'loudnorm=I=-16:TP=-1.5:LRA=11',
      '-codec:a',
      'libmp3lame',
      '-q:a',
      '2',
      voOut,
    ],
    {stdio: 'inherit'}
  );

  fs.rmSync(TMP_TTS_DIR, {recursive: true, force: true});

  const totalFrames = Math.max(1560, Math.ceil(cursorSec * FPS));
  const scenes = [];
  for (let s = 0; s < SCENE_LABELS.length; s++) {
    const fromFrame =
      s === 0 ? 0 : Math.max(0, Math.round((sceneBounds.get(s).startSec - 0.12) * FPS));
    scenes.push({from: fromFrame, duration: 0, label: SCENE_LABELS[s]});
  }
  for (let s = 0; s < scenes.length; s++) {
    const nextFrom = s + 1 < scenes.length ? scenes[s + 1].from : totalFrames;
    scenes[s].duration = Math.max(30, nextFrom - scenes[s].from);
  }

  const cue6 = cues.find((c) => c.id === 6);
  const cue10 = cues.find((c) => c.id === 10);
  const cue14 = cues.find((c) => c.id === 14);
  const sfx = {
    hookAlert: 60,
    salaryChime: cue6 ? Math.round((cue6.startSec + 0.5) * FPS) : scenes[2].from + 120,
    overBudgetAlert: cue10 ? Math.round((cue10.startSec + 0.8) * FPS) : scenes[3].from + 220,
    offerChime: cue14 ? Math.round((cue14.startSec + 0.4) * FPS) : scenes[5].from + 35,
    transitions: scenes.slice(1).map((sc) => Math.max(0, sc.from - 2)),
  };

  console.log(`[${providerLabel}] Auto-sync complete! Duration: ${cursorSec.toFixed(2)}s (${totalFrames} frames)`);
  return {totalFrames, cues, scenes, sfx};
}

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
  buffer.writeUInt16LE(1, 20);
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
  execFileSync('ffmpeg', ['-y', '-i', wavPath, '-codec:a', 'libmp3lame', '-q:a', '3', mp3Path], {
    stdio: 'ignore',
  });
  fs.unlinkSync(wavPath);
}

function generateDefaultBgm(outMp3, durationSec = 85) {
  const totalSamples = SAMPLE_RATE * durationSec;
  const left = new Float32Array(totalSamples);
  const right = new Float32Array(totalSamples);

  const bpm = 105;
  const beatDur = 60 / bpm;
  const barDur = beatDur * 4;

  const chords = [
    [261.63, 329.63, 392.0, 493.88],
    [220.0, 261.63, 329.63, 392.0],
    [174.61, 220.0, 261.63, 329.63],
    [196.0, 246.94, 293.66, 329.63],
  ];
  const bassNotes = [130.81, 110.0, 87.31, 98.0];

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

    const padEnv = Math.min(1, barTime / 0.12) * Math.exp(-barTime * 0.45) * 0.7 + 0.3;
    let padL = 0;
    let padR = 0;
    for (let n = 0; n < chord.length; n++) {
      const f = chord[n];
      const tone = Math.sin(2 * Math.PI * f * t) * 0.7 + Math.sin(2 * Math.PI * f * 2 * t) * 0.15;
      const pan = n % 2 === 0 ? 0.62 : 0.38;
      padL += tone * pan;
      padR += tone * (1 - pan);
    }
    padL = (padL / chord.length) * padEnv * 0.28;
    padR = (padR / chord.length) * padEnv * 0.28;

    const arpIdx = Math.floor(t / (beatDur / 2)) % chord.length;
    const arpFreq = chord[arpIdx] * 2;
    const arpEnv = Math.exp(-eighthPos * 5.5);
    const arp = Math.sin(2 * Math.PI * arpFreq * t) * arpEnv * 0.11;

    const beatInBar = Math.floor(barTime / beatDur);
    const bassEnv = beatInBar === 0 || beatInBar === 2 ? Math.exp(-beatPos * 3.8) : 0.15;
    const bass = Math.sin(2 * Math.PI * bassFreq * t) * bassEnv * 0.26;

    let kick = 0;
    if ((beatInBar === 0 || beatInBar === 2) && beatPos < 0.22) {
      const kt = beatPos * beatDur;
      const kFreq = 120 * Math.exp(-kt * 28) + 45;
      kick = Math.sin(2 * Math.PI * kFreq * kt) * Math.exp(-kt * 22) * 0.28;
    }

    const shakerEnv = Math.exp(-eighthPos * 24);
    const shaker = nextRand() * shakerEnv * 0.025;

    left[i] = padL + arp * 0.6 + bass + kick + shaker;
    right[i] = padR + arp * 0.4 + bass + kick + shaker;
  }

  const tmpWav = path.join(AUDIO_DIR, '_tmp_bgm.wav');
  writeStereoWav(tmpWav, left, right);
  wavToMp3(tmpWav, outMp3);
}

function generateSfx() {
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

async function main() {
  const geminiKey = (process.env.GEMINI_API_KEY || '').trim();
  const geminiVoice = (process.env.GEMINI_VOICE_NAME || 'Puck').trim();

  let hasVoiceover = false;
  let dynamicTimings = {};

  // PRIORITY 0: Zero-quota cached AI voiceover (upload vo_cached_video1.mp3 to revise visuals unlimited times with 0 API calls!)
  const cachedVo = findFirstExisting('vo_cached_video1', ['mp3', 'wav', 'm4a']);
  if (cachedVo) {
    console.log(`Found cached voiceover (${cachedVo}) — 0 API calls used!`);
    fs.mkdirSync(TMP_TTS_DIR, {recursive: true});
    const tmpWav = path.join(TMP_TTS_DIR, 'cached.wav');
    execFileSync(
      'ffmpeg',
      ['-y', '-i', cachedVo, '-ar', String(SAMPLE_RATE), '-ac', '2', '-c:a', 'pcm_s16le', tmpWav],
      {stdio: 'ignore'}
    );
    dynamicTimings = finalizeSingleAudioTrack('Cached Voiceover', tmpWav, 0.2, 1.0);
    hasVoiceover = true;
  }

  // PRIORITY 1: Gemini TTS (ONLY 1 API call per video -> up to 10-15 videos/day on Free Tier!)
  if (!hasVoiceover && geminiKey) {
    console.log(`Gemini API key detected — generating full script in 1 single API call (voice: ${geminiVoice})...`);
    dynamicTimings = await buildGeminiSingleCallVoiceover(geminiKey, geminiVoice);
    hasVoiceover = true;
  }

  // PRIORITY 2: Recorded vo_video1.* fallback (only if GEMINI_API_KEY is not set)
  if (!hasVoiceover) {
    const voSource = findFirstExisting('vo_video1', ['mp3', 'wav', 'm4a', 'ogg', 'aac']);
    if (voSource) {
      console.log(`Found recorded voiceover: ${voSource}`);
      const voOut = path.join(AUDIO_DIR, 'vo_video1_ready.mp3');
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
    }
  }

  const bgmSource = findFirstExisting('bgm', ['mp3', 'wav', 'm4a', 'ogg']);
  const bgmOut = path.join(AUDIO_DIR, 'bgm_ready.mp3');
  if (bgmSource) {
    execFileSync(
      'ffmpeg',
      ['-y', '-i', bgmSource, '-af', 'loudnorm=I=-18:TP=-2:LRA=11', '-codec:a', 'libmp3lame', '-q:a', '3', bgmOut],
      {stdio: 'ignore'}
    );
  } else {
    console.log('Generating upbeat copyright-free corporate/fintech BGM...');
    generateDefaultBgm(bgmOut, 85);
  }

  console.log('Generating studio SFX (chime, alert, whoosh)...');
  generateSfx();

  const props = {
    hasVoiceover,
    hasBgm: true,
    hasSfx: true,
    ...dynamicTimings,
  };
  fs.writeFileSync(PROPS_PATH, JSON.stringify(props, null, 2));
  console.log('Audio preparation complete!');
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
