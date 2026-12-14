import { REPO_URL } from '../data/speakfree';

export function Footer() {
  return (
    <footer className="sf-footer ground-inverse" id="contact">
      <div className="wrap">
        <a className="nav__logo" href="#top">
          <img src="/logo-mark.png" alt="" className="sf-brand-icon" width="28" height="28" />
          SpeakFree
        </a>
        <div className="sf-inline-links">
          <a href={REPO_URL}>GitHub</a>
          <a href={`${REPO_URL}/blob/main/LICENSE`}>MIT License</a>
          <a href="#privacy-statement">Privacy</a>
          <a href={`${REPO_URL}/blob/main/SECURITY.md`}>Security</a>
        </div>
        <small>© 2026 SpeakFree contributors</small>
      </div>
    </footer>
  );
}
