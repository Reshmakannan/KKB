import React, { useEffect, useRef } from "react";
import "../Style/Newshero.css";

const NewsHero = () => {
  const heroRef = useRef(null);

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
    <section className="News-hero" ref={heroRef}>
      {/* ── Ambient background layers ── */}
      <div className="nh-bg-layer nh-bg-vignette" />
      <div className="nh-bg-layer nh-bg-grain" />
      <div className="nh-bg-layer nh-bg-radial" />

      {/* ── Decorative corner ornaments ── */}
      <svg
        className="nh-ornament nh-ornament--tl"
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
        className="nh-ornament nh-ornament--tr"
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
        <span key={i} className={`nh-particle nh-particle--${i + 1}`} />
      ))}

      {/* ── Hero Content ── */}
      <div className="nh-content">
        {/* Eyebrow label */}
        <div className="nh-eyebrow">
          <span className="nh-eyebrow__line" />
          <span className="nh-eyebrow__text">Frames of a Journey</span>
          <span className="nh-eyebrow__line" />
        </div>

        {/* Main headline */}
        <h1 className="nh-title">
          <span className="nh-title__row">
            <span className="nh-word nh-word--1">Seen</span>
            <span className="nh-word nh-word--2">With</span>
            <span className="nh-word nh-word--serif nh-word--3">Legacy.</span>
          </span>
          <span className="nh-title__row">
            <span className="nh-word nh-word--4">Filled</span>
            <span className="nh-word nh-word--5">With</span>
            <span className="nh-word nh-word--serif nh-word--6">Moments.</span>
          </span>
        </h1>

        {/* Sub-copy */}
        <p className="nh-subtitle">
          A collection of moments capturing leadership, legacy, growth, and the
          journey that continues to inspire generations.
        </p>

        {/* Stats — single horizontal row with dividers */}
        <div className="nh-stats">
          {[
            { num: "3+", label: "Decades of Excellence" },
            { num: "12", label: "Industry Accolades" },
            { num: "50K+", label: "Lives Transformed" },
          ].map(({ num, label }, i) => (
            <React.Fragment key={label}>
              {i > 0 && <span className="nh-stat-divider" />}
              <div
                className="nh-stat"
                style={{ "--stat-delay": `${1.0 + i * 0.15}s` }}
              >
                <span className="nh-stat__num">{num}</span>
                <span className="nh-stat__label">{label}</span>
              </div>
            </React.Fragment>
          ))}
        </div>
      </div>

      {/* ── Bottom wave curve ── */}
      <div className="nh-wave-wrap">
        <svg
          className="nh-wave"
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

export default NewsHero;
