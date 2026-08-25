"use client";

import { useState } from "react";
import Image from "next/image";
import { projects, Project } from "../../data/projects";

const caseStudyImages: Record<string, string> = {
  PRISM: "/images/prism_case_study.jpg",
  FRESHTRACK: "/images/freshtrack_case_study.jpg",
  "AB TALKS WEBSITE REDESIGN": "/images/abtalks_case_study.jpg",
  PAGEPULSE: "/images/pagepulse_case_study.jpg",
};

export default function Projects() {
  const featured = projects.filter((p) => p.featured);
  const otherProjects = projects.filter((p) => !p.featured);

  const [activeModalProject, setActiveModalProject] = useState<Project | null>(null);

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

      {/* EDITORIAL CASE STUDY SPREADS */}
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

                <button
                  type="button"
                  className="btn-view-case-study"
                  onClick={() => setActiveModalProject(project)}
                >
                  VIEW CASE STUDY →
                </button>
              </div>

              {/* Desktop Editorial Graphic Artwork Column */}
              <div className="case-study-visual desktop-only-visual">
                <div
                  className="case-study-frame"
                  onClick={() => setActiveModalProject(project)}
                  title="Click to expand case study artwork"
                >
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

      {/* EXPANDABLE CASE STUDY MODAL / DRAWER */}
      {activeModalProject && (
        <div
          className="case-study-modal-overlay"
          onClick={() => setActiveModalProject(null)}
          role="dialog"
          aria-modal="true"
          aria-label={`${activeModalProject.name} Case Study Details`}
        >
          <div
            className="case-study-modal-card"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="modal-card-header">
              <div className="modal-card-title">
                <span>CASE STUDY</span>
                <strong>{activeModalProject.name}</strong>
              </div>
              <button
                type="button"
                className="btn-modal-close"
                onClick={() => setActiveModalProject(null)}
                aria-label="Close modal"
              >
                ✕
              </button>
            </div>

            <div className="modal-card-body">
              {activeModalProject.recognition && (
                <span className="case-study-award">🏆 {activeModalProject.recognition}</span>
              )}
              {activeModalProject.subtitle && (
                <p className="case-study-sub">{activeModalProject.subtitle}</p>
              )}
              <p className="case-study-desc">{activeModalProject.description}</p>

              {caseStudyImages[activeModalProject.name] && (
                <div className="modal-artwork-wrapper">
                  <Image
                    src={caseStudyImages[activeModalProject.name]}
                    alt={`Case study visual artwork for ${activeModalProject.name}`}
                    width={900}
                    height={900}
                    className="modal-artwork-img"
                  />
                </div>
              )}

              <ul className="tags" style={{ marginTop: "20px" }}>
                {activeModalProject.tags.map((tag) => (
                  <li key={tag}>{tag}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
