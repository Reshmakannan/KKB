import React, { useEffect, useRef, useMemo } from "react";
import "../Style/Politicalhero.css";
import { useLanguage } from "../Context/Languagecontext";

// Structural configuration data arrays kept static outside render execution scope
const METRICS_LAYOUT_STRUCTURE = [
  { id: "experience", num: "3+" },
  { id: "accolades", num: "12" },
  { id: "transformed", num: "50K+" },
];

const PoliticalHero = () => {
  const heroRef = useRef(null);
  const { t, lang } = useLanguage();
  const heroData = t.politicalHero;

  /* ── Structural Assembly combining Translation Objects with Mapped Quantities ── */
  const localizedMetrics = useMemo(() => {
    const rawMetricsCopy = heroData?.metrics || {};
    return METRICS_LAYOUT_STRUCTURE.map((metric) => ({
      ...metric,
      label: rawMetricsCopy[metric.id] || "",
    }));
  }, [heroData]);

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

  return (
    <section className={`Political-hero ${lang === 'ta' ? 'Political-hero--tamil' : ''}`} ref={heroRef}>
      {/* ── Ambient background layers ── */}
      <div className="ph-bg-layer ph-bg-vignette" aria-hidden="true" />
      <div className="ph-bg-layer ph-bg-grain" aria-hidden="true" />
      <div className="ph-bg-layer ph-bg-radial" aria-hidden="true" />

      {/* ── Decorative corner ornaments ── */}
      <svg
        className="ph-ornament ph-ornament--tl"
        viewBox="0 0 120 120"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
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
        className="ph-ornament ph-ornament--tr"
        viewBox="0 0 120 120"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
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
        <span key={i} className={`ph-particle ph-particle--${i + 1}`} aria-hidden="true" />
      ))}

      {/* ── Hero Content ── */}
      <div className="ph-content">
        {/* Eyebrow label */}
        <div className="ph-eyebrow">
          <span className="ph-eyebrow__line" aria-hidden="true" />
          <span className="ph-eyebrow__text">{heroData?.eyebrow}</span>
          <span className="ph-eyebrow__line" aria-hidden="true" />
        </div>

        {/* Main headline structure dynamically structured splits */}
        <h1 className="ph-title">
          <span className="ph-title__row">
            <span className="ph-word ph-word--1">{heroData?.title?.row1?.word1}</span>
            <span className="ph-word ph-word--2">{heroData?.title?.row1?.word2}</span>
            <span className="ph-word ph-word--serif ph-word--3">{heroData?.title?.row1?.word3}</span>
          </span>
          <span className="ph-title__row">
            <span className="ph-word ph-word--4">{heroData?.title?.row2?.word1}</span>
            <span className="ph-word ph-word--5">{heroData?.title?.row2?.word2}</span>
            <span className="ph-word ph-word--serif ph-word--6">{heroData?.title?.row2?.word3}</span>
          </span>
        </h1>

        {/* Sub-copy */}
        <p className="ph-subtitle">{heroData?.subTitle}</p>

        {/* Stats Grid Platform — single horizontal row with dividers */}
        <div className="ph-stats">
          {localizedMetrics.map(({ id, num, label }, i) => (
            <React.Fragment key={id}>
              {i > 0 && <span className="ph-stat-divider" aria-hidden="true" />}
              <div
                className="ph-stat"
                style={{ "--stat-delay": `${1.0 + i * 0.15}s` }}
              >
                <span className="ph-stat__num">{num}</span>
                <span className="ph-stat__label">{label}</span>
              </div>
            </React.Fragment>
          ))}
        </div>
      </div>

      {/* ── Bottom wave curve vector alignment ── */}
      <div className="ph-wave-wrap" aria-hidden="true">
        <svg
          className="ph-wave"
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

export default PoliticalHero;