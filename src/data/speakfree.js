export const REPO_URL = 'https://github.com/choudharyjayesh668/speakfree';
export const SOURCE_ZIP_URL = 'https://github.com/choudharyjayesh668/speakfree/archive/refs/heads/main.zip';
export const AI_STUDIO_URL = 'https://aistudio.google.com/apikey';
export const GEMINI_TERMS_URL = 'https://ai.google.dev/gemini-api/terms#data-use';
export const MAINTAINER_URL = 'https://github.com/choudharyjayesh668';

export const COMPATIBLE_APPS = [
  { name: 'Safari', icon: '/app-logos/safari.svg' },
  { name: 'Chrome', icon: '/app-logos/googlechrome.svg' },
  { name: 'Slack', icon: '/app-logos/slack.svg' },
  { name: 'WhatsApp', icon: '/app-logos/whatsapp.svg' },
  { name: 'Discord', icon: '/app-logos/discord.svg' },
  { name: 'VS Code', icon: '/app-logos/visualstudiocode.svg' },
  { name: 'IntelliJ IDEA', icon: '/app-logos/intellijidea.svg' },
  { name: 'Codex', icon: '/assets/icons/codex.svg' },
];

export const WORKFLOW_STEPS = [
  { step: '01', title: 'Press', detail: 'Hold Fn, the dictation shortcut.' },
  { step: '02', title: 'Speak', detail: 'Talk naturally in your preferred language.' },
  { step: '03', title: 'Done', detail: 'Your words appear in the active text field.' },
];

export const FAQ_ITEMS = [
  {
    q: 'Which macOS versions are supported?',
    a: 'SpeakFree runs on macOS 13 Ventura or later on Apple Silicon and Intel Macs.',
  },
  {
    q: 'Is SpeakFree free?',
    a: 'SpeakFree is free under the MIT license. Gemini usage limits and charges depend on your Google project.',
  },
  {
    q: 'Do I need a Gemini API key?',
    a: 'Yes. Create one in Google AI Studio and save it in Settings → Gemini.',
  },
  {
    q: 'Does SpeakFree work offline?',
    a: 'No. Each dictation needs an internet connection to reach Gemini.',
  },
  {
    q: 'Which languages are supported?',
    a: 'SpeakFree can detect your language or use a hint for English, Hindi, Spanish, French, German, Italian, Portuguese, Japanese, Chinese or Arabic. Hinglish mode writes Hindi in Latin letters.',
  },
  {
    q: 'How is my data handled?',
    a: 'Google processes your dictation. SpeakFree deletes temporary audio after processing and keeps the latest transcript in memory for recovery. You can clear saved history in Settings.',
  },
];
