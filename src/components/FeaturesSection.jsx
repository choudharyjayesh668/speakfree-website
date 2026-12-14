const FEATURES = [
  ['Global dictation', 'Dictate in apps from Safari to VS Code.'],
  ['Multilingual support', 'Speak in English, Hindi, Hinglish and other languages.'],
  ['Intelligent transcription', 'Gemini removes filler words and adds punctuation.'],
  ['Native macOS app', 'Keep SpeakFree in your menu bar.'],
  ['Hold or toggle', 'Hold Fn or tap it to start and stop.'],
  ['Your own API key', 'Use the Gemini key from your Google project.'],
];

export function FeaturesSection() {
  return (
    <section className="section" id="features" aria-labelledby="features-h">
      <div className="wrap">
        <h2 id="features-h">Features</h2>
        <dl className="sf-feat-grid">
          {FEATURES.map(([title, detail]) => (
            <div key={title}>
              <dt>{title}</dt>
              <dd>{detail}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
