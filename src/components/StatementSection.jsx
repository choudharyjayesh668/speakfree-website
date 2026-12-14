import { GEMINI_TERMS_URL } from '../data/speakfree';

export function StatementSection() {
  return (
    <section className="section statement" id="privacy-statement" data-moment="word-highlight" aria-labelledby="privacy-h">
      <div className="wrap">
        <h2 id="privacy-h">Your key. Your control.</h2>
        <p className="mo-wh__text">
          Your key lives in <strong>macOS Keychain</strong>. SpeakFree sends your recording directly to Google Gemini, without a SpeakFree server in between.
        </p>
        <div className="sf-privacy-note">
          <p>
            Recording starts only when you dictate. Gemini receives your audio and any language or vocabulary hints.
            Your clipboard, window contents and custom dictionary stay on your Mac. Local history is off by default.
          </p>
          <p>
            Google may use free-tier requests to improve its products. Keep sensitive information out of free-tier dictation.{' '}
            <a href={GEMINI_TERMS_URL}>Gemini API terms</a>
          </p>
        </div>
      </div>
    </section>
  );
}
