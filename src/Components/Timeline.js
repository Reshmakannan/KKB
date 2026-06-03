import { useEffect, useRef, useState } from "react";
import "../Style/Timeline.css";

const milestones = [
  {
    year: "1998",
    title: "Founded KKB Garments",
    description:
      "Laid the cornerstone of a textile legacy with a vision to craft quality garments for generations to come.",
    position: "above",
    accent: "#6B0C0E",
  },
  {
    year: "2003",
    title: "Expansion into Manufacturing",
    description:
      "Scaled operations with state-of-the-art manufacturing facilities, multiplying production capacity and quality benchmarks.",
    position: "below",
    accent: "#C9942A",
  },
  {
    year: "2008",
    title: "Establishment of Arun Mills",
    description:
      "A landmark venture — Arun Mills emerged as a powerhouse in the textile industry, weaving ambition into every thread.",
    position: "above",
    accent: "#6B0C0E",
  },
  {
    year: "2013",
    title: "Business Diversification",
    description:
      "Broadened horizons across multiple verticals, transforming a focused enterprise into a resilient multi-sector group.",
    position: "below",
    accent: "#C9942A",
  },
  {
    year: "2020",
    title: "Industry Recognition",
    description:
      "Received prestigious accolades affirming decades of excellence, leadership, and enduring contribution to the industry.",
    position: "above",
    accent: "#6B0C0E",
  },
];

export default function MilestonesTimeline() {
  const sectionRef = useRef(null);
  const [inView, setInView] = useState(false);
  const [lineWidth, setLineWidth] = useState(0);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setInView(true);
      },
      { threshold: 0.15 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!inView) return;
    let start = null;
    const duration = 1800;
    const animate = (ts) => {
      if (!start) start = ts;
      const p = Math.min((ts - start) / duration, 1);
      setLineWidth(p * 100);
      if (p < 1) requestAnimationFrame(animate);
    };
    requestAnimationFrame(animate);
  }, [inView]);

  return (
    <section className="heritage-section" ref={sectionRef}>
      {/* Subtle background texture */}
      <div className="heritage-section__bg" />

      {/* Header */}
      <div className={`heritage-header ${inView ? "heritage-header--visible" : ""}`}>
        <p className="heritage-header__eyebrow">
          <span className="heritage-eyebrow-line" />
          Our Journey
          <span className="heritage-eyebrow-line" />
        </p>
        <h2 className="heritage-header__title">Milestones &amp; Legacy</h2>
        <p className="heritage-header__subtitle">
          Decades of determination, woven into a story of unwavering growth.
        </p>
      </div>

      {/* heritage stage */}
      <div className="heritage-stage">

        {/* Above cards */}
        <div className="heritage-row heritage-row--above">
          {milestones.map((m, i) =>
            m.position === "above" ? (
              <div
                key={i}
                className={`heritage-card heritage-card--above ${inView ? "heritage-card--visible" : ""}`}
                style={{ "--col": i + 1, "--delay": `${0.15 + i * 0.18}s` }}
              >
                <div className="heritage-card__inner" style={{ "--accent": m.accent }}>
                  <div className="heritage-card__corner heritage-card__corner--tl" />
                  <div className="heritage-card__corner heritage-card__corner--tr" />
                  <div className="heritage-card__corner heritage-card__corner--bl" />
                  <div className="heritage-card__corner heritage-card__corner--br" />
                  <span className="heritage-card__year">{m.year}</span>
                  <h3 className="heritage-card__title">{m.title}</h3>
                  <p className="heritage-card__desc">{m.description}</p>
                </div>
                {/* Connector stem down */}
                <div className="heritage-card__stem heritage-card__stem--down" />
              </div>
            ) : (
              <div key={i} className="heritage-card-placeholder" style={{ "--col": i + 1 }} />
            )
          )}
        </div>

        {/* The horizontal track */}
        <div className="heritage-track">
          <div
            className="heritage-track__line"
            style={{ width: `${lineWidth}%` }}
          />
          {milestones.map((m, i) => (
            <div
              key={i}
              className={`heritage-node ${inView ? "heritage-node--visible" : ""}`}
              style={{ "--col": i + 1, "--delay": `${0.3 + i * 0.18}s` }}
            >
              <div className="heritage-node__outer" />
              <div className="heritage-node__inner" />
              <span className="heritage-node__year">{m.year}</span>
            </div>
          ))}
        </div>

        {/* Below cards */}
        <div className="heritage-row heritage-row--below">
          {milestones.map((m, i) =>
            m.position === "below" ? (
              <div
                key={i}
                className={`heritage-card heritage-card--below ${inView ? "heritage-card--visible" : ""}`}
                style={{ "--col": i + 1, "--delay": `${0.15 + i * 0.18}s` }}
              >
                {/* Connector stem up */}
                <div className="heritage-card__stem heritage-card__stem--up" />
                <div className="heritage-card__inner" style={{ "--accent": m.accent }}>
                  <div className="heritage-card__corner heritage-card__corner--tl" />
                  <div className="heritage-card__corner heritage-card__corner--tr" />
                  <div className="heritage-card__corner heritage-card__corner--bl" />
                  <div className="heritage-card__corner heritage-card__corner--br" />
                  <span className="heritage-card__year">{m.year}</span>
                  <h3 className="heritage-card__title">{m.title}</h3>
                  <p className="heritage-card__desc">{m.description}</p>
                </div>
              </div>
            ) : (
              <div key={i} className="heritage-card-placeholder" style={{ "--col": i + 1 }} />
            )
          )}
        </div>
      </div>

      {/* Mobile vertical layout */}
      <div className="heritage-mobile">
        {milestones.map((m, i) => (
          <div
            key={i}
            className={`heritage-mobile-item ${inView ? "heritage-mobile-item--visible" : ""}`}
            style={{ "--delay": `${0.1 + i * 0.15}s`, "--accent": m.accent }}
          >
            <div className="heritage-mobile-item__node">
              <div className="heritage-mobile-item__dot" />
            </div>
            <div className="heritage-mobile-item__body">
              <div className="heritage-mobile-item__year">{m.year}</div>
              <div className="heritage-mobile-item__title">{m.title}</div>
              <p className="heritage-mobile-item__desc">{m.description}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Bottom ornament */}
      <div className="heritage-ornament">
        <svg viewBox="0 0 240 16" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M0 8 L100 8" stroke="#C9942A" strokeWidth="0.6" strokeOpacity="0.4" />
          <rect x="112" y="4" width="8" height="8" transform="rotate(45 116 8)" fill="none" stroke="#C9942A" strokeWidth="0.8" strokeOpacity="0.7" />
          <circle cx="116" cy="8" r="1.8" fill="#C9942A" fillOpacity="0.6" />
          <path d="M132 8 L240 8" stroke="#C9942A" strokeWidth="0.6" strokeOpacity="0.4" />
        </svg>
      </div>
    </section>
  );
}