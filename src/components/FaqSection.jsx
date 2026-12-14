import { FAQ_ITEMS } from '../data/speakfree';

export function FaqSection() {
  return (
    <section className="section" id="faq" aria-labelledby="faq-h">
      <div className="wrap sf-section-pair">
        <h2 id="faq-h">Frequently asked questions</h2>
        <div className="sf-questions" id="faq-setup">
          {FAQ_ITEMS.map(({ q, a }) => (
            <details key={q}>
              <summary>{q}</summary>
              <p>{a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
