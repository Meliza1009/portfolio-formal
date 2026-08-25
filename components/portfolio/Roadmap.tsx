import { roadmap } from "../../data/roadmap";

export default function Roadmap() {
  return (
    <section id="roadmap" className="section roadmap" aria-labelledby="roadmap-title">
      <div className="section-heading">
        <span className="section-index">06 — FUTURE HORIZONS</span>
        <h2 id="roadmap-title">
          Growth &amp;
          <br />
          <em>Roadmap.</em>
        </h2>
      </div>

      <div className="roadmap-container">
        <ol className="roadmap-timeline">
          {roadmap.map((step, idx) => (
            <li key={step.stage} className="roadmap-step">
              <span className="step-num">0{idx + 1}</span>
              <h3>{step.stage}</h3>
              <p>{step.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
