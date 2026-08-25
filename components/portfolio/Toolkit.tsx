import { skills } from "../../data/skills";

export default function Toolkit() {
  return (
    <section id="toolkit" className="section toolkit" aria-labelledby="toolkit-title">
      <div className="section-heading">
        <span className="section-index">05 — SKILLS &amp; CAPABILITIES</span>
        <h2 id="toolkit-title">
          Technical
          <br />
          <em>Toolkit.</em>
        </h2>
      </div>

      <div className="skill-groups">
        {skills.map((group) => (
          <article key={group.category} className="skill-card">
            <h3>{group.category}</h3>
            <ul>
              {group.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}
