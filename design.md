# SpeakFree Website Design Specification (`design.md`)

This document captures the visual analysis of the Taste Skill reference website (`https://www.tasteskill.dev/#top`), the verified facts and assets from the official SpeakFree repository (`https://github.com/choudharyjayesh668/speakfree`), and the design system derived for the SpeakFree product website.

---

## 1. Reference Website Design Analysis (`https://www.tasteskill.dev/#top`)

Directly observed from inspecting the live HTML, compiled stylesheet (`_next/static/chunks/09dcwmglcyblz.css`), and rendered screenshots (`1440x900` desktop and `390x844` mobile):

- **Overall art direction:** Editorial warm-paper product site with high-contrast ink typography, single-pixel hairline surfaces, restrained warm drop shadows, and deliberate alternation between atmospheric dark gradients (hero/footer) and crisp elevated white cards on warm cream paper.
- **Navigation design:** Fixed top bar (`50px` floating pill on tasteskill.dev; `system.css` uses an opaque fixed full-width `72px` bar on desktop / `56px` on mobile with a 1px hairline border). Minimal single-word links (`Docs`, `Guide`, `Changelog`, `Blog`), brand mark on the left, and a single crisp primary action on the right.
- **Typography, weights, sizes, letter spacing:**
  - Directly observed on `tasteskill.dev`: `"Google Sans Flex"` with `font-variation-settings: "ROND" 100` for display/body and `"Google Sans Code"` for terminal/code blocks.
  - Display headings use tight negative tracking (`-0.042em` on `h1`, `-0.035em` on `h2`), balanced wrapping (`text-wrap: balance`), and weight `500`–`600` (not ultra-bold `700`/`800`).
  - Body text is `16px`–`17px` (`line-height: 1.55`–`1.62`), muted secondary text uses ink opacity (`~62%` ink).
- **Background and foreground colors (directly observed on `tasteskill.dev`):**
  - Warm cream paper `--cream: #f8f4ee`
  - Sunk warm neutral `--sunk: #f3eee7`
  - Elevated card surface `--surface: #ffffff`
  - Primary ink `--ink: #1a0e08`, deep dark ground `--ink-deep: #140a05`
  - Reference site accent (Taste Skill brand): `--orange: #ff5b14`, `--orange-hot: #ff7a2e`, `--peach: #ffc9a3`, `--label: #c2410c`
- **Content width and grid system:**
  - Directly observed on `tasteskill.dev`: `.wrap` (`880px`), `.wrap-wide` (`1080px`), `--gutter: 24px` (`16px` mobile).
  - Taste Skill 2.5.1 `system.css` system grid: `.wrap` (`min(100% - 2 * var(--gut), 1280px)`), 12-column grid with `24px` gap (`12px` mobile), equal left/right edges at `x = 80px` and `x = 1360px` (`1440px` desktop).
- **Section spacing and visual rhythm:**
  - Generous vertical breathing room (`padding-top: 120px`–`144px`), one distinct idea per section, alternating elevated white surfaces (`1px` hairline ring + soft warm shadow) and dark atmospheric code/terminal blocks.
- **Hero composition:**
  - Directly observed: Above-the-fold composition with crisp word-masked entrance (`hero-word`), concise category headline, clear supporting sentence, primary CTA + dark inline CLI install block with copy feedback, and interactive showcase frame below.
- **Borders, shadows, and corner radii:**
  - `--ring: 0 0 0 1px #140a050d`
  - `--shadow-card: var(--ring), 0 1px 2px #140a050a, 0 18px 40px -28px #501e0540`
  - `--shadow-lift: 0 0 0 1px #140a0514, 0 1px 2px #140a050d, 0 24px 44px -26px #501e0557`
  - Soft radii (`8px`–`12px` buttons/controls, `20px`–`24px` cards/frames).
- **Button styling:**
  - `44px`–`48px` height, `11px` radius (or `--r-btn: 8px` in `system.css`), `font-weight: 500`, `1px` lift on hover, `translateY(1px) scale(.985)` press feedback, trailing arrow translating `3px` right on hover.
- **Terminal and code presentation:**
  - Deep espresso-dark container (`#140a05`), subtle border (`1px solid #ffffff1f`), monospace font (`13.5px`–`14px`), optional `$` prompt prefix, dedicated square copy button (`36px x 36px`) that swaps clipboard icon to checkmark for 1.8s.
- **Animation and scroll behavior:**
  - One-shot hero word/element entrance (`cubic-bezier(.16, 1, .3, 1)` / `cubic-bezier(.22, 1, .36, 1)`), subtle hover transitions (`140ms` in, `200ms` out), zero scroll-jacking, zero card scroll-reveal bloat, full `prefers-reduced-motion` support.
- **Footer composition:**
  - Deep dark anchor (`#140a05`) with strong closing CTA, multi-column documentation/links directory, and oversized brand wordmark / legal row.

---

## 2. Extracted Design Tokens & SpeakFree Adaptation

Separation of observed reference tokens vs. SpeakFree design decisions:

| Token | Reference (`tasteskill.dev`) | SpeakFree Decision | Rationale |
|---|---|---|---|
| `--p-bg` / `--sf-bg-primary` | `#f8f4ee` (warm cream) | `#101014` | Deep obsidian canvas matching the dark macOS app aesthetic and squircle `Logo.png` |
| `--p-surface` / `--sf-bg-secondary` | `#ffffff` / `#f3eee7` | `#1B1B23` | Elevated secondary dark surface for cards, command bars, and `.ground-surface` |
| `--p-ink` / `--sf-text-primary` | `#1a0e08` / `#140a05` | `#F0F2F8` | >= 15:1 contrast on `#101014` and `#1B1B23` |
| `--p-muted` / `--sf-text-secondary` | `#1a0e089e` | `#A3A3B5` | >= 6.8:1 contrast on `#101014` and `#1B1B23` |
| `--p-accent` / `--sf-accent-primary` | `#ff5b14` (Taste Skill orange) | `#4285F4` | Gemini-inspired primary blue accent for primary actions and focus rings |
| `--p-accent-ink` / `--p-action-ink` | `#ffffff` | `#101014` | >= 5.3:1 contrast on `#4285F4` buttons |
| `--sf-accent-periwinkle` | — | `#8E9AFF` | Gemini periwinkle accent for AI badges, prompt glyphs, and diagram pulses |
| `--sf-accent-violet` | — | `#A78BFA` | Gemini violet accent reserved for gradient endpoints and transcribing states |
| `--sf-recording` | — | `#D96570` | Muted coral-rose recording indicator for active `Fn` capture & live waveform |
| `--sf-border` / `--line` | `#140a050d` | `#30303D` | Crisp 1px hairline border across cards, tables, code blocks, and dividers |
| `--sf-gemini-gradient` | — | `linear-gradient(135deg, #4285F4, #8E9AFF, #A78BFA)` | Restrained gradient reserved for waveform bars and selected AI elements |
| `--p-inv-bg` / `--p-inv-surface` | `#140a05` / `#211710` | `#101014` / `#1B1B23` | Keeps `#under-the-hood` and `footer` unified in the dark editorial palette with `#30303D` borders |
| `--p-inv-ink` / `--p-inv-muted` | `#f8f4ee` | `#F0F2F8` / `#A3A3B5` | High-contrast text on dark sections |
| `--font-display` / `--font-text` | `"Google Sans Flex"` | `"Google Sans Flex", system-ui, sans-serif` | Matches reference website (`ROND` 100 axis, weights 400–600) |
| `--font-mono` | `"Google Sans Code"` | `"Google Sans Code", ui-monospace, monospace` | Matches reference website for CLI commands, Fn keycaps, and Swift excerpts |
| `--r-sm` / `--r-md` / `--r-lg` | `8px / 12px / 24px` | `8px / 12px / 20px` (`data-radius="soft"`) | Aligns with `system.css` soft scale and `tasteskill.dev` card proportions |

---

## 3. Typography System

- **Primary Sans (`--font-display`, `--font-text`):** `"Google Sans Flex"` loaded from Google Fonts (`opsz,wght,ROND@6..144,400..700,0..100`) with `font-variation-settings: "ROND" 100`.
- **Monospace (`--font-mono`):** `"Google Sans Code"` loaded from Google Fonts (`wght@400..500`) for terminal commands, Swift source code excerpts, keyboard shortcut indicators, and bundle paths.
- **Scale & Weights (`system.css` aligned):**
  - `h1` (`--t-h1`): `clamp(38px, 3.24vw + 25.4px, 72px)`, weight `500`, tracking `-0.04em`, line-height `1.02`
  - `h2` (`--t-h2`): `clamp(30px, 1.72vw + 23.3px, 48px)`, weight `500`, tracking `-0.03em`, line-height `1.08`
  - `h3` (`--t-h3`): `24px`–`28px`, weight `500`, tracking `-0.02em`
  - Lead (`--t-lead`): `18px`–`20px`, line-height `1.55`
  - Card title (`--t-card`): `18px`–`20px`, weight `500`
  - Body (`--t-body`): `16px`, line-height `1.6`, in `--p-ink` (never tiny grey body text)
  - Small / Meta (`--t-small`, `--t-label`): `14px` and `13px` (`weight: 500`, sentence case, never < `13px`)

---

## 4. Color Palette

- **Dark Obsidian Surface Architecture:** Primary background `#101014`, elevated secondary card/section background `#1B1B23`, crisp `#30303D` hairline borders (`--sf-border`), primary text `#F0F2F8`, and secondary text `#A3A3B5`.
- **Gemini-Inspired Accents & Restrained Gradient:**
  - **Primary accent (`#4285F4`):** Primary CTA fills (paired with `#101014` ink), active `:focus-visible` outlines, and standby/active interactive states.
  - **Periwinkle (`#8E9AFF`) & Violet (`#A78BFA`):** Reserved for AI model code pills, prompt symbols, diagram comet pulses, transcribing state icon, and `word-highlight` emphasis.
  - **Hero palette:** Solid `#101014` in dark mode and `#FCFCFC` in light mode. The waveform alone blends `#4285F4`, `#8E9AFF`, and `#A78BFA`. The CTA uses solid theme ink with reversed text, and coral marks the simulated recording state.
  - **Recording indicator (`#D96570`):** Small dot beside the simulated recording status.
- **Third-Party App Icons:** Real full-color SVG icons (`public/assets/icons/`) for Safari, Chrome, Slack, WhatsApp, Discord, VS Code, IntelliJ IDEA, Codex, OpenAI, Swift, GitHub, Gemini, and Apple — preserved in their authentic brand colors outside the scrolling app row (with `.ic-ink` monochrome dark marks inverted on dark surfaces).

---

## 5. Spacing and Layout System

- **Grid & Container:** Single `.wrap` container (`width: min(100% - 2 * var(--gut), 1280px)`), `--gut: 80px` at `>=1024px`, `48px` at `640px–1023px`, `24px` at `<=639px`. 12-column `.grid` with `24px` gap (`12px` on mobile).
- **Spacing Scale:** `4, 8, 12, 16, 24, 32, 48, 64, 96, 128px` (`--s-1` through `--s-10`).
- **Section Discipline (`layout-v4.md`):**
  - The hero fits its content and leaves one section spacing interval before the logo row. The fixed header is accounted for in the top padding, with primary actions placed before the demonstration.
  - Main content sections grow with their content. Each uses 40–72px above and below its content. The logo row has the same spacing on both sides. Headings, text groups and feature rows use 24–40px gaps. Paired columns share a 32–88px gutter.
  - Taste Skill kit files (`system.css`, `ui/cards.css`, `motion/motion.css`, `backgrounds/backgrounds.css`, `layout/layout.css`, `icons/icon.css`) loaded cleanly from `public/assets/`.

---

## 6. Navigation and actions

The fixed header uses the original mark and wordmark, a centered Features link and GitHub link, the theme control and Download. Keep the existing 82px desktop and 64px phone heights. On phones the menu contains the download action. Both Download actions lead to the installation section, where the direct link identifies the source ZIP.

## 7. Animation and interaction

- Use the existing one-shot entrance on the split opening. The simulated Fn key replays a scripted example with brief waveform movement and a stable text area. The browser never records or sends audio.
- Show the monochrome application marks at 78% opacity in a continuous full-width row between the demo and the steps. Activate the row to pause or resume.
- Preserve the privacy statement’s word highlight. Respect reduced motion throughout.
- Use native disclosures for optional installation methods, diagnostics, removal and developer links. Copy buttons provide a checkmark and an accessible status.

## 8. Responsive layout

Keep the section gutters and content-driven spacing described above. On desktop the opening copy and demonstration share a row. Below 960px the demo follows the copy. Features use three columns on desktop, two below 960px and one below 540px. Installation switches to one column below 800px. Stack the FAQ and paired sections below 768px.

## 9. Voice and accuracy

Keep the supplied headline and description. Use short, plain explanations of what someone can do on their Mac. Describe the Fn hold and toggle modes accurately. Verify download availability before promoting prebuilt or package-manager installs. Keep data transfers, local history, signing and permission requirements visible.

## 10. Page order

1. **Navigation** uses the original brand and essential actions.
2. **Your voice. No limits.** introduces dictation, GitHub, download and macOS compatibility.
3. **See SpeakFree in action** shows the existing interactive preview in its own region beside the hero copy.
4. **Press. Speak. Done.** uses three short steps in a row that stacks on phones and the password-field exception.
5. **Features** gives six short definitions in an open grid.
6. **Your key. Your control.** explains Keychain, direct Gemini requests, local history and Google’s data terms.
7. **Under the hood** links the short native stack summary to developer resources.
8. **Get started with SpeakFree.** pairs installation options with first launch, permissions and key setup.
9. **Open source. Built in the open.** links to GitHub, contributions, releases and the maintainer.
10. **Frequently asked questions** uses six native disclosures for answers about requirements, cost, keys, connectivity, languages and data.
11. **Footer** contains the brand, GitHub, MIT license, privacy, security and copyright.

---

## 11. Local Asset Placement Strategy

- Official repository icon copied unmodified from `Logo.png` in `choudharyjayesh668/speakfree` to:
  - `public/logo.png` (and used as high-DPI `<img>` in Nav, Hero demo attribution, and Footer)
  - `public/favicon.png` (standard browser favicon)
- Real third-party software icons fetched via Taste Skill `icons.mjs` into `public/assets/icons/`:
  - `google-gemini-icon`, `chrome`, `safari`, `slack-icon`, `whatsapp-icon`, `discord-icon`, `visual-studio-code`, `intellij-idea`, `codex`, `swift`, `github-icon`, `apple`
- The scrolling row uses seven monochrome SVGs from Simple Icons 11.15.0 (CC0) in `public/app-logos/` alongside the original `public/assets/icons/codex.svg`.
- No fabricated screenshots, no invented demo video, no stock photography.

---

## 12. Accessibility Requirements

- Semantic landmarks (`<header>`, `<nav>`, `<main>`, `<section>`, `<footer>`), single `<h1>`, strict heading hierarchy (`h1` -> `h2` -> `h3`).
- Skip-to-content link as first focusable control, visible `:focus-visible` `2px` blue ring (`#4285F4`), never obscured under fixed header.
- All interactive controls `>= 44px` tap target height, `aria-expanded` on mobile menu button, `aria-live="polite"` on copy feedback and simulation status.
- Keyboard support for menu navigation, demo replay, the app row, disclosures and copy controls.
- Contrast >= `15:1` for primary `#F0F2F8` body copy, >= `6.8:1` for `#A3A3B5` muted labels, and >= `5.3:1` for `#101014` ink on `#4285F4` primary buttons.

---

## 13. Anti-AI-Slop Design Checklist

- [x] Zero generic marketing clichés ("Revolutionize", "Seamless", "Unlock", "Game-changing", "Elevate").
- [x] Hero uses the Gemini-inspired gradient only on the waveform. Solid theme grounds, flat type, and an unframed demo keep focus on the Fn key and the text it produces.
- [x] Zero fabricated screenshots, demo video, fake testimonials, fake ratings, or invented download counts.
- [x] Zero `14px` tiny grey card body text; every paragraph is readable `16px` in ink.
- [x] Real repository code excerpts, real file paths, and honest disclosure of unpublished npm/release state.
- [x] Deliberate section-level variety (split opening with dictation preview, three steps, feature grid, highlighted privacy statement, architecture, installer, open-source band, six FAQs and compact footer).

---

## 14. Final Visual Acceptance Criteria

- Check the production page at 1440, 1024, 820, 768, 390 and 320px. Inspect both themes, reduced motion, horizontal overflow and layout shifts.
- Check the menu, anchors, simulated dictation, marquee controls, disclosures and copy buttons. Verify source links against the project.
- Use the Taste layout checker to flag issues and review its full-screen recommendations against the compact, content-driven layout. Run `npm run build` and inspect browser errors.
