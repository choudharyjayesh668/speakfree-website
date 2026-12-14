import { useEffect, useState } from 'react';
import { ArrowDown, ArrowUpRight, Moon, Sun } from 'lucide-react';
import { REPO_URL } from '../data/speakfree';

const THEME_STORAGE_KEY = 'speakfree-theme';

function keepMenuFocus(event) {
  const header = event.currentTarget;
  if (event.key !== 'Tab' || !header.classList.contains('is-open')) return;

  const first = header.querySelector('.nav__link');
  const last = header.querySelector('.nav__toggle');
  if (event.target === (event.shiftKey ? first : last)) {
    event.preventDefault();
    (event.shiftKey ? last : first).focus();
  }
}

function getInitialTheme() {
  if (typeof document === 'undefined') return 'dark';
  const attr = document.documentElement.dataset.theme;
  if (attr === 'light' || attr === 'dark') return attr;
  try {
    const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (saved === 'light' || saved === 'dark') return saved;
  } catch {
    // Ignore storage access restrictions
  }
  return 'dark';
}

export function Navbar() {
  const [theme, setTheme] = useState(getInitialTheme);

  useEffect(() => {
    const root = document.documentElement;
    root.dataset.theme = theme;
    root.dataset.tone = theme;
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', theme === 'light' ? '#FCFCFC' : '#101014');
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Ignore storage access restrictions
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme((current) => (current === 'dark' ? 'light' : 'dark'));
  };

  return (
    <header className="nav nav--centre" onKeyDown={keepMenuFocus}>
      <div className="wrap nav__bar">
        <a className="skip-link" href="#top">Skip to content</a>

        <a className="nav__logo" href="#top">
          <img
            src="/logo-mark.png"
            alt=""
            className="sf-brand-icon"
            width="32"
            height="32"
          />
          <span>SpeakFree</span>
        </a>

        <nav className="nav__links" aria-label="Main">
          <div className="nav__item">
            <a className="nav__link" href="#features">Features</a>
          </div>
          <div className="nav__item">
            <a className="nav__link" href={REPO_URL} target="_blank" rel="noreferrer">
              <span>GitHub</span>
              <ArrowUpRight className="sf-nav-ext" size={14} strokeWidth={1.8} aria-hidden="true" />
            </a>
          </div>
        </nav>

        <div className="nav__actions">
          <button
            type="button"
            className="sf-theme-btn"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            aria-pressed={theme === 'light'}
            title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            {theme === 'dark' ? (
              <Sun size={18} strokeWidth={1.75} aria-hidden="true" />
            ) : (
              <Moon size={18} strokeWidth={1.75} aria-hidden="true" />
            )}
          </button>
          <a className="btn btn--primary sf-nav-cta" href="#installation">
            <span>Download</span>
            <ArrowDown className="sf-nav-cta-arrow" size={16} strokeWidth={2} aria-hidden="true" />
          </a>
        </div>

        <button
          className="nav__toggle"
          type="button"
          aria-expanded="false"
          aria-label="Menu"
          onClick={(event) => {
            const button = event.currentTarget;
            if (button.getAttribute('aria-expanded') === 'true') {
              button.closest('header').querySelector('.nav__link').focus();
            }
          }}
        >
          <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
            <path d="M2 5h14M2 13h14" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          </svg>
        </button>
      </div>
    </header>
  );
}
