"use client";

import { useEffect } from "react";
import { profile } from "../../data/profile";
import { achievements, certifications, scholarship } from "../../data/achievements";
import { experience } from "../../data/experience";
import { skills } from "../../data/skills";
import { projects } from "../../data/projects";

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ResumeModal({ isOpen, onClose }: ResumeModalProps) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (isOpen) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="resume-modal-overlay" onClick={onClose} role="dialog" aria-modal="true" aria-label="Resume document">
      <div className="resume-modal-container" onClick={(e) => e.stopPropagation()}>
        {/* Modal Toolbar */}
        <div className="resume-modal-header">
          <div className="resume-modal-title">
            <span>CURRICULUM VITAE</span>
            <strong>Merin Elizabeth Edgar</strong>
          </div>
          <div className="resume-modal-actions">
            <button type="button" className="btn-resume-action" onClick={handlePrint}>
              <span>🖨 Print / Save PDF</span>
            </button>
            <button type="button" className="btn-resume-close" onClick={onClose} aria-label="Close resume modal">
              ✕
            </button>
          </div>
        </div>

        {/* Printable Resume Body */}
        <div className="resume-paper">
          <header className="resume-paper-header">
            <h1>MERIN ELIZABETH EDGAR</h1>
            <p className="resume-paper-sub">Computer Science &amp; Engineering Student</p>
            <div className="resume-paper-contact">
              <span>📍 {profile.location}</span>
              <span>✉️ <a href={`mailto:${profile.email}`}>{profile.email}</a></span>
              <span>📞 {profile.phone}</span>
              <span>🔗 <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a></span>
              <span>💻 <a href={profile.github} target="_blank" rel="noopener noreferrer">GitHub</a></span>
            </div>
          </header>

          <section className="resume-paper-section">
            <h2>PROFILE SUMMARY</h2>
            <p>{profile.summary[0]} {profile.summary[1]}</p>
          </section>

          <section className="resume-paper-section">
            <h2>EDUCATION</h2>
            <div className="resume-paper-item">
              <div className="resume-paper-item-head">
                <strong>{profile.education.degree}</strong>
                <span>{profile.education.period}</span>
              </div>
              <p className="inst">{profile.education.institution} · {profile.location}</p>
              <p className="meta">{profile.education.current}</p>
            </div>
          </section>

          <section className="resume-paper-section">
            <h2>KEY PROJECTS</h2>
            {projects.filter(p => p.featured).map((proj) => (
              <div key={proj.name} className="resume-paper-item">
                <div className="resume-paper-item-head">
                  <strong>{proj.name} {proj.subtitle && `— ${proj.subtitle}`}</strong>
                  {proj.recognition && <span className="rec">{proj.recognition}</span>}
                </div>
                <p>{proj.description}</p>
                <div className="resume-tags">
                  {proj.tags.map(t => <span key={t}>{t}</span>)}
                </div>
              </div>
            ))}
          </section>

          <section className="resume-paper-section">
            <h2>EXPERIENCE</h2>
            <div className="resume-paper-item">
              <div className="resume-paper-item-head">
                <strong>{experience.role} — {experience.organization}</strong>
                <span>{experience.year}</span>
              </div>
              <p>Hands-on experience in structured data analysis, visualization, and dashboard development. Tools used: {experience.skills.join(", ")}. Dashboard techniques: {experience.dashboardTools.join(", ")}.</p>
            </div>
          </section>

          <section className="resume-paper-section">
            <h2>HONORS &amp; ACHIEVEMENTS</h2>
            <ul className="resume-paper-list">
              {achievements.map((ach, idx) => (
                <li key={idx}>
                  <strong>{ach.result}</strong> — {ach.event} {ach.detail ? `(${ach.detail})` : `[${ach.context}]`}
                </li>
              ))}
              <li><strong>{scholarship.name}</strong> — Recipient ({scholarship.organization})</li>
            </ul>
          </section>

          <section className="resume-paper-section">
            <h2>TECHNICAL TOOLKIT</h2>
            <div className="resume-skills-grid">
              {skills.map((group) => (
                <div key={group.category} className="resume-skill-cat">
                  <strong>{group.category}:</strong> {group.items.join(", ")}
                </div>
              ))}
            </div>
          </section>

          <section className="resume-paper-section">
            <h2>CERTIFICATIONS</h2>
            <p>{certifications.join(" • ")}</p>
          </section>
        </div>
      </div>
    </div>
  );
}
