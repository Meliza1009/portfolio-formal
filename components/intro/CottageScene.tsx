"use client";

import { useLayoutEffect, useRef } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface CottageSceneProps {
  onSkip: () => void;
}

export default function CottageScene({ onSkip }: CottageSceneProps) {
  const introRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) {
      gsap.set(".interior-scene", { autoAlpha: 1 });
      return;
    }

    const ctx = gsap.context(() => {
      gsap.set([".interior-scene", ".door-glow-portal", ".interior-copy-overlay"], {
        autoAlpha: 0,
      });

      // Master ScrollTrigger timeline over 300vh scroll container
      const tl = gsap.timeline({
        defaults: { ease: "power1.inOut" },
        scrollTrigger: {
          trigger: introRef.current,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.45,
        },
      });

      tl
        // Phase 1: Camera approaches the cottage door in the painted landscape
        .to(".landscape-camera", {
          scale: 2.2,
          transformOrigin: "46.5% 63.5%",
          duration: 0.4,
        }, 0)
        .to(".landscape-typography", {
          autoAlpha: 0,
          y: -40,
          duration: 0.15,
        }, 0.08)

        // Phase 2: Warm light swells as camera reaches the door threshold
        .to(".door-glow-portal", {
          autoAlpha: 1,
          duration: 0.15,
        }, 0.42)

        // Phase 3: Camera passes THROUGH doorway threshold into interior workspace
        .to(".landscape-camera", {
          scale: 6.5,
          transformOrigin: "46.5% 63.5%",
          duration: 0.22,
        }, 0.55)
        .to(".landscape-stage", {
          autoAlpha: 0,
          duration: 0.12,
        }, 0.68)
        .to(".interior-scene", {
          autoAlpha: 1,
          duration: 0.12,
        }, 0.65)
        .fromTo(
          ".interior-artwork",
          { scale: 1.1, y: 15 },
          { scale: 1, y: 0, duration: 0.15 },
          0.68
        )
        .to(".interior-copy-overlay", {
          autoAlpha: 1,
          y: 0,
          duration: 0.12,
        }, 0.72)

        // Phase 4: Zoom into Laptop Screen
        .to(".interior-artwork", {
          scale: 2.6,
          transformOrigin: "67% 55%",
          duration: 0.22,
        }, 0.8)
        .to(".interior-copy-overlay", {
          autoAlpha: 0,
          duration: 0.1,
        }, 0.82);
    }, introRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={introRef} className="intro-container" aria-label="Cinematic storybook introduction">
      <div className="intro-sticky-frame">
        {/* INTERIOR WORKSPACE SCENE */}
        <div className="interior-scene" aria-hidden="true">
          <div className="interior-stage">
            <div className="interior-artwork">
              <Image
                src="/images/interior_workspace.jpg"
                alt="Cozy storybook interior workspace with laptop displaying Merin Elizabeth"
                fill
                priority
                className="interior-bg-img"
              />
            </div>

            {/* Interior Welcome Copy Overlay */}
            <div className="interior-copy-overlay">
              <span className="interior-badge">CREATIVE WORKSPACE</span>
              <h2>
                HI, I&apos;M <em>MERIN ELIZABETH.</em>
              </h2>
              <p className="interior-sub">COMPUTER SCIENCE &amp; ENGINEERING</p>
              <p className="interior-desc">
                Building across AI, data, software and full-stack development.
              </p>
            </div>
          </div>
        </div>

        {/* CINEMATIC STORYBOOK LANDSCAPE SCENE */}
        <div className="landscape-stage">
          <div className="landscape-camera">
            {/* Painted Storybook Cottage Artwork */}
            <Image
              src="/images/cottage_hero.jpg"
              alt="Painted storybook cottage landscape at golden hour"
              fill
              priority
              className="storybook-hero-img"
            />

            {/* Threshold Golden Light Portal (Fades in during door entrance zoom) */}
            <div className="door-glow-portal" />
          </div>

          {/* LANDSCAPE TYPOGRAPHY IN NEGATIVE SPACE */}
          <div className="landscape-typography">
            <span className="landscape-tag">
              MERIN ELIZABETH EDGAR · THRISSUR, KERALA
            </span>
            <h2 className="landscape-title">
              Every journey
              <br />
              <em>starts somewhere.</em>
            </h2>
            <div className="landscape-scroll-cta">
              <span>SCROLL TO ENTER</span>
              <span className="arrow-down">↓</span>
            </div>
          </div>
        </div>

        {/* SUBTLE SKIP INTRO BUTTON */}
        <button
          type="button"
          className="skip-intro-btn"
          onClick={onSkip}
          aria-label="Skip introduction and jump directly to portfolio"
        >
          SKIP INTRO →
        </button>
      </div>
    </section>
  );
}
