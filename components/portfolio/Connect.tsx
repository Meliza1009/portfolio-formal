"use client";

import { useState } from "react";
import { profile } from "../../data/profile";
import ResumeModal from "./ResumeModal";

export default function Connect() {
  const [resumeOpen, setResumeOpen] = useState(false);

  return (
    <>
      <section id="connect" className="section connect" aria-labelledby="connect-title">
        <span className="section-index">07 — LET&apos;S TALK</span>
        <h2 id="connect-title">
          THE STORY
          <br />
          <em>CONTINUES.</em>
        </h2>

        <p className="connect-lead">
          Open to learning, building, collaborating and exploring meaningful problems across AI, data and software.
        </p>

        <address className="connect-grid">
          <div className="connect-item">
            <small>EMAIL</small>
            <a href={`mailto:${profile.email}`}>{profile.email}</a>
          </div>

          <div className="connect-item">
            <small>LINKEDIN</small>
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">
              linkedin.com/in/merin-elizabeth-edgar
            </a>
          </div>

          <div className="connect-item">
            <small>GITHUB</small>
            <a href={profile.github} target="_blank" rel="noopener noreferrer">
              github.com/Meliza1009
            </a>
          </div>

          <div className="connect-item">
            <small>PHONE</small>
            <a href={`tel:${profile.phone.replace(/\s+/g, "")}`}>{profile.phone}</a>
          </div>
        </address>

        <div className="connect-resume-cta">
          <button type="button" className="btn-connect-resume" onClick={() => setResumeOpen(true)}>
            VIEW &amp; DOWNLOAD RESUME 📄
          </button>
        </div>
      </section>

      <ResumeModal isOpen={resumeOpen} onClose={() => setResumeOpen(false)} />
    </>
  );
}
