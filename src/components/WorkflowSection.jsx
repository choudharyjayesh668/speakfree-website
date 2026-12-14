import { WORKFLOW_STEPS } from '../data/speakfree';

export function WorkflowSection() {
  return (
    <section className="section" id="workflow" aria-labelledby="workflow-h">
      <div className="wrap">
        <h2 id="workflow-h">Press. Speak. Done.</h2>
        <ol className="sf-workflow-steps">
          {WORKFLOW_STEPS.map(({ step, title, detail }) => (
            <li key={step} data-step={step}>
              <h3>{title}</h3>
              <p>{detail}</p>
            </li>
          ))}
        </ol>
        <p className="sf-workflow-note">SpeakFree skips password fields.</p>
      </div>
    </section>
  );
}
