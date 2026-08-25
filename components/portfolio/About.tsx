import Image from "next/image";
import { profile } from "../../data/profile";

export default function About() {
  return (
    <section id="about" className="section about" aria-labelledby="about-title">
      <div className="section-index">01 — About</div>
      
      <div className="about-copy">
        <p className="eyebrow">COMPUTER SCIENCE × AI × DATA</p>
        <h1 id="about-title">
          MERIN
          <br />
          <em>ELIZABETH</em>
        </h1>
        <p className="intro-line">{profile.summary[0]}</p>
        <p className="summary-line">{profile.summary[1]}</p>
      </div>

      <aside className="about-profile">
        <div className="photo-editorial-frame">
          <Image
            src="/images/merin.jpg"
            alt="Profile photograph of Merin Elizabeth Edgar"
            width={480}
            height={600}
            priority
            className="profile-photo-img"
          />
        </div>
        <div className="profile-meta">
          <span>{profile.location.toUpperCase()}</span>
          <span>CSE · {profile.education.period}</span>
        </div>
        <div className="education">
          <p className="eyebrow">EDUCATION</p>
          <strong>{profile.education.degree}</strong>
          <span className="institution">{profile.education.institution}</span>
          <span className="period">{profile.education.period}</span>
          <small>{profile.education.current}</small>
        </div>
      </aside>
    </section>
  );
}
