import React, { useEffect, useRef, useMemo } from "react";
import "../Style/Principles.css";
import { useLanguage } from "../Context/Languagecontext";

// Structural configuration map kept separate from content translations
const PRINCIPLES_LAYOUT_STRUCTURE = [
  { id: "education", icon: "🎓" },
  { id: "welfare", icon: "🤝" },
  { id: "youth", icon: "👫" },
  { id: "culture", icon: "🛕" },
  { id: "growth", icon: "📈" },
];

export default function Principles() {
  const sectionRef = useRef(null);
  const titleRef = useRef(null);
  const subtitleRef = useRef(null);
  const rowRef = useRef(null);
  const dividerRef = useRef(null);

  const { t, lang } = useLanguage();
  const principlesData = t.principles;

  /* ── Structural Assembly combining Translation Objects with Core Mappings ── */
  const localizedPrinciples = useMemo(() => {
    const rawPillarsCopy = principlesData?.pillars || {};
    return PRINCIPLES_LAYOUT_STRUCTURE.map((item) => {
      const copy = rawPillarsCopy[item.id] || {};
      return {
        ...item,
        label: copy.label || "",
        sub: copy.sub || "",
      };
    });
  }, [principlesData]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
          }
        });
      },
      { threshold: 0.15 }
    );

    [titleRef, subtitleRef, dividerRef, rowRef].forEach((r) => {
      if (r.current) observer.observe(r.current);
    });

    // Observe each shape individually for stagger setup animations
    const shapes = sectionRef.current?.querySelectorAll(".principle-shape");
    shapes?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <section className={`principles-section ${lang === 'ta' ? 'principles-section--tamil' : ''}`} ref={sectionRef}>
      {/* Decorative background elements */}
      <span className="principles-bg-circle principles-bg-circle--1" aria-hidden="true" />
      <span className="principles-bg-circle principles-bg-circle--2" aria-hidden="true" />
      <span className="principles-bg-ornament" aria-hidden="true">&#10022;</span>

      <div className="principles-inner">
        {/* ── Section Header ── */}
        <div className="principles-header">
          <p className="principles-eyebrow" ref={subtitleRef}>
            {principlesData?.eyebrow}
          </p>

          <div className="principles-divider" ref={dividerRef} aria-hidden="true">
            <span className="divider-line" />
            <span className="divider-gem">◆</span>
            <span className="divider-line" />
          </div>

          <h2 className="principles-title" ref={titleRef}>
            {principlesData?.titleNormal}
            <em>{principlesData?.titleEmphasis}</em>
            {principlesData?.titleSuffix}
          </h2>

          <p className="principles-tagline">
            {principlesData?.tagline}
          </p>
        </div>

        {/* ── Shapes Row Layer ── */}
        <div className="principles-row" ref={rowRef}>
          {localizedPrinciples.map((p, i) => (
            <div
              className="principle-shape"
              key={p.id}
              style={{ "--i": i }}
            >
              {/* Hexagon clip wrapper */}
              <div className="shape-hex">
                <div className="shape-hex-inner">
                  <span className="shape-icon" role="img" aria-label={p.label}>{p.icon}</span>
                </div>
              </div>

              {/* connector dot */}
              <span className="shape-dot" aria-hidden="true" />

              {/* Text below */}
              <div className="shape-text">
                <span className="shape-label">{p.label}</span>
                <span className="shape-sub">{p.sub}</span>
              </div>
            </div>
          ))}
        </div>

        {/* ── Footer flourish ── */}
        <div className="principles-footer-ornament" aria-hidden="true">
          <span>&#9670;</span>&#8194;&#8194;<span>&#9670;</span>&#8194;&#8194;<span>&#9670;</span>
        </div>
      </div>
    </section>
  );
}