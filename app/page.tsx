import Portfolio from "../components/portfolio/Portfolio";
import { profile } from "../data/profile";

export default function Home() {
  const person = { "@context": "https://schema.org", "@type": "Person", name: profile.name, jobTitle: "Computer Science & Engineering undergraduate", address: { "@type": "PostalAddress", addressLocality: "Thrissur", addressRegion: "Kerala" }, email: `mailto:${profile.email}`, telephone: profile.phone, url: profile.linkedin, sameAs: [profile.linkedin, profile.github] };
  return <><Portfolio /><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }} /></>;
}
