import { MAINTAINER_URL, REPO_URL } from '../data/speakfree';

export function OpenSourceSection() {
  return (
    <section className="section" id="open-source" aria-labelledby="oss-h">
      <div className="wrap sf-section-pair">
        <h2 id="oss-h">Open source. Built in the open.</h2>
        <div>
          <p>SpeakFree is MIT-licensed. Bug reports and pull requests are welcome.</p>
          <div className="sf-inline-links">
            <a className="btn btn--secondary" href={REPO_URL} target="_blank" rel="noreferrer">View on GitHub</a>
            <a href={`${REPO_URL}/blob/main/CONTRIBUTING.md`}>Contributing guide</a>
            <a href={`${REPO_URL}/releases`}>Releases</a>
            <a href={MAINTAINER_URL}>Maintainer</a>
          </div>
        </div>
      </div>
    </section>
  );
}
