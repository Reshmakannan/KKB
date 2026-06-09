import React, { useState, useEffect, useRef, useMemo } from "react";
import "../Style/Communitywelfare.css";
import { useLanguage } from "../Context/Languagecontext";

// Structural data and layout token configuration separate from display language copy
const PILLARS_LAYOUT_CONFIG = [
  {
    id: "arul",
    index: "01",
    accent: "#C9942A",
    glyph: "✦",
    statKeys: [
      { key: "s1", value: "Daily" },
      { key: "s2", value: "100%" },
      { key: "s3", value: "∞" },
    ],
  },
  {
    id: "dialysis",
    index: "02",
    accent: "#6B0C0E",
    glyph: "❧",
    statKeys: [
      { key: "s1", value: "1 Lakh" },
      { key: "s2", value: "1,503" },
      { key: "s3", value: "13 Yrs" },
    ],
  },
  {
    id: "aatma",
    index: "03",
    accent: "#9A3A3C",
    glyph: "◈",
    statKeys: [
      { key: "s1", value: "₹6 L" },
      { key: "s2", value: "Active" },
      { key: "s3", value: "Community" },
    ],
  },
];

/* ── Single Pillar Card Component ── */
function PillarCard({ pillar, index }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) setVisible(true);
      },
      { threshold: 0.18 }
    );

    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return (
    <article
      ref={ref}
      className={`cw-card ${visible ? "cw-card--visible" : ""}`}
      style={{
        "--accent": pillar.accent,
        "--delay": `${index * 0.15}s`,
      }}
    >
      <div className="cw-card-stripe">
        <span className="cw-card-index">{pillar.index}</span>
        <span className="cw-card-glyph" aria-hidden="true">{pillar.glyph}</span>
      </div>

      <div className="cw-card-body">
        <span className="cw-card-tag">{pillar.tag}</span>

        <div className="cw-card-titles">
          <h3 className="cw-card-title">{pillar.title}</h3>
          <p className="cw-card-headline">{pillar.headline}</p>
        </div>

        <div className="cw-card-rule" aria-hidden="true">
          <span className="cw-rule-dot" />
          <span className="cw-rule-line" />
          <span className="cw-rule-dot" />
        </div>

        <p className="cw-card-text">{pillar.body}</p>

        <div className="cw-stats">
          {pillar.stats.map((s) => (
            <div className="cw-stat" key={s.label}>
              <span className="cw-stat-value">{s.value}</span>
              <span className="cw-stat-label">{s.label}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="cw-card-glow" aria-hidden="true" />

      <span className="cw-card-corner cw-card-corner--tl" aria-hidden="true">✦</span>
      <span className="cw-card-corner cw-card-corner--br" aria-hidden="true">✦</span>
    </article>
  );
}

/* ── Main Section Component ── */
export default function CommunityWelfare() {
  const sectionRef = useRef(null);
  const [secVisible, setSecVisible] = useState(false);

  const { t, lang } = useLanguage();
  const welfareData = t.communityWelfare;

  /* ── Structural Assembly combining Translation Resource Objects with Layout Config ── */
  const localizedPillars = useMemo(() => {
    const rawPillarsCopy = welfareData?.pillars || {};
    return PILLARS_LAYOUT_CONFIG.map((config) => {
      const copy = rawPillarsCopy[config.id] || {};
      const statsTranslation = copy.stats || {};

      // Map numerical metrics safely to localized labels
      const processedStats = config.statKeys.map((stat) => ({
        value: stat.value,
        label: statsTranslation[stat.key] || "",
      }));

      return {
        ...config,
        tag: copy.tag || "",
        title: copy.title || "",
        headline: copy.headline || "",
        body: copy.body || "",
        stats: processedStats,
      };
    });
  }, [welfareData]);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setSecVisible(true); },
      { threshold: 0.08 }
    );
    if (sectionRef.current) obs.observe(sectionRef.current);
    return () => obs.disconnect();
  }, []);

  return (
    <section
      className={`cw-section ${secVisible ? "cw-section--visible" : ""} ${lang === 'ta' ? 'cw-section--tamil' : ''}`}
      ref={sectionRef}
    >
      {/* ── Background textures ── */}
      <div className="cw-bg-grid" aria-hidden="true" />
      <span className="cw-bg-blob cw-bg-blob--1" aria-hidden="true" />
      <span className="cw-bg-blob cw-bg-blob--2" aria-hidden="true" />

      {/* ── Header ── */}
      <header className="cw-header">
        <div className="cw-header-line">
          <span className="cw-header-dash" aria-hidden="true" />
          <span className="cw-eyebrow">{welfareData?.eyebrow}</span>
          <span className="cw-header-dash" aria-hidden="true" />
        </div>

        <h2 className="cw-title">
          <em>{welfareData?.titleEmphasis}</em>
          {welfareData?.titleNormal}
        </h2>

        <p className="cw-lead">{welfareData?.lead}</p>

        {/* Ornamental divider */}
        <div className="cw-ornament" aria-hidden="true">
          <span className="cw-orn-line" />
          <span className="cw-orn-diamond">◆</span>
          <span className="cw-orn-sm">◆</span>
          <span className="cw-orn-diamond">◆</span>
          <span className="cw-orn-line" />
        </div>
      </header>

      {/* ── Cards Grid Display ── */}
      <div className="cw-grid">
        {localizedPillars.map((p, i) => (
          <PillarCard pillar={p} index={i} key={p.id} />
        ))}
      </div>

      {/* ── Closing quote statement panel ── */}
      <div className="cw-closing">
        <blockquote className="cw-closing-quote">
          {welfareData?.closingQuote}
          <cite>{welfareData?.closingAuthor}</cite>
        </blockquote>
      </div>
    </section>
  );
}