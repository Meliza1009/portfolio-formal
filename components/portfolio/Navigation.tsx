"use client";

import { useState } from "react";
import ResumeModal from "./ResumeModal";

const links = ["About", "Projects", "Experience", "Achievements", "Toolkit", "Roadmap", "Connect"];

export default function Navigation() {
  const [open, setOpen] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);

  const toggleTheme = () => {
    const root = document.documentElement;
    const next = root.dataset.theme === "dark" ? "light" : "dark";
    root.dataset.theme = next;
    localStorage.setItem("theme", next);
  };

  return (
    <>
      <header className="site-header">
        <nav aria-label="Primary navigation">
          <a className="nav-name" href="#about">
            MERIN ELIZABETH
          </a>
          <button
            className="menu-toggle"
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            aria-controls="site-menu"
          >
            Menu
          </button>
          <div id="site-menu" className={`nav-links ${open ? "open" : ""}`}>
            {links.map((link) => (
              <a key={link} onClick={() => setOpen(false)} href={`#${link.toLowerCase()}`}>
                {link}
              </a>
            ))}
          </div>
          <div className="nav-actions">
            <button type="button" onClick={toggleTheme} className="theme-toggle-btn">
              DAY / NIGHT
            </button>
            <button type="button" onClick={() => setResumeOpen(true)} className="btn-resume-nav">
              RESUME 📄
            </button>
          </div>
        </nav>
      </header>
      <ResumeModal isOpen={resumeOpen} onClose={() => setResumeOpen(false)} />
    </>
  );
}
