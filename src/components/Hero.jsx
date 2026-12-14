import { useEffect, useId, useState } from 'react';
import { Globe } from 'lucide-react';
import { REPO_URL } from '../data/speakfree';

const WAVE_HEIGHTS = [4, 8, 6, 14, 22, 12, 32, 44, 24, 16, 30, 52, 38, 16, 26, 40, 24, 14, 30, 20, 10, 14, 8, 4];

function DictationPreview() {
  const [phase, setPhase] = useState('ready');
  const gradientId = useId();
  const recording = phase === 'recording';

  useEffect(() => {
    if (!recording) return;
    const timer = window.setTimeout(() => setPhase('formatted'), 1100);
    return () => window.clearTimeout(timer);
  }, [recording]);

  return (
    <section id="demo" aria-labelledby="demo-h" className="hero-visual sf-hero-preview" data-visual data-recording={recording}>
      <div className="sf-hero-preview__header">
        <h2 id="demo-h">See SpeakFree in action</h2>
        <p className="sf-hero-status" role="status">
          <span aria-hidden="true" />
          {recording ? 'Playing' : phase === 'formatted' ? 'Done' : 'Demo'}
        </p>
      </div>

      <div className="sf-hero-capture">
        <button
          type="button"
          className="sf-hero-key"
          aria-label="Fn, play simulated dictation"
          aria-disabled={recording}
          onClick={() => setPhase('recording')}
        >
          <Globe size={22} strokeWidth={1.5} aria-hidden="true" />
          <span aria-hidden="true">fn</span>
        </button>

        <svg className="sf-hero-wave" viewBox="0 0 232 56" aria-hidden="true">
          <defs>
            <linearGradient id={gradientId} gradientUnits="userSpaceOnUse" x1="0" x2="232" y1="0" y2="0">
              <stop offset="0" stopColor="#4285F4" />
              <stop offset=".54" stopColor="#8E9AFF" />
              <stop offset="1" stopColor="#A78BFA" />
            </linearGradient>
          </defs>
          <g fill={`url(#${gradientId})`}>
            {WAVE_HEIGHTS.map((height, index) => (
              <rect
                key={index}
                x={index * 10}
                y={(56 - height) / 2}
                width="2.5"
                height={height}
                rx="1.25"
              />
            ))}
          </g>
        </svg>
        <p className="sf-hero-preview__hint">Click Fn to try the demo. Your mic stays off.</p>
      </div>

      <div className="sf-hero-transcript">
        <p><span className="sr-only">Spoken</span>“um can we meet friday at three”</p>
        <p className="sf-hero-transcript__output" aria-hidden={recording}>
          <span className="sr-only">Formatted</span>
          Can we meet Friday at 3?
        </p>
      </div>
    </section>
  );
}

export function Hero() {
  return (
    <div className="hero hero--split sf-hero" data-enter>
      <div className="wrap">
        <div className="hero-text sf-hero-layout">
          <section id="hero" className="hero-copy" aria-labelledby="hero-h">
            <h1 id="hero-h">Your voice. <br />No limits.</h1>
            <p className="hero__lead">
              Speak naturally. Turn your voice into text in any Mac app with intelligent dictation powered by Google Gemini.
            </p>
            <div className="btn-row">
              <a className="btn btn--primary" href="#installation">Download SpeakFree</a>
              <a className="btn btn--secondary" href={REPO_URL} target="_blank" rel="noreferrer">
                GitHub <span aria-hidden="true">↗</span>
              </a>
            </div>
            <p className="sf-hero-note">macOS 13+ · Apple Silicon and Intel · Source download</p>
          </section>
          <DictationPreview />
        </div>
      </div>
    </div>
  );
}
