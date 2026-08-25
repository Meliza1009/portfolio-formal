import { experience, activities } from "../../data/experience";

export default function Experience() {
  return (
    <section id="experience" className="section experience" aria-labelledby="experience-title">
      <div className="section-heading">
        <span className="section-index">03 — EXPERIENCE</span>
        <h2 id="experience-title">
          Industry
          <br />
          <em>Training &amp; Practice.</em>
        </h2>
      </div>

      <div className="experience-entry">
        <div className="experience-meta">
          <span className="eyebrow">{experience.year}</span>
          <h3>{experience.role}</h3>
          <p className="organization">{experience.organization}</p>
        </div>

        <div className="experience-details">
          <p className="lead-desc">
            Hands-on experience in structured data analytics, data cleaning, visualization, and dashboard development using modern business intelligence workflows.
          </p>

          <div className="experience-block">
            <span className="sub-heading">CORE COMPETENCIES PRACTICED</span>
            <ul className="skill-pills">
              {experience.skills.map((skill) => (
                <li key={skill}>{skill}</li>
              ))}
            </ul>
          </div>

          <div className="experience-block">
            <span className="sub-heading">DASHBOARD &amp; ANALYTICS TECHNIQUES</span>
            <ul className="skill-pills">
              {experience.dashboardTools.map((tool) => (
                <li key={tool}>{tool}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* IEEE & LEADERSHIP ACTIVITIES */}
      <div className="activities">
        <h3 className="activities-heading">Co-Curricular &amp; Technical Volunteer Work</h3>
        <div className="activities-grid">
          {activities.map((act) => (
            <article key={act.title} className="activity-card">
              <h4>{act.title}</h4>
              <p>{act.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
