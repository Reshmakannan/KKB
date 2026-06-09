import React, { useState, useEffect, useRef, useMemo } from "react";
import "../Style/Book.css";
import { useLanguage } from "../Context/Languagecontext";

import page1Img from "../Assets/book1.png";
import page2Img from "../Assets/book2.png";
import page3Img from "../Assets/book3.png";
import page4Img from "../Assets/book4.jpg";

// Structural data architecture configuration mapped statically outside the component lifecycle scope
const BOOK_LAYOUT_CONFIG = [
  {
    id: "ch1",
    num: "01",
    img: page1Img,
    accentColor: "#6B0C0E",
    itemIcons: ["🏫", "🌐", "🌱", "🌱", "🌱"],
  },
  {
    id: "ch2",
    num: "02",
    img: page2Img,
    accentColor: "#C9942A",
    itemIcons: ["🎓", "🎓", "⚙️", "🔧"],
  },
  {
    id: "ch3",
    num: "03",
    img: page3Img,
    accentColor: "#6B0C0E",
    itemIcons: ["💰", "🏅", "🤝", "📚"],
  },
  {
    id: "ch4",
    num: "04",
    img: page4Img,
    accentColor: "#C9942A",
    itemIcons: ["🏆", "🎓", "🤝", "✍️", "🌍"],
  },
];

export default function EducationalLegacy() {
  const [active, setActive] = useState(0);
  const [visible, setVisible] = useState(false);
  const [prevActive, setPrevActive] = useState(null);
  const sectionRef = useRef(null);

  const { t, lang } = useLanguage();
  const legacyData = t.educationalLegacy;

  /* ── Structural Assembly combining Translation Objects with Image Mappings ── */
  const localizedChapters = useMemo(() => {
    const rawChaptersCopy = legacyData?.chapters || {};
    return BOOK_LAYOUT_CONFIG.map((config) => {
      const copy = rawChaptersCopy[config.id] || {};
      const rawItems = copy.items || [];
      
      // Merge structural layout icons safely into items array
      const assembledItems = config.itemIcons.map((icon, index) => ({
        icon,
        name: rawItems[index]?.name || "",
        detail: rawItems[index]?.detail || "",
      }));

      return {
        ...config,
        label: copy.label || "",
        title: copy.title || "",
        sub: copy.sub || "",
        quote: copy.quote || "",
        quoteAuthor: copy.quoteAuthor || "",
        body: copy.body || "",
        items: assembledItems,
      };
    });
  }, [legacyData]);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.08 }
    );
    if (sectionRef.current) obs.observe(sectionRef.current);
    return () => obs.disconnect();
  }, []);

  const handleSelect = (i) => {
    if (i === active) return;
    setPrevActive(active);
    setActive(i);
    setTimeout(() => setPrevActive(null), 600);
  };

  const ch = localizedChapters[active] || { items: [] };

  return (
    <section className={`edulegacy-vtp-books-section ${visible ? "edulegacy-vtp-books-visible" : ""} ${lang === 'ta' ? 'edulegacy-vtp-books--tamil' : ''}`} ref={sectionRef}>

      {/* ── Decorative background ── */}
      <div className="edulegacy-vtp-bg-ring edulegacy-vtp-bg-ring--1" aria-hidden="true" />
      <div className="edulegacy-vtp-bg-ring edulegacy-vtp-bg-ring--2" aria-hidden="true" />
      <div className="edulegacy-vtp-bg-stripe" aria-hidden="true" />

      {/* ── Header ── */}
      <div className="edulegacy-vtp-header">
        <div className="edulegacy-vtp-header-eyebrow">
          <span className="edulegacy-vtp-eyebrow-dash" aria-hidden="true" />
          {legacyData?.eyebrow}
          <span className="edulegacy-vtp-eyebrow-dash" aria-hidden="true" />
        </div>
        <h2 className="edulegacy-vtp-header-title">
          {legacyData?.titleNormal}
          <em>{legacyData?.titleEmphasis}</em>
        </h2>
        <p className="edulegacy-vtp-header-sub">{legacyData?.subtitle}</p>
      </div>

      {/* ── Main layout ── */}
      <div className="edulegacy-vtp-layout">

        {/* Left — chapter tabs */}
        <nav className="edulegacy-vtp-tabs" aria-label="Chapters">
          {localizedChapters.map((c, i) => (
            <button
              key={c.id}
              className={`edulegacy-vtp-tab ${i === active ? "edulegacy-vtp-tab--active" : ""}`}
              onClick={() => handleSelect(i)}
              style={{ "--tab-accent": c.accentColor }}
            >
              <span className="edulegacy-vtp-tab-num">{c.num}</span>
              <div className="edulegacy-vtp-tab-text">
                <span className="edulegacy-vtp-tab-label">{c.label}</span>
                <span className="edulegacy-vtp-tab-title">{c.title}</span>
              </div>
              <span className="edulegacy-vtp-tab-arrow" aria-hidden="true">→</span>
            </button>
          ))}

          {/* Decorative vertical rule */}
          <div className="edulegacy-vtp-tabs-rule" aria-hidden="true" />
        </nav>

        {/* Right — content panel */}
        <div className="edulegacy-vtp-panel" key={active}>

          {/* Image strip */}
          <div className="edulegacy-vtp-panel-img-wrap">
            <img src={ch.img} alt={ch.title} className="edulegacy-vtp-panel-img" />
            <div className="edulegacy-vtp-panel-img-overlay" aria-hidden="true" />
            {/* Large ghost number on image */}
            <span className="edulegacy-vtp-panel-ghost-num" aria-hidden="true">{ch.num}</span>
            {/* Chapter badge */}
            <div className="edulegacy-vtp-panel-badge">{ch.label}</div>
          </div>

          {/* Text content */}
          <div className="edulegacy-vtp-panel-body">

            <div className="edulegacy-vtp-panel-top">
              <div className="edulegacy-vtp-panel-meta">
                <span className="edulegacy-vtp-panel-sub">{ch.sub}</span>
                <div className="edulegacy-vtp-panel-rule" style={{ "--rule-color": ch.accentColor }} aria-hidden="true" />
              </div>
              <h3 className="edulegacy-vtp-panel-title">{ch.title}</h3>

              {ch.quote && (
                <blockquote className="edulegacy-vtp-panel-quote">
                  <span className="edulegacy-vtp-quote-mark" aria-hidden="true">"</span>
                  <p>{ch.quote}</p>
                  <cite>— {ch.quoteAuthor}</cite>
                </blockquote>
              )}

              <p className="edulegacy-vtp-panel-desc">{ch.body}</p>
            </div>

            {/* Items grid */}
            <div className="edulegacy-vtp-items">
              {ch.items.map((item, i) => (
                <div
                  key={item.name + i}
                  className="edulegacy-vtp-item"
                  style={{ "--item-delay": `${0.08 + i * 0.07}s`, "--item-accent": ch.accentColor }}
                >
                  <span className="edulegacy-vtp-item-icon" role="img" aria-label="Bullet icon">{item.icon}</span>
                  <div className="edulegacy-vtp-item-content">
                    <strong className="edulegacy-vtp-item-name">{item.name}</strong>
                    <span className="edulegacy-vtp-item-detail">{item.detail}</span>
                  </div>
                  <span className="edulegacy-vtp-item-line" aria-hidden="true" />
                </div>
              ))}
            </div>

            {/* Dot navigation */}
            <div className="edulegacy-vtp-dots">
              {localizedChapters.map((chapterItem, i) => (
                <button
                  key={chapterItem.id}
                  className={`edulegacy-vtp-dot ${i === active ? "edulegacy-vtp-dot--active" : ""}`}
                  onClick={() => handleSelect(i)}
                  aria-label={`Go to ${chapterItem.label}`}
                  style={{ "--dot-accent": chapterItem.accentColor }}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ── Bottom ornament ── */}
      <div className="edulegacy-vtp-ornament" aria-hidden="true">
        <svg viewBox="0 0 320 20" fill="none" xmlns="http://www.w3.org/2000/svg">
          <line x1="0" y1="10" x2="130" y2="10" stroke="#C9942A" strokeWidth="0.6" strokeOpacity="0.35"/>
          <rect x="148" y="5" width="10" height="10" transform="rotate(45 153 10)" fill="none" stroke="#C9942A" strokeWidth="1" strokeOpacity="0.7"/>
          <circle cx="153" cy="10" r="2.5" fill="#C9942A" fillOpacity="0.55"/>
          <line x1="170" y1="10" x2="320" y2="10" stroke="#C9942A" strokeWidth="0.6" strokeOpacity="0.35"/>
        </svg>
      </div>
    </section>
  );
}