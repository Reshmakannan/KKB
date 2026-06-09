import React, { useEffect, useRef } from "react";
import "../Style/Galeryhero.css";
import { useLanguage } from "../Context/Languagecontext";

const GalleryHero = () => {
  const heroRef = useRef(null);
  const { t } = useLanguage();
  const heroCopy = t.galleryHero;

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in-view");
        }
      },
      { threshold: 0.1 },
    );
    if (heroRef.current) observer.observe(heroRef.current);
    return () => observer.disconnect();
  }, []);

  // Safe destructuring fallbacks for title words
  const titleData = heroCopy?.title || {};
  const row1 = titleData.row1 || {};
  const row2 = titleData.row2 || {};
  const statsList = heroCopy?.stats || [];

  return (
    <section className="Gallery-hero" ref={heroRef}>
      {/* ── Ambient background layers ── */}
      <div className="gh-bg-layer gh-bg-vignette" />
      <div className="gh-bg-layer gh-bg-grain" />
      <div className="gh-bg-layer gh-bg-radial" />

      {/* ── Decorative corner ornaments ── */}
      <svg
        className="gh-ornament gh-ornament--tl"
        viewBox="0 0 120 120"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M10 110 Q10 10 110 10"
          stroke="var(--clr-gold)"
          strokeWidth="0.8"
          fill="none"
          opacity="0.5"
        />
        <path
          d="M10 90  Q10 10  90 10"
          stroke="var(--clr-gold)"
          strokeWidth="0.4"
          fill="none"
          opacity="0.3"
        />
        <circle cx="10" cy="10" r="3" fill="var(--clr-gold)" opacity="0.6" />
        <circle cx="110" cy="10" r="1.5" fill="var(--clr-gold)" opacity="0.4" />
        <circle cx="10" cy="110" r="1.5" fill="var(--clr-gold)" opacity="0.4" />
      </svg>
      <svg
        className="gh-ornament gh-ornament--tr"
        viewBox="0 0 120 120"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M110 110 Q110 10 10 10"
          stroke="var(--clr-gold)"
          strokeWidth="0.8"
          fill="none"
          opacity="0.5"
        />
        <path
          d="M110 90  Q110 10 30 10"
          stroke="var(--clr-gold)"
          strokeWidth="0.4"
          fill="none"
          opacity="0.3"
        />
        <circle cx="110" cy="10" r="3" fill="var(--clr-gold)" opacity="0.6" />
      </svg>

      {/* ── Floating gold particles ── */}
      {[...Array(12)].map((_, i) => (
        <span key={i} className={`gh-particle gh-particle--${i + 1}`} />
      ))}

      {/* ── Hero Content ── */}
      <div className="gh-content">
        {/* Eyebrow label */}
        <div className="gh-eyebrow">
          <span className="gh-eyebrow__line" />
          <span className="gh-eyebrow__text">{heroCopy?.eyebrow}</span>
          <span className="gh-eyebrow__line" />
        </div>

        {/* Main headline */}
        <h1 className="gh-title">
          <span className="gh-title__row">
            <span className="gh-word gh-word--1">{row1.word1}</span>
            <span className="gh-word gh-word--2">{row1.word2}</span>
            <span className="gh-word gh-word--serif gh-word--3">{row1.word3}</span>
          </span>
          <span className="gh-title__row">
            <span className="gh-word gh-word--4">{row2.word4}</span>
            <span className="gh-word gh-word--5">{row2.word5}</span>
            <span className="gh-word gh-word--serif gh-word--6">{row2.word6}</span>
          </span>
        </h1>

        {/* Sub-copy */}
        <p className="gh-subtitle">{heroCopy?.subtitle}</p>

        {/* Stats — single horizontal row with dividers */}
        <div className="gh-stats">
          {statsList.map(({ num, label }, i) => (
            <React.Fragment key={label || i}>
              {i > 0 && <span className="gh-stat-divider" />}
              <div
                className="gh-stat"
                style={{ "--stat-delay": `${1.0 + i * 0.15}s` }}
              >
                <span className="gh-stat__num">{num}</span>
                <span className="gh-stat__label">{label}</span>
              </div>
            </React.Fragment>
          ))}
        </div>
      </div>

      {/* ── Bottom wave curve ── */}
      <div className="gh-wave-wrap">
        <svg
          className="gh-wave"
          viewBox="0 0 1440 110"
          preserveAspectRatio="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M0,60 C240,110 480,10 720,55 C960,100 1200,20 1440,60 L1440,110 L0,110 Z"
            fill="rgba(54,4,5,0.18)"
          />
          <path
            d="M0,65 C240,115 480,15 720,60 C960,105 1200,25 1440,65 L1440,110 L0,110 Z"
            fill="var(--clr-ivory)"
          />
          <path
            d="M0,65 C240,115 480,15 720,60 C960,105 1200,25 1440,65"
            fill="none"
            stroke="var(--clr-gold)"
            strokeWidth="1.2"
            opacity="0.55"
          />
        </svg>
      </div>
    </section>
  );
};

export default GalleryHero;