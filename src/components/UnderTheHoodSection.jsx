import { REPO_URL } from '../data/speakfree';

const shortcutExcerpt = [
  'static func capture() -> FocusCaptureResult {',
  '    guard let app = NSWorkspace.shared.frontmostApplication, app.processIdentifier != getpid() else {',
  '        return .noEditableTarget',
  '    }',
  '    let pid = app.processIdentifier',
  '    let bundleID = app.bundleIdentifier',
  '    enableManualAccessibility(pid: pid)',
  '    let element = focusedElement(pid)',
  '    let windowFrame = focusedWindowFrame(pid)',
  '    let descriptor = describe(bundleID: bundleID, element: element, hasFocusedWindow: windowFrame != nil)',
];

const implementationNotes = [
  ['Active app and field', 'AppKit finds the frontmost app; Accessibility APIs inspect its focused control.'],
  ['Text insertion', 'Accessibility APIs target editable fields, with a paste fallback when direct insertion is unavailable.'],
  ['Gemini transcription', 'SpeakFree sends temporary audio to Google Gemini and inserts the returned text.'],
  ['API key storage', 'Your Gemini API key is stored locally in macOS Keychain.'],
];

export function UnderTheHoodSection() {
  return (
    <section className="section" id="under-the-hood" aria-labelledby="hood-h">
      <div className="wrap sf-underhood-shell">
        <div className="sf-underhood-frame" data-circle-reveal>
          <div className="sf-underhood">
          <header className="sf-underhood-intro">
          <div>
            <p className="sf-underhood-kicker">Under the hood</p>
          <h2 id="hood-h">Swift and macOS APIs.</h2>
          </div>
          <p>SpeakFree combines SwiftUI with native event and accessibility APIs to dictate into the app you’re using.</p>
          </header>

          <div className="sf-underhood-grid">
          <figure className="sf-code-sample">
            <figcaption>
              <span><span aria-hidden="true">&lt;/&gt;</span> Sources/SystemIntegration.swift</span>
              <a href={`${REPO_URL}/blob/main/Sources/SpeakFree/SystemIntegration.swift`}>View file ↗</a>
            </figcaption>
            <pre><code>{shortcutExcerpt.map((line, index) => (
              <span className="sf-code-line" key={`${index}-${line}`}>
                <span className="sf-code-number" aria-hidden="true">{index + 1}</span>
                <span>{line || ' '}</span>
              </span>
            ))}</code></pre>
          </figure>

          <div className="sf-underhood-notes">
            {implementationNotes.map(([title, detail]) => (
              <article key={title}>
                <h3>{title}</h3>
                <p>{detail}</p>
              </article>
            ))}
          </div>
          </div>

          <nav className="sf-developer-resources" aria-labelledby="developer-resources-heading">
          <h3 id="developer-resources-heading">Developer resources</h3>
          <div className="sf-inline-links">
            <a href={`${REPO_URL}/blob/main/README.md`}>README</a>
            <a href={`${REPO_URL}/blob/main/docs/architecture.md`}>Architecture</a>
            <a href={`${REPO_URL}/blob/main/docs/performance.md`}>Models and pricing</a>
            <a href={`${REPO_URL}/blob/main/docs/testing.md`}>Testing</a>
            <a href={`${REPO_URL}/blob/main/Sources/SpeakFreeCore/Preferences.swift#L34-L52`}>Shortcut source</a>
            <a href={`${REPO_URL}/blob/main/Sources/SpeakFree/SystemIntegration.swift`}>Text insertion source</a>
            <a href={REPO_URL}>GitHub ↗</a>
          </div>
          </nav>
          </div>
        </div>
      </div>
    </section>
  );
}
