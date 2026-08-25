import Image from "next/image";
import { projects } from "../../data/projects";

const caseStudyImages: Record<string, string> = {
  PRISM: "/images/prism_case_study.jpg",
  FRESHTRACK: "/images/freshtrack_case_study.jpg",
  "AB TALKS WEBSITE REDESIGN": "/images/abtalks_case_study.jpg",
  PAGEPULSE: "/images/pagepulse_case_study.jpg",
};

export default function Projects() {
  const featured = projects.filter((p) => p.featured);
  const otherProjects = projects.filter((p) => !p.featured);

  return (
    <section id="projects" className="section projects" aria-labelledby="projects-title">
      <div className="section-heading">
        <span className="section-index">02 — SELECTED WORK</span>
        <h2 id="projects-title">
          Featured
          <br />
          <em>Case Studies.</em>
        </h2>
      </div>

      {/* EDITORIAL ALTERNATING CASE STUDY SPREADS */}
      <div className="featured-case-studies">
        {featured.map((project, index) => {
          const isEven = index % 2 === 1;
          const imageSrc = caseStudyImages[project.name];

          return (
            <article
              key={project.name}
              className={`case-study-spread ${isEven ? "spread-reverse" : ""}`}
            >
              {/* Text Column */}
              <div className="case-study-text">
                <span className="case-study-num">CASE STUDY 0{index + 1}</span>
                {project.recognition && (
                  <span className="case-study-award">🏆 {project.recognition}</span>
                )}
                <h3>{project.name}</h3>
                {project.subtitle && <p className="case-study-sub">{project.subtitle}</p>}
                <p className="case-study-desc">{project.description}</p>

                <ul className="tags" aria-label={`Technologies used for ${project.name}`}>
                  {project.tags.map((tag) => (
                    <li key={tag}>{tag}</li>
                  ))}
                </ul>
              </div>

              {/* Editorial Graphic Artwork Column */}
              <div className="case-study-visual">
                <div className="case-study-frame">
                  {imageSrc ? (
                    <Image
                      src={imageSrc}
                      alt={`Editorial case-study visual artwork for ${project.name}`}
                      width={800}
                      height={800}
                      className="case-study-img"
                    />
                  ) : (
                    <div className="case-study-placeholder">
                      <span>{project.name} Visual Artwork</span>
                    </div>
                  )}
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {/* COMPACT MORE WORK SECTION */}
      <div className="more-work">
        <h3 className="more-work-title">More Work &amp; Explorations</h3>
        <div className="more-work-list">
          {otherProjects.map((project, index) => (
            <article key={project.name} className="more-work-item">
              <span className="more-index">0{index + 5}</span>
              <div className="more-head">
                <h4>{project.name}</h4>
                {project.subtitle && <small className="more-sub">{project.subtitle}</small>}
              </div>
              <p className="more-desc">{project.description}</p>
              <ul className="tags compact">
                {project.tags.map((tag) => (
                  <li key={tag}>{tag}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
