import { useState } from 'react';
import { Check, Copy } from 'lucide-react';

export function CopyCommand({ command, label = 'Copy command' }) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(command);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className="sf-install">
      <code>
        <span className="p" aria-hidden="true">$</span>
        {command}
      </code>
      <button
        type="button"
        className="sf-copy-btn"
        onClick={handleCopy}
        aria-label={copied ? 'Copied to clipboard' : label}
        data-copy={command}
      >
        {copied ? <Check size={16} aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />}
      </button>
      <span className="sr-only" aria-live="polite">
        {copied ? 'Command copied to clipboard' : ''}
      </span>
    </div>
  );
}
