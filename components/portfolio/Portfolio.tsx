"use client";

import { useState } from "react";
import LoadingScreen from "../intro/LoadingScreen";
import CottageScene from "../intro/CottageScene";
import Navigation from "./Navigation";
import About from "./About";
import Projects from "./Projects";
import Experience from "./Experience";
import Achievements from "./Achievements";
import Toolkit from "./Toolkit";
import Roadmap from "./Roadmap";
import Connect from "./Connect";
import Footer from "./Footer";
import ThemeProvider from "../theme/ThemeProvider";

export default function Portfolio() {
  const [isLoading, setIsLoading] = useState(true);

  const handleSkipIntro = () => {
    const portfolioEl = document.getElementById("portfolio");
    if (portfolioEl) {
      portfolioEl.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <ThemeProvider>
      {isLoading && <LoadingScreen onComplete={() => setIsLoading(false)} />}
      <CottageScene onSkip={handleSkipIntro} />
      <main id="portfolio" className="portfolio-main">
        <Navigation />
        <About />
        <Projects />
        <Experience />
        <Achievements />
        <Toolkit />
        <Roadmap />
        <Connect />
        <Footer />
      </main>
    </ThemeProvider>
  );
}
