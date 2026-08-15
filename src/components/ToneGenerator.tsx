"use client";

import { useState, useRef, useCallback, useEffect } from "react";
import { FiPlay, FiSquare, FiDownload } from "react-icons/fi";

interface Props { locale?: string; }

type WaveType = "sine" | "square" | "sawtooth" | "triangle";

const WAVE_LABELS: Record<WaveType, { es: string; en: string }> = {
  sine: { es: "Seno", en: "Sine" },
  square: { es: "Cuadrada", en: "Square" },
  sawtooth: { es: "Sierra", en: "Sawtooth" },
  triangle: { es: "Triángulo", en: "Triangle" },
};

function formatBytes(bytes: number): string {
  if (bytes === 0) return "0 B";
  const k = 1024;
  const sizes = ["B", "KB", "MB", "GB"];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return `${parseFloat((bytes / Math.pow(k, i)).toFixed(1))} ${sizes[i]}`;
}

// Encodes a mono Float32 buffer as a 16-bit PCM WAV file — no external
// dependency needed, the header is small and fixed-format.
function encodeWav(samples: Float32Array, sampleRate: number): Blob {
  const buffer = new ArrayBuffer(44 + samples.length * 2);
  const view = new DataView(buffer);

  const writeString = (offset: number, s: string) => {
    for (let i = 0; i < s.length; i++) view.setUint8(offset + i, s.charCodeAt(i));
  };

  writeString(0, "RIFF");
  view.setUint32(4, 36 + samples.length * 2, true);
  writeString(8, "WAVE");
  writeString(12, "fmt ");
  view.setUint32(16, 16, true);
  view.setUint16(20, 1, true);
  view.setUint16(22, 1, true);
  view.setUint32(24, sampleRate, true);
  view.setUint32(28, sampleRate * 2, true);
  view.setUint16(32, 2, true);
  view.setUint16(34, 16, true);
  writeString(36, "data");
  view.setUint32(40, samples.length * 2, true);

  let offset = 44;
  for (let i = 0; i < samples.length; i++) {
    const s = Math.max(-1, Math.min(1, samples[i]));
    view.setInt16(offset, s < 0 ? s * 0x8000 : s * 0x7fff, true);
    offset += 2;
  }

  return new Blob([buffer], { type: "audio/wav" });
}

export default function ToneGenerator({ locale = "es" }: Props) {
  const isEs = locale === "es";

  const [waveType, setWaveType] = useState<WaveType>("sine");
  const [frequency, setFrequency] = useState(440);
  const [duration, setDuration] = useState(3);
  const [volume, setVolume] = useState(50);
  const [playing, setPlaying] = useState(false);

  const audioCtxRef = useRef<AudioContext | null>(null);
  const oscRef = useRef<OscillatorNode | null>(null);
  const gainRef = useRef<GainNode | null>(null);

  const [resultUrl, setResultUrl] = useState<string | null>(null);
  const resultUrlRef = useRef<string | null>(null);
  const [resultSize, setResultSize] = useState(0);

  useEffect(() => {
    return () => {
      if (oscRef.current) { try { oscRef.current.stop(); } catch { /* ignore */ } }
      if (audioCtxRef.current) { try { audioCtxRef.current.close(); } catch { /* ignore */ } }
      if (resultUrlRef.current) URL.revokeObjectURL(resultUrlRef.current);
    };
  }, []);

  const setResultUrlSafe = (url: string | null) => {
    if (resultUrlRef.current) URL.revokeObjectURL(resultUrlRef.current);
    resultUrlRef.current = url;
    setResultUrl(url);
  };

  const stopTone = useCallback(() => {
    if (oscRef.current) {
      try { oscRef.current.stop(); } catch { /* ignore */ }
      oscRef.current = null;
    }
    setPlaying(false);
  }, []);

  const playTone = useCallback(() => {
    if (!audioCtxRef.current) {
      audioCtxRef.current = new AudioContext();
    }
    const ctx = audioCtxRef.current;
    if (ctx.state === "suspended") ctx.resume();

    if (oscRef.current) { try { oscRef.current.stop(); } catch { /* ignore */ } }

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = waveType;
    osc.frequency.value = frequency;
    gain.gain.value = volume / 100;
    osc.connect(gain);
    gain.connect(ctx.destination);

    oscRef.current = osc;
    gainRef.current = gain;
    setPlaying(true);
    osc.start();
    osc.onended = () => setPlaying(false);
    osc.stop(ctx.currentTime + duration);
  }, [waveType, frequency, duration, volume]);

  const renderWav = useCallback(async () => {
    const sampleRate = 44100;
    const numSamples = Math.floor(sampleRate * duration);
    const samples = new Float32Array(numSamples);
    const amp = volume / 100;
    const twoPiF = 2 * Math.PI * frequency;

    for (let i = 0; i < numSamples; i++) {
      const t = i / sampleRate;
      const phase = (twoPiF * t) % (2 * Math.PI);
      let v = 0;
      switch (waveType) {
        case "sine": v = Math.sin(phase); break;
        case "square": v = phase < Math.PI ? 1 : -1; break;
        case "sawtooth": v = (phase / Math.PI) - 1; break;
        case "triangle": v = phase < Math.PI ? (2 * phase / Math.PI) - 1 : 3 - (2 * phase / Math.PI); break;
      }
      // Short fade in/out to avoid a click at the edges of the rendered clip.
      const fadeLen = Math.min(sampleRate * 0.01, numSamples / 4);
      let env = 1;
      if (i < fadeLen) env = i / fadeLen;
      else if (i > numSamples - fadeLen) env = (numSamples - i) / fadeLen;
      samples[i] = v * amp * env;
    }

    const blob = encodeWav(samples, sampleRate);
    const url = URL.createObjectURL(blob);
    setResultUrlSafe(url);
    setResultSize(blob.size);
  }, [waveType, frequency, duration, volume]);

  const btnToggle = (active: boolean) =>
    `rounded-lg border px-3 py-2 text-sm font-medium transition-colors ${
      active
        ? "border-primary/50 bg-primary/10 text-primary"
        : "border-border/30 bg-surface/60 text-text-muted hover:text-text"
    }`;

  return (
    <div className="space-y-5">
      <div className="space-y-5 rounded-xl border border-border/20 bg-surface/30 p-5">
        <div>
          <label className="mb-2 block text-sm font-medium text-text-muted">{isEs ? "Tipo de onda" : "Wave type"}</label>
          <div className="flex flex-wrap gap-2">
            {(Object.keys(WAVE_LABELS) as WaveType[]).map((w) => (
              <button key={w} onClick={() => setWaveType(w)} className={btnToggle(waveType === w)}>
                {isEs ? WAVE_LABELS[w].es : WAVE_LABELS[w].en}
              </button>
            ))}
          </div>
        </div>

        <div>
          <div className="mb-1 flex items-baseline justify-between">
            <label className="text-sm font-medium text-text-muted">{isEs ? "Frecuencia" : "Frequency"}</label>
            <span className="text-sm text-primary">{frequency} Hz</span>
          </div>
          <input
            type="range" min="20" max="20000" step="1" value={frequency}
            onChange={(e) => setFrequency(parseInt(e.target.value, 10))}
            className="w-full accent-primary"
          />
          <input
            type="number" min="20" max="20000" value={frequency}
            onChange={(e) => setFrequency(Math.max(20, Math.min(20000, parseInt(e.target.value, 10) || 440)))}
            className="mt-2 w-full rounded-lg border border-border/30 bg-surface/60 px-3 py-2 text-sm text-text"
          />
          <p className="mt-1 text-xs text-text-muted/50">
            {isEs ? "El oído humano percibe entre 20 Hz (grave) y 20.000 Hz (agudo). A440 (nota La) = 440 Hz." : "The human ear perceives between 20 Hz (low) and 20,000 Hz (high). A440 (note A) = 440 Hz."}
          </p>
        </div>

        <div>
          <div className="mb-1 flex items-baseline justify-between">
            <label className="text-sm font-medium text-text-muted">{isEs ? "Duración" : "Duration"}</label>
            <span className="text-sm text-primary">{duration}s</span>
          </div>
          <input
            type="range" min="0.5" max="60" step="0.5" value={duration}
            onChange={(e) => setDuration(parseFloat(e.target.value))}
            className="w-full accent-primary"
          />
        </div>

        <div>
          <div className="mb-1 flex items-baseline justify-between">
            <label className="text-sm font-medium text-text-muted">{isEs ? "Volumen" : "Volume"}</label>
            <span className="text-sm text-primary">{volume}%</span>
          </div>
          <input
            type="range" min="0" max="100" step="1" value={volume}
            onChange={(e) => setVolume(parseInt(e.target.value, 10))}
            className="w-full accent-primary"
          />
        </div>

        <div className="flex flex-wrap gap-3">
          <button
            onClick={playing ? stopTone : playTone}
            className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-primary/30 bg-primary/10 px-4 py-3 text-sm font-semibold text-primary transition-colors hover:bg-primary/20"
          >
            {playing ? <><FiSquare /> {isEs ? "Detener" : "Stop"}</> : <><FiPlay /> {isEs ? "Reproducir" : "Play"}</>}
          </button>
          <button
            onClick={renderWav}
            className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-border/30 bg-surface/60 px-4 py-3 text-sm font-semibold text-text-muted transition-colors hover:border-border/60 hover:text-text"
          >
            <FiDownload /> {isEs ? "Generar WAV" : "Generate WAV"}
          </button>
        </div>
      </div>

      {resultUrl && (
        <div className="space-y-3 rounded-xl border border-primary/30 bg-primary/5 p-5">
          <p className="text-sm font-semibold text-primary">{isEs ? "Listo" : "Done"}</p>
          <audio src={resultUrl} controls className="w-full" />
          <div className="flex items-center justify-between">
            <p className="text-xs text-text-muted">{formatBytes(resultSize)}</p>
            <a
              href={resultUrl}
              download={`tone_${waveType}_${frequency}hz.wav`}
              className="flex items-center gap-2 rounded-xl border border-primary/30 bg-primary/10 px-4 py-2 text-sm font-semibold text-primary transition-colors hover:bg-primary/20"
            >
              <FiDownload /> {isEs ? "Descargar" : "Download"}
            </a>
          </div>
        </div>
      )}
    </div>
  );
}
