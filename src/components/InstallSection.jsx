import { AI_STUDIO_URL, REPO_URL, SOURCE_ZIP_URL } from '../data/speakfree';
import { CopyCommand } from './CopyCommand';
import '../styles/installation.css';

const cloneAndInstall = `git clone ${REPO_URL}.git && cd speakfree && scripts/build-app.sh && ./Install\\ SpeakFree.command`;
const localCli = 'node distribution/bin/speakfree.mjs';

export function InstallSection() {
  return (
    <section className="section" id="installation" aria-labelledby="install-h">
      <div className="wrap">
        <div className="section-head">
          <h2 id="install-h">Get started with SpeakFree.</h2>
          <p>macOS 13+ on Apple Silicon or Intel. Building from source requires Swift 5.9+.</p>
        </div>

        <div className="sf-setup">
          <div>
            <a className="btn btn--primary" href={SOURCE_ZIP_URL}>Download source ZIP</a>
            <p id="panel-installer">
              Unzip the folder and double-click <strong>Install SpeakFree.command</strong> to build and launch the app.
              Run it without sudo.
            </p>
            <p className="sf-setup-note">
              Local builds use ad hoc signing. After an update, macOS may ask you to grant Accessibility access again.
            </p>

            <details id="panel-source">
              <summary>Install from GitHub in Terminal</summary>
              <CopyCommand command={cloneAndInstall} label="Copy clone and install command" />
            </details>
            <details id="panel-cli">
              <summary>Local CLI and diagnostics</summary>
              <p>With Node.js 22+, run this in the source folder to build and replace the installed app.</p>
              <CopyCommand
                command={`scripts/build-app.sh && ${localCli} install --from build/SpeakFree.app --replace`}
                label="Copy local CLI install command"
              />
              <p>Check the installation and run diagnostics.</p>
              <CopyCommand command={`${localCli} status && ${localCli} doctor`} label="Copy diagnostic commands" />
              <p>
                See the <a href={`${REPO_URL}/blob/main/docs/installation.md`}>installation guide</a> for
                prebuilt packages and npm or Bun usage, which depend on release availability.
              </p>
            </details>
            <details>
              <summary>Updates and removal</summary>
              <p>
                Quit SpeakFree before rebuilding from fresh source. The installer replaces the app in
                ~/Applications and removes writable duplicates in /Applications.
              </p>
              <p>
                Double-click <strong>Uninstall SpeakFree.command</strong> to remove the app and login item.
                You can keep your settings, history and Keychain entry or permanently erase them.
              </p>
              <p>Removing the npm or Bun CLI alone leaves the app installed.</p>
            </details>
          </div>

          <div>
            <h3>First launch</h3>
            <ol>
              <li>
                Get a key from <a href={AI_STUDIO_URL} target="_blank" rel="noreferrer">Google AI Studio</a>.
                In Settings → Gemini, paste it, click <strong>Save Key</strong>, then <strong>Test Connection</strong>.
              </li>
              <li>In Settings → Privacy, allow Microphone for recording and Accessibility for inserting text.</li>
              <li>Click a text field, hold Fn while speaking, then release.</li>
            </ol>
            <a className="link" href={`${REPO_URL}/blob/main/docs/troubleshooting.md`}>Troubleshooting</a>
          </div>
        </div>
      </div>
    </section>
  );
}
