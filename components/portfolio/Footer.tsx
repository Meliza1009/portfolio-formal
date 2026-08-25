import { profile } from "../../data/profile";

export default function Footer() {
  return (
    <footer className="footer" role="contentinfo">
      <div className="footer-brand">
        <strong>MERIN ELIZABETH EDGAR</strong>
        <span>Computer Science &amp; Engineering</span>
        <small>{profile.location}</small>
      </div>

      <p className="footer-copyright">
        © 2026 Merin Elizabeth Edgar. All rights reserved.
      </p>

      <nav className="footer-links" aria-label="Footer social links">
        <a href={profile.github} target="_blank" rel="noopener noreferrer">
          GitHub
        </a>
        <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">
          LinkedIn
        </a>
        <a href={`mailto:${profile.email}`}>Email</a>
      </nav>
    </footer>
  );
}
