import { achievements, certifications, scholarship } from "../../data/achievements";

export default function Achievements() {
  return (
    <section id="achievements" className="section achievements" aria-labelledby="achievements-title">
      <div className="section-heading">
        <span className="section-index">04 — HONORS &amp; RECOGNITION</span>
        <h2 id="achievements-title">
          Awards &amp;
          <br />
          <em>Certifications.</em>
        </h2>
      </div>

      {/* 4 MAJOR HACKATHON & IDEATHON AWARDS */}
      <div className="achievement-list">
        {achievements.map((item, index) => (
          <article key={item.event} className="achievement-card">
            <span className="ach-index">0{index + 1}</span>
            <span className="ach-result">{item.result.toUpperCase()}</span>
            <h3>{item.event}</h3>
            <p className="ach-context">{item.context}</p>
            {item.detail && <small className="ach-detail">{item.detail}</small>}
          </article>
        ))}
      </div>

      {/* SCHOLARSHIP & CERTIFICATIONS GRID */}
      <div className="recognition-grid">
        <div className="certifications-box">
          <span className="eyebrow">PROFESSIONAL CERTIFICATIONS</span>
          <ul>
            {certifications.map((cert) => (
              <li key={cert}>
                <span className="cert-bullet">✦</span>
                <span className="cert-name">{cert}</span>
              </li>
            ))}
          </ul>
        </div>

        <aside className="scholarship-box">
          <span className="eyebrow">SCHOLARSHIP RECOGNITION</span>
          <strong>{scholarship.name}</strong>
          <span>Awarded by {scholarship.organization}</span>
        </aside>
      </div>
    </section>
  );
}
