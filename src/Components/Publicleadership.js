import React, { useState, useEffect, useRef, useMemo } from "react";
import "../Style/Publicleadership.css";
import { useLanguage } from "../Context/Languagecontext";

/* ── Asset Matrix Map ────────────────────────────────────── */
import slide1Main from "../Assets/pl1.jpeg";
import slide1Sm1  from "../Assets/pl11.jpeg";
import slide1Sm2  from "../Assets/Service3.jpg";
import slide1Sm3  from "../Assets/Service1.jpg";

import slide2Main from "../Assets/Service3.jpg";
import slide2Sm1  from "../Assets/pl12.jpg";
import slide2Sm2  from "../Assets/Service1.jpg";
import slide2Sm3  from "../Assets/Service1.jpg";

import slide3Main from "../Assets/pl3.jpg";
import slide3Sm1  from "../Assets/pl13.jpeg";
import slide3Sm2  from "../Assets/Service1.jpg";
import slide3Sm3  from "../Assets/Service1.jpg";

import slide4Main from "../Assets/arun1.jpg";
import slide4Sm1  from "../Assets/pl14.JPG";
import slide4Sm2  from "../Assets/Service1.jpg";
import slide4Sm3  from "../Assets/Service1.jpg";

import slide5Main from "../Assets/pl5.jpg";
import slide5Sm1  from "../Assets/pl15.png";
import slide5Sm2  from "../Assets/Service1.jpg";
import slide5Sm3  from "../Assets/Service1.jpg";

// Decoupled Structural Configurations (Unique IDs, Indexes, Images)
const SLIDES_STRUCTURE_MAP = [
  {
    id: "stewardship",
    index: "01",
    mainImg: slide1Main,
    smallImgs: [slide1Sm1, slide1Sm2, slide1Sm3],
  },
  {
    id: "grassroots",
    index: "02",
    mainImg: slide2Main,
    smallImgs: [slide2Sm1, slide2Sm2, slide2Sm3],
  },
  {
    id: "civic",
    index: "03",
    mainImg: slide3Main,
    smallImgs: [slide3Sm1, slide3Sm2, slide3Sm3],
  },
  {
    id: "organisational",
    index: "04",
    mainImg: slide4Main,
    smallImgs: [slide4Sm1, slide4Sm2, slide4Sm3],
  },
  {
    id: "respect",
    index: "05",
    mainImg: slide5Main,
    smallImgs: [slide5Sm1, slide5Sm2, slide5Sm3],
  },
];

export default function PublicLeadership() {
  const [current, setCurrent] = useState(0);
  const [animating, setAnimating] = useState(false);
  const [direction, setDirection] = useState("next");
  const [visible, setVisible] = useState(false);
  const sectionRef = useRef(null);

  const { t, lang } = useLanguage();
  const leadershipData = t.publicLeadership;

  /* ── Dynamic Layout Composition ── */
  const localizedSlides = useMemo(() => {
    const slidesTranslations = leadershipData?.slides || {};
    return SLIDES_STRUCTURE_MAP.map((struct) => {
      const copy = slidesTranslations[struct.id] || {};
      return {
        ...struct,
        tag: copy.tag || "",
        title: copy.title || "",
        headline: copy.headline || "",
        body: copy.body || "",
        highlights: copy.highlights || [],
      };
    });
  }, [leadershipData]);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setVisible(true); },
      { threshold: 0.1 }
    );
    if (sectionRef.current) obs.observe(sectionRef.current);
    return () => obs.disconnect();
  }, []);

  const goTo = (dir) => {
    if (animating) return;
    const next = dir === "next" ? current + 1 : current - 1;
    if (next < 0 || next >= localizedSlides.length) return;
    setDirection(dir);
    setAnimating(true);
    setTimeout(() => { setCurrent(next); setAnimating(false); }, 560);
  };

  const jumpTo = (i) => {
    if (i === current || animating) return;
    setDirection(i > current ? "next" : "prev");
    setAnimating(true);
    setTimeout(() => { setCurrent(i); setAnimating(false); }, 560);
  };

  // Safe fallback initialization structure if localization arrays are initializing asynchronously
  const slide = localizedSlides[current] || { smallImgs: [], highlights: [] };
  const animClass = animating ? `anim-out-${direction}` : "anim-in";

  return (
    <section
      className={`pl-section ${visible ? "pl-visible" : ""} ${lang === 'ta' ? 'pl-section--tamil' : ''}`}
      ref={sectionRef}
    >
      {/* Background elements */}
      <div className="pl-bg-rings" aria-hidden="true" />
      <span className="pl-bg-blob pl-bg-blob--l" aria-hidden="true" />
      <span className="pl-bg-blob pl-bg-blob--r" aria-hidden="true" />

      {/* Decorative SVG swoosh lines */}
      <svg className="pl-swoosh" viewBox="0 0 800 600" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <path d="M 50 100 Q 200 300 100 500" stroke="rgba(244,199,100,0.15)" strokeWidth="1.5" fill="none"/>
        <path d="M 650 50 Q 750 250 620 550" stroke="rgba(244,199,100,0.1)" strokeWidth="1" fill="none"/>
      </svg>

      {/* Section header */}
      <div className="pl-header">
        <p className="pl-eyebrow">{leadershipData?.eyebrow}</p>
        <h2 className="pl-title">
          A <em>{leadershipData?.titleEmphasis}</em>{leadershipData?.titleNormal}
        </h2>
      </div>

      {/* Main viewport */}
      <div className="pl-viewport">

        {/* ════ LEFT — Editorial image collage ════ */}
        <div className="pl-left">
          <div
            className={`pl-collage ${animClass}`}
            key={`collage-${current}`}
          >
            {/* Large image — top right, dominant */}
            <div className="pl-img-large">
              <img
                src={slide.mainImg}
                alt={slide.title}
                className="pl-img"
                draggable={false}
              />
              {/* Index label top-left of large image */}
              <span className="pl-img-index">{slide.index}</span>
            </div>

            {/* Small image — bottom left, overlapping */}
            <div className="pl-img-small">
              <img
                src={slide.smallImgs?.[0]}
                alt={`${slide.title} details display`}
                className="pl-img"
                draggable={false}
              />
            </div>

            {/* Decorative accent block */}
            <div className="pl-accent-block" aria-hidden="true" />

            {/* Floating tag pill */}
            <span className="pl-collage-tag">{slide.tag}</span>
          </div>
        </div>

        {/* ════ RIGHT — Text panel ════ */}
        <div
          className={`pl-right ${animClass}`}
          key={`right-${current}`}
        >
          {/* Ornamental rule */}
          <div className="pl-rule" aria-hidden="true">
            <span className="pl-rule-dot" />
            <span className="pl-rule-line" />
          </div>

          {/* Title definitions */}
          <h3 className="pl-slide-title">{slide.title}</h3>
          <p className="pl-slide-headline">{slide.headline}</p>

          {/* Body content */}
          <p className="pl-slide-body">{slide.body}</p>

          {/* Highlights listing execution */}
          <ul className="pl-highlights">
            {slide.highlights?.map((h, i) => (
              <li key={i} className="pl-highlight" style={{ "--hi": i }}>
                <span className="pl-highlight-dot" aria-hidden="true" />
                <span className="pl-highlight-text">{h}</span>
              </li>
            ))}
          </ul>

          {/* Navigation layout modules */}
          <div className="pl-nav">
            <button
              className="pl-nav-btn"
              onClick={() => goTo("prev")}
              disabled={current === 0 || animating}
              aria-label="Previous Slide"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                <path d="M15 18l-6-6 6-6" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>

            <div className="pl-nav-counter">
              <span className="pl-nav-cur">{String(current + 1).padStart(2, "0")}</span>
              <span className="pl-nav-sep" aria-hidden="true" />
              <span className="pl-nav-tot">{String(localizedSlides.length).padStart(2, "0")}</span>
            </div>

            <div className="pl-dots">
              {localizedSlides.map((_, i) => (
                <button
                  key={i}
                  className={`pl-dot ${i === current ? "pl-dot--active" : ""}`}
                  onClick={() => jumpTo(i)}
                  aria-label={`Go to slide ${i + 1}`}
                />
              ))}
            </div>

            <button
              className="pl-nav-btn"
              onClick={() => goTo("next")}
              disabled={current === localizedSlides.length - 1 || animating}
              aria-label="Next Slide"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                <path d="M9 18l6-6-6-6" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
          </div>
        </div>

      </div>
    </section>
  );
}