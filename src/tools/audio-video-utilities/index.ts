import { audioMega } from '../mega-depth/specs.ts';
import { subtitleMega } from '../mega-depth/specs2.ts';
import { audioMega3 } from '../mega-depth/specs3.ts';
import { audioResearch } from '../mega-depth/specs5.ts';
import { fileMega95 } from '../mega-depth/specs8.ts';
import { createFileTool, AUDIO_VIDEO_UTILITIES_CATEGORY, type FileToolSpec } from '../file-utilities/template.ts';
import { formatBytes } from '../../lib/pdfBytes.ts';

// Step 79 — 25 Audio & Video mega tools from verified CSV. WAV PCM is
// processed for real (cut/join/gain/loop); generated sounds are synthesised
// WAV downloads (stated, not recordings). Browser-only, no new dependency.
const CAT = { slug: 'audio-video-utilities', categoryId: 'cat-audio-video-utilities', filterGroup: 'audio-video-utilities', categoryName: AUDIO_VIDEO_UTILITIES_CATEGORY };
type F = FileToolSpec['fields'][number];
const num = (name: string, labelEn: string, def: number): F => ({ name, labelEn, kind: 'number', defaultValue: def });
const txt = (name: string, labelEn: string, def: string): F => ({ name, labelEn, kind: 'text', defaultValue: def });
const area = (name: string, labelEn: string, def: string): F => ({ name, labelEn, kind: 'textarea', defaultValue: def });
function mk(slug: string, titleEn: string, summaryEn: string, keywords: string[], fields: F[], run: FileToolSpec['run'], opts: Partial<FileToolSpec> = {}): FileToolSpec {
  return { slug, titleEn, summaryEn, keywords, fields, run, category: CAT, methodText: 'Audio stays in your browser — 0 bytes uploaded', ...opts };
}
const dl = (bytes: Uint8Array, name: string, result: string, detail: string) =>
  ({ formattedResult: result, detailText: detail, downloadBytes: bytes, downloadName: name, downloadMime: 'audio/wav' });
const pos = (v: string | number, label: string, max = 1e9) => { const n = Number(v); if (!Number.isFinite(n) || n <= 0 || n > max) throw new Error(`${label} must be above 0.`); return n; };
const nonNeg = (v: string | number, label: string) => { const n = Number(v); if (!Number.isFinite(n) || n < 0) throw new Error(`${label} must be 0 or more.`); return n; };
const r = (x: number) => Number(x.toPrecision(10)).toLocaleString('en-US', { maximumFractionDigits: 4 });

interface Wav { rate: number; channels: number; samples: Int16Array }
function parseWav(bytes: Uint8Array): Wav {
  const dv = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  const tag = (o: number) => String.fromCharCode(...bytes.subarray(o, o + 4));
  if (bytes.length < 44 || tag(0) !== 'RIFF' || tag(8) !== 'WAVE') throw new Error('Upload a WAV file for this tool (PCM). MP3 editing needs server decoding — not faked here.');
  let off = 12, rate = 0, channels = 0, bits = 0, dataOff = -1, dataLen = 0, format = 0;
  while (off + 8 <= bytes.length) {
    const id = tag(off), size = dv.getUint32(off + 4, true);
    if (id === 'fmt ') { format = dv.getUint16(off + 8, true); channels = dv.getUint16(off + 10, true); rate = dv.getUint32(off + 12, true); bits = dv.getUint16(off + 22, true); }
    if (id === 'data') { dataOff = off + 8; dataLen = Math.min(size, bytes.length - dataOff); break; }
    off += 8 + size + (size % 2);
  }
  if (!rate || dataOff < 0) throw new Error('This WAV file has no readable audio data.');
  if (format !== 1 || bits !== 16) throw new Error(`Only 16-bit PCM WAV is supported here (this file: format ${format}, ${bits}-bit).`);
  const count = Math.floor(dataLen / 2);
  const samples = new Int16Array(count);
  for (let i = 0; i < count; i++) samples[i] = dv.getInt16(dataOff + i * 2, true);
  return { rate, channels, samples };
}
function makeWav(rate: number, channels: number, samples: Int16Array): Uint8Array {
  const bytes = new Uint8Array(44 + samples.length * 2);
  const dv = new DataView(bytes.buffer);
  const put = (o: number, s: string) => { for (let i = 0; i < s.length; i++) bytes[o + i] = s.charCodeAt(i); };
  put(0, 'RIFF'); dv.setUint32(4, 36 + samples.length * 2, true); put(8, 'WAVE'); put(12, 'fmt ');
  dv.setUint32(16, 16, true); dv.setUint16(20, 1, true); dv.setUint16(22, channels, true);
  dv.setUint32(24, rate, true); dv.setUint32(28, rate * channels * 2, true);
  dv.setUint16(32, channels * 2, true); dv.setUint16(34, 16, true);
  put(36, 'data'); dv.setUint32(40, samples.length * 2, true);
  samples.forEach((s, i) => dv.setInt16(44 + i * 2, s, true));
  return bytes;
}
const dur = (w: Wav) => w.samples.length / w.channels / w.rate;
function synth(seconds: number, fn: (t: number, i: number) => number, rate = 22050): Uint8Array {
  const n = Math.floor(seconds * rate); const samples = new Int16Array(n);
  for (let i = 0; i < n; i++) samples[i] = Math.max(-32767, Math.min(32767, Math.round(fn(i / rate, i) * 32767)));
  return makeWav(rate, 1, samples);
}
let seed = 123456789;
const noise = () => { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed / 0x40000000 - 1; };
function ambient(kind: string, seconds: number): Uint8Array {
  seed = 987654321; let lp = 0, lp2 = 0, brown = 0, pink0 = 0, pink1 = 0, pink2 = 0;
  return synth(seconds, (t) => {
    const w = noise();
    lp += 0.08 * (w - lp); lp2 += 0.02 * (w - lp2);
    brown = (brown + 0.02 * w) / 1.02;
    pink0 = 0.997 * pink0 + 0.029 * w; pink1 = 0.985 * pink1 + 0.032 * w; pink2 = 0.95 * pink2 + 0.048 * w;
    const pink = (pink0 + pink1 + pink2 + w * 0.05) * 1.4;
    switch (kind) {
      case 'white': return w * 0.5;
      case 'brown': return brown * 3.2;
      case 'pink': return pink * 0.6;
      case 'rain': return lp * 1.6 + w * 0.12;
      case 'ocean': return lp2 * 2.4 * (0.55 + 0.45 * Math.sin(2 * Math.PI * t / 9));
      case 'lullaby': { const notes = [523.25, 659.25, 783.99, 659.25, 440, 523.25, 587.33, 523.25]; const f = notes[Math.floor(t / 0.9) % notes.length]; const ph = (t % 0.9) / 0.9; return Math.sin(2 * Math.PI * f * t) * 0.35 * Math.exp(-2.2 * ph); }
      case 'sleep': return pink * 0.35 + lp2 * 0.8;
      default: return w * 0.4;
    }
  });
}
const noteFreq = (name: string): number => {
  const m = name.trim().match(/^([A-Ga-g])(#|b)?(\d)$/);
  if (!m) throw new Error('Note must look like A4, C#5 or Eb3.');
  const base: Record<string, number> = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
  const semi = base[m[1].toUpperCase()] + (m[2] === '#' ? 1 : m[2] === 'b' ? -1 : 0) + (Number(m[3]) - 4) * 12 - 9;
  return 440 * Math.pow(2, semi / 12);
};

const specs: FileToolSpec[] = [
  mk('audio-cutter', 'Audio Cutter', 'Cut a WAV file between start and end seconds.', ['audio cutter', 'cut audio', 'audio kato'], [num('start', 'Start (seconds)', 0), num('end', 'End (seconds)', 2)],
    (c) => { const w = parseWav(c.bytes); const s = nonNeg(c.values.start, 'Start'), e = pos(c.values.end, 'End');
      if (e <= s || s >= dur(w)) throw new Error(`Pick a range inside the ${r(dur(w))}s file, end after start.`);
      const a = Math.floor(s * w.rate) * w.channels, b = Math.min(w.samples.length, Math.floor(e * w.rate) * w.channels);
      return dl(makeWav(w.rate, w.channels, w.samples.slice(a, b)), 'cut-audio.wav', `Cut ${r(s)}s–${r(Math.min(e, dur(w)))}s`, `${r((b - a) / w.channels / w.rate)} seconds kept, ${w.rate} Hz`); }),
  mk('audio-joiner', 'Audio Joiner', 'Join two WAV files with the same sample rate and channels.', ['audio joiner', 'join audio', 'audio joro'], [],
    (c) => { const a = parseWav(c.bytes), b = parseWav(c.bytes2 ?? new Uint8Array(0));
      if (a.rate !== b.rate || a.channels !== b.channels) throw new Error(`Both WAV files need the same rate/channels (${a.rate}Hz/${a.channels}ch vs ${b.rate}Hz/${b.channels}ch).`);
      const joined = new Int16Array(a.samples.length + b.samples.length); joined.set(a.samples); joined.set(b.samples, a.samples.length);
      return dl(makeWav(a.rate, a.channels, joined), 'joined-audio.wav', `Joined: ${r(dur(a))}s + ${r(dur(b))}s = ${r(dur(a) + dur(b))}s`, 'Second file plays right after the first'); }, { secondFile: true }),
  mk('audio-volume-booster', 'Audio Volume Booster', 'Raise or lower WAV volume by a gain factor with clipping protection note.', ['audio volume booster', 'volume barhao'], [num('gain', 'Gain (2 = double)', 2)],
    (c) => { const w = parseWav(c.bytes); const g = pos(c.values.gain, 'Gain', 20); let clipped = 0;
      const out = new Int16Array(w.samples.length);
      w.samples.forEach((s, i) => { const v = s * g; if (Math.abs(v) > 32767) clipped++; out[i] = Math.max(-32767, Math.min(32767, Math.round(v))); });
      return dl(makeWav(w.rate, w.channels, out), 'louder-audio.wav', `Volume ×${r(g)} applied`, clipped ? `${clipped} samples clipped at maximum — try a smaller gain for clean sound` : 'No clipping — clean boost'); }),
  mk('audio-looper', 'Audio Looper', 'Repeat a WAV file several times into one loop file.', ['audio looper', 'loop audio'], [num('times', 'Repeat times (2-50)', 4)],
    (c) => { const w = parseWav(c.bytes); const n = Math.min(50, Math.max(2, Math.round(pos(c.values.times, 'Times', 50))));
      const out = new Int16Array(w.samples.length * n);
      for (let i = 0; i < n; i++) out.set(w.samples, i * w.samples.length);
      return dl(makeWav(w.rate, w.channels, out), 'looped-audio.wav', `Looped ×${n}: ${r(dur(w) * n)} seconds total`, 'Exact repeats, no gap added'); }),
  mk('audio-metadata-viewer', 'Audio Metadata Viewer', 'Read format, duration, sample rate, channels and bitrate of an audio file.', ['audio metadata viewer', 'audio info'], [],
    (c) => { const head = String.fromCharCode(...c.bytes.subarray(0, 4));
      if (head === 'RIFF') { const w = parseWav(c.bytes);
        return { formattedResult: `WAV PCM\nDuration: ${r(dur(w))}s\nSample rate: ${w.rate} Hz\nChannels: ${w.channels}\nBitrate: ${r(w.rate * w.channels * 16 / 1000)} kbps\nSize: ${formatBytes(c.bytes.length)}`, detailText: 'Read from the file header in your browser' }; }
      const isMp3 = head.startsWith('ID3') || (c.bytes[0] === 0xff && (c.bytes[1] & 0xe0) === 0xe0);
      return { formattedResult: `${isMp3 ? 'MP3 audio' : 'Unknown audio format'}\nSize: ${formatBytes(c.bytes.length)}`, detailText: 'Full metadata reading here is for WAV; MP3 tags need a tag parser — stated honestly' }; }),
  mk('audio-format-checker', 'Audio Format Checker', 'Check an audio file’s real format from its header bytes.', ['audio format checker', 'audio format batao'], [],
    (c) => { const h = [...c.bytes.subarray(0, 12)].map((b) => b.toString(16).padStart(2, '0')).join('');
      const kind = h.startsWith('52494646') ? 'WAV (RIFF)' : h.startsWith('494433') || h.startsWith('fffb') || h.startsWith('fff3') ? 'MP3' : h.startsWith('4f676753') ? 'OGG' : h.startsWith('664c6143') ? 'FLAC' : 'Unknown — header not recognised';
      return { formattedResult: `${c.fileName}: ${kind}`, detailText: `Size ${formatBytes(c.bytes.length)} · detected from contents, not the file name` }; }),
  mk('audio-bitrate-calculator', 'Audio Bitrate Calculator', 'Bitrate and file size from sample rate, bit depth, channels and duration.', ['audio bitrate calculator', 'bitrate calculator'],
    [num('rate', 'Sample rate (Hz)', 44100), num('bits', 'Bit depth', 16), num('channels', 'Channels', 2), num('seconds', 'Duration (seconds)', 180)],
    (c) => { const kbps = pos(c.values.rate, 'Sample rate') * pos(c.values.bits, 'Bit depth', 64) * pos(c.values.channels, 'Channels', 32) / 1000;
      const mb = kbps * 1000 * pos(c.values.seconds, 'Duration') / 8 / 1e6;
      return { formattedResult: `Bitrate = ${r(kbps)} kbps\nFile size ≈ ${r(mb)} MB`, detailText: 'Uncompressed PCM maths; MP3/AAC files are far smaller' }; }, { noFile: true }),
  mk('audio-duration-calculator', 'Audio Duration Calculator', 'Duration from file size and bitrate.', ['audio duration calculator'],
    [num('sizeMb', 'File size (MB)', 5), num('kbps', 'Bitrate (kbps)', 128)],
    (c) => { const sec = pos(c.values.sizeMb, 'Size') * 8e6 / (pos(c.values.kbps, 'Bitrate') * 1000);
      return { formattedResult: `Duration ≈ ${Math.floor(sec / 60)} min ${r(sec % 60)} sec (${r(sec)}s)`, detailText: 'Uses decimal MB; variable-bitrate files vary a little' }; }, { noFile: true }),
  mk('tone-generator', 'Tone Generator', 'Generate a pure sine tone WAV at any frequency.', ['tone generator', 'sine tone', 'awaz generator'],
    [num('freq', 'Frequency (Hz)', 440), num('seconds', 'Seconds (max 60)', 3)],
    (c) => { const f = pos(c.values.freq, 'Frequency', 20000), s = Math.min(60, pos(c.values.seconds, 'Seconds', 60));
      return dl(synth(s, (t) => Math.sin(2 * Math.PI * f * t) * 0.6), `tone-${Math.round(f)}hz.wav`, `${r(f)} Hz tone, ${r(s)}s WAV ready`, 'Pure sine wave — keep volume low at high frequencies'); }, { noFile: true }),
  mk('frequency-generator', 'Frequency Generator', 'Generate a frequency sweep WAV from start to end Hz.', ['frequency generator', 'frequency sweep'],
    [num('from', 'Start Hz', 100), num('to', 'End Hz', 1000), num('seconds', 'Seconds (max 60)', 5)],
    (c) => { const a = pos(c.values.from, 'Start', 20000), b = pos(c.values.to, 'End', 20000), s = Math.min(60, pos(c.values.seconds, 'Seconds', 60));
      let phase = 0;
      return dl(synth(s, (t) => { const f = a + (b - a) * (t / s); phase += 2 * Math.PI * f / 22050; return Math.sin(phase) * 0.55; }), 'frequency-sweep.wav', `Sweep ${r(a)} → ${r(b)} Hz over ${r(s)}s`, 'Linear sweep, synthesised WAV download'); }, { noFile: true }),
  ...(['white-noise-generator|White Noise Generator|white', 'brown-noise-generator|Brown Noise Generator|brown', 'pink-noise-generator|Pink Noise Generator|pink',
    'rain-sound-generator|Rain Sound Generator|rain', 'ocean-sound-generator|Ocean Sound Generator|ocean', 'lullaby-generator|Lullaby Generator|lullaby',
    'sleep-sound-mixer|Sleep Sound Mixer|sleep'] as const).map((row) => {
    const [slug, title, kind] = row.split('|');
    return mk(slug, title, `Generate a ${kind} sound WAV for focus or sleep (synthesised, not a recording).`, [title.toLowerCase(), 'sleep sound', 'focus sound'],
      [num('seconds', 'Seconds (max 120)', 30)],
      (c) => { const s = Math.min(120, pos(c.values.seconds, 'Seconds', 120));
        return dl(ambient(kind, s), `${slug}.wav`, `${title}: ${r(s)}s WAV ready`, 'Synthesised in your browser — loop it in any player for longer sessions'); }, { noFile: true });
  }),
  mk('piano', 'Piano', 'Hear any piano note as a WAV tone with its exact frequency.', ['piano online', 'piano note', 'piano bajao'],
    [txt('note', 'Note (e.g. C4, F#3, Eb5)', 'C4'), num('seconds', 'Seconds', 2)],
    (c) => { const f = noteFreq(String(c.values.note)); const s = Math.min(10, pos(c.values.seconds, 'Seconds', 10));
      return dl(synth(s, (t) => (Math.sin(2 * Math.PI * f * t) + 0.4 * Math.sin(4 * Math.PI * f * t) + 0.15 * Math.sin(6 * Math.PI * f * t)) * 0.45 * Math.exp(-1.4 * t)),
        `piano-${String(c.values.note).trim()}.wav`, `${String(c.values.note).trim().toUpperCase()} = ${r(f)} Hz`, 'Piano-like decaying tone with harmonics, synthesised WAV'); }, { noFile: true }),
  mk('guitar-tuner', 'Guitar Tuner', 'Standard guitar string frequencies with a reference tone WAV for one string.', ['guitar tuner', 'guitar tune karo'],
    [txt('string', 'String (E2 A2 D3 G3 B3 E4)', 'E2')],
    (c) => { const strings: Record<string, number> = { E2: 82.41, A2: 110, D3: 146.83, G3: 196, B3: 246.94, E4: 329.63 };
      const key = String(c.values.string).trim().toUpperCase(); const f = strings[key];
      if (!f) throw new Error('Pick one string: E2, A2, D3, G3, B3 or E4.');
      return dl(synth(4, (t) => Math.sin(2 * Math.PI * f * t) * 0.6 * Math.exp(-0.5 * t)), `guitar-${key}.wav`,
        `String ${key} = ${f} Hz\nAll strings: E2 82.41 · A2 110 · D3 146.83 · G3 196 · B3 246.94 · E4 329.63 Hz`,
        'Play the reference tone and tune your string to match — this shell cannot listen to your guitar'); }, { noFile: true }),
  mk('beat-maker', 'Beat Maker', 'Make a drum beat WAV from a kick/snare/hat pattern.', ['beat maker', 'drum beat banao'],
    [txt('pattern', 'Pattern (K=kick S=snare H=hat -=rest)', 'K-H-S-H-K-H-S-H-'), num('bpm', 'BPM', 120)],
    (c) => { const pat = String(c.values.pattern).trim().toUpperCase();
      if (!/^[KSH-]+$/.test(pat) || pat.length > 64) throw new Error('Pattern uses only K, S, H and - (max 64 steps).');
      const step = 60 / pos(c.values.bpm, 'BPM', 300) / 2;
      seed = 424242;
      return dl(synth(pat.length * step, (t) => { const i = Math.floor(t / step), ph = t - i * step, ch = pat[i];
        if (ch === 'K') return Math.sin(2 * Math.PI * (120 - 60 * Math.min(1, ph * 8)) * ph) * Math.exp(-18 * ph) * 0.9;
        if (ch === 'S') return noise() * Math.exp(-22 * ph) * 0.6;
        if (ch === 'H') return noise() * Math.exp(-60 * ph) * 0.3;
        return 0; }), 'beat.wav', `Beat ready: ${pat.length} steps at ${r(Number(c.values.bpm))} BPM`, 'Synthesised drums — K kick, S snare, H hat, - rest'); }, { noFile: true }),
  mk('drum-machine', 'Drum Machine', 'Generate a classic 16-step drum loop WAV at your BPM.', ['drum machine', 'drum loop'],
    [num('bpm', 'BPM', 128), num('bars', 'Bars (1-8)', 2)],
    (c) => { const bpm = pos(c.values.bpm, 'BPM', 300), bars = Math.min(8, Math.max(1, Math.round(pos(c.values.bars, 'Bars', 8))));
      const pat = 'K-H-S-H-K-K-S-H-'.repeat(bars); const step = 60 / bpm / 2; seed = 777;
      return dl(synth(pat.length * step, (t) => { const i = Math.floor(t / step), ph = t - i * step, ch = pat[i];
        if (ch === 'K') return Math.sin(2 * Math.PI * (120 - 60 * Math.min(1, ph * 8)) * ph) * Math.exp(-18 * ph) * 0.9;
        if (ch === 'S') return noise() * Math.exp(-22 * ph) * 0.6;
        if (ch === 'H') return noise() * Math.exp(-60 * ph) * 0.3;
        return 0; }), 'drum-loop.wav', `${bars} bar(s) at ${r(bpm)} BPM loop ready`, 'Classic kick/hat/snare pattern, synthesised WAV'); }, { noFile: true }),
  mk('subtitle-converter', 'Subtitle Converter', 'Convert subtitles between SRT and WebVTT formats.', ['subtitle converter', 'srt to vtt', 'vtt to srt'],
    [area('subs', 'Paste SRT or VTT subtitles', '1\n00:00:01,000 --> 00:00:03,000\nAssalam-o-Alaikum, welcome!\n\n2\n00:00:04,000 --> 00:00:06,500\nToday we learn tools.')],
    (c) => { const src = String(c.values.subs ?? '').trim();
      if (!src) throw new Error('Paste subtitles first.');
      const isVtt = /^WEBVTT/.test(src);
      const cues = [...src.matchAll(/(\d{2}:\d{2}:\d{2}[.,]\d{3})\s*-->\s*(\d{2}:\d{2}:\d{2}[.,]\d{3})[^\n]*\n([\s\S]*?)(?=\n\s*\n|\s*$)/g)];
      if (!cues.length) throw new Error('No subtitle cues found — check the timestamp format 00:00:01,000 --> 00:00:03,000.');
      const out = isVtt
        ? cues.map((m, i) => `${i + 1}\n${m[1].replace('.', ',')} --> ${m[2].replace('.', ',')}\n${m[3].trim()}`).join('\n\n')
        : `WEBVTT\n\n${cues.map((m) => `${m[1].replace(',', '.')} --> ${m[2].replace(',', '.')}\n${m[3].trim()}`).join('\n\n')}`;
      const bytes = new TextEncoder().encode(out);
      return { formattedResult: out, detailText: `${cues.length} cue(s) converted ${isVtt ? 'VTT → SRT' : 'SRT → VTT'}`, downloadBytes: bytes, downloadName: isVtt ? 'subtitles.srt' : 'subtitles.vtt', downloadMime: 'text/plain' }; }, { noFile: true }),
  mk('video-bitrate-calculator', 'Video Bitrate Calculator', 'Video bitrate needed for a target file size and duration.', ['video bitrate calculator'],
    [num('sizeMb', 'Target size (MB)', 100), num('minutes', 'Duration (minutes)', 10), num('audioKbps', 'Audio bitrate (kbps)', 128)],
    (c) => { const total = pos(c.values.sizeMb, 'Size') * 8e6 / (pos(c.values.minutes, 'Duration') * 60) / 1000;
      const video = total - nonNeg(c.values.audioKbps, 'Audio bitrate');
      if (video <= 0) throw new Error('Target size is too small for that audio bitrate — increase size or lower audio.');
      return { formattedResult: `Total bitrate ≈ ${r(total)} kbps\nVideo bitrate ≈ ${r(video)} kbps (${r(video / 1000)} Mbps)`, detailText: 'Decimal MB; container overhead adds a little' }; }, { noFile: true }),
  mk('video-size-calculator', 'Video Size Calculator', 'Video file size from bitrate and duration.', ['video size calculator', 'video file size'],
    [num('videoMbps', 'Video bitrate (Mbps)', 8), num('audioKbps', 'Audio bitrate (kbps)', 128), num('minutes', 'Duration (minutes)', 10)],
    (c) => { const mb = (pos(c.values.videoMbps, 'Video bitrate') * 1e6 + nonNeg(c.values.audioKbps, 'Audio bitrate') * 1000) * pos(c.values.minutes, 'Duration') * 60 / 8 / 1e6;
      return { formattedResult: `File size ≈ ${r(mb)} MB (${r(mb / 1000)} GB)`, detailText: 'Before container overhead; variable bitrate varies' }; }, { noFile: true }),
  mk('video-duration-calculator', 'Video Duration Calculator', 'How long a video is from file size and total bitrate.', ['video duration calculator'],
    [num('sizeMb', 'File size (MB)', 500), num('mbps', 'Total bitrate (Mbps)', 10)],
    (c) => { const sec = pos(c.values.sizeMb, 'Size') * 8 / pos(c.values.mbps, 'Bitrate');
      return { formattedResult: `Duration ≈ ${Math.floor(sec / 3600)}h ${Math.floor(sec % 3600 / 60)}m ${r(sec % 60)}s`, detailText: 'Decimal MB/Mbps maths' }; }, { noFile: true }),
];

export const tools = [...specs, ...audioMega, ...subtitleMega, ...audioMega3, ...audioResearch, ...fileMega95].map((spec) => createFileTool(spec));
export default tools;
