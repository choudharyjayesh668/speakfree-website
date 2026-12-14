import { useState } from 'react';
import { COMPATIBLE_APPS } from '../data/speakfree';

export function AppLogos() {
  const [paused, setPaused] = useState(false);

  return (
    <div className="sf-app-shelf" data-paused={paused}>
      {[false, true].map((duplicate) => (
        <div className="sf-app-row" key={String(duplicate)} aria-hidden={duplicate}>
          {COMPATIBLE_APPS.map((app) => (
            <img key={app.name} src={app.icon} alt={app.name} className="ic" width="40" height="40" />
          ))}
        </div>
      ))}
      <button
        type="button"
        className="sf-app-motion"
        aria-label={paused ? 'Resume app logos' : 'Pause app logos'}
        onClick={() => setPaused(!paused)}
      />
    </div>
  );
}
