import { useState, useEffect, useRef } from "react";
import "../Style/Publicleadership.css";

import slide1Main   from "../Assets/Service1.jpg";
import slide1Sm1    from "../Assets/Service2.jpg";
import slide1Sm2    from "../Assets/Service3.jpg";
import slide1Sm3    from "../Assets/Service1.jpg";

import slide2Main   from "../Assets/Service1.jpg";
import slide2Sm1    from "../Assets/Service1.jpg";
import slide2Sm2    from "../Assets/Service1.jpg";
import slide2Sm3    from "../Assets/Service1.jpg";

import slide3Main   from "../Assets/Service1.jpg";
import slide3Sm1    from "../Assets/Service1.jpg";
import slide3Sm2    from "../Assets/Service1.jpg";
import slide3Sm3    from "../Assets/Service1.jpg";

import slide4Main   from "../Assets/Service1.jpg";
import slide4Sm1    from "../Assets/Service1.jpg";
import slide4Sm2    from "../Assets/Service1.jpg";
import slide4Sm3    from "../Assets/Service1.jpg";

import slide5Main   from "../Assets/Service1.jpg";
import slide5Sm1    from "../Assets/Service1.jpg";
import slide5Sm2    from "../Assets/Service1.jpg";
import slide5Sm3    from "../Assets/Service1.jpg";

const slides = [
  {
    id: 1,
    index: "01",
    tag: "Electoral Stewardship",
    title: "Campaign Contributions",
    headline: "The Man Behind the Victory",
    body: "Arunkumar Balusamy has been the quiet architect behind several significant electoral outcomes in Erode. Without allegiance to any single flag, he has lent his organisational acumen, community reach, and tireless ground-level effort to ensure that capable candidates earned the mandate of the people — from the 2011 Assembly elections to the 2026 General Elections.",
    highlights: [
      "2011 & 2025 — V.C. Chandrakumar, MLA victories",
      "2021 — Thirumahan Everaa, Erode East MLA",
      "2025 Bye-Election — EVKS Elangovan, MLA",
      "2026 — Vijay Balaji & K. Anandamohan, MLAs",
    ],
    mainImg: slide1Main,
    smallImgs: [slide1Sm1, slide1Sm2, slide1Sm3],
  },
  {
    id: 2,
    index: "02",
    tag: "Grassroots Power",
    title: "Community Mobilisation",
    headline: "Unity as a Force for Change",
    body: "More than any single institution or event, it is Arunkumar Balusamy's ability to unite people that defines his public life. Across caste lines, professional groups, and generational divides, he has brought communities together under a common sense of purpose — channelling collective energy toward civic progress and social upliftment.",
    highlights: [
      "Cross-community coordination across Erode district",
      "Mobilised business, educational & social networks",
      "Trusted intermediary between public and administration",
      "Led large-scale community events and gatherings",
    ],
    mainImg: slide2Main,
    smallImgs: [slide2Sm1, slide2Sm2, slide2Sm3],
  },
  {
    id: 3,
    index: "03",
    tag: "Civic Presence",
    title: "Public Engagement",
    headline: "Always Present, Always Serving",
    body: "Whether presiding over a felicitation, inaugurating a community initiative, or simply lending his presence and voice to a cause, Arunkumar Balusamy has cultivated a reputation as a man who shows up. His public engagement goes far beyond formality — it is grounded in genuine relationships with citizens, officials, and institutions alike.",
    highlights: [
      "Regular participant in district-level civic forums",
      "Invited speaker at academic and cultural events",
      "Active presence at Erode Government Hospital initiatives",
      "Recognised by district collectors and commissioners",
    ],
    mainImg: slide3Main,
    smallImgs: [slide3Sm1, slide3Sm2, slide3Sm3],
  },
  {
    id: 4,
    index: "04",
    tag: "Organisational Leadership",
    title: "Leadership Across Organisations",
    headline: "A Leader in Every Room",
    body: "Arunkumar Balusamy does not lead from distance. As Managing Trustee of KKB Religious Trust, Joint Secretary of multiple educational trusts, Trustee of Young Traders Welfare Association, and chapter director of BNI Erode Beacon, he has built a track record of hands-on, outcome-oriented leadership across domains — religious, educational, commercial, and social.",
    highlights: [
      "BNI Beacon Chapter — ₹120 Crores in business generated",
      "Mudaliar Educational Trust — Joint Secretary",
      "KKB Religious Trust — Managing Trustee",
      "AIMPA Youth Wing — Regional Leader",
    ],
    mainImg: slide4Main,
    smallImgs: [slide4Sm1, slide4Sm2, slide4Sm3],
  },
  {
    id: 5,
    index: "05",
    tag: "Cross-Party Respect",
    title: "Trusted Across the Aisle",
    headline: "Beyond Party — A Statesman's Stature",
    body: "The truest measure of a public figure's standing is not the party he belongs to, but the respect he commands from all sides. Former Chief Minister Edappadi K. Palaniswami and Minister K.A. Sengottaiyan have personally sought Arunkumar Balusamy's counsel and support — a testament to the rare trust he has built through decades of consistent, principled service.",
    highlights: [
      "Sought by leaders across Tamil Nadu's political spectrum",
      "Known for fair, impartial community representation",
      "Personal visits by former CM & sitting ministers",
      "Considered a statesman of Erode's civil society",
    ],
    mainImg: slide5Main,
    smallImgs: [slide5Sm1, slide5Sm2, slide5Sm3],
  },
];

export default function PublicLeadership() {
  const [current, setCurrent]     = useState(0);
  const [animating, setAnimating] = useState(false);
  const [direction, setDirection] = useState("next");
  const [visible, setVisible]     = useState(false);
  const sectionRef = useRef(null);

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
    if (next < 0 || next >= slides.length) return;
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

  const slide = slides[current];
  const animClass = animating ? `anim-out-${direction}` : "anim-in";

  return (
    <section
      className={`pl-section ${visible ? "pl-visible" : ""}`}
      ref={sectionRef}
    >
      {/* Background elements */}
      <div className="pl-bg-rings" />
      <span className="pl-bg-blob pl-bg-blob--l" />
      <span className="pl-bg-blob pl-bg-blob--r" />

      {/* Decorative SVG swoosh lines like in the reference */}
      <svg className="pl-swoosh" viewBox="0 0 800 600" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M 50 100 Q 200 300 100 500" stroke="rgba(244,199,100,0.15)" strokeWidth="1.5" fill="none"/>
        <path d="M 650 50 Q 750 250 620 550" stroke="rgba(244,199,100,0.1)" strokeWidth="1" fill="none"/>
      </svg>

      {/* Section header */}
      <div className="pl-header">
        <p className="pl-eyebrow">Public Life & Civic Leadership</p>
        <h2 className="pl-title">A <em>Statesman's</em> Legacy</h2>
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
                src={slide.smallImgs[0]}
                alt={`${slide.title} detail`}
                className="pl-img"
                draggable={false}
              />
            </div>

            {/* Decorative accent block — like the reference's partial dark rect */}
            <div className="pl-accent-block" />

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
          <div className="pl-rule">
            <span className="pl-rule-dot" />
            <span className="pl-rule-line" />
          </div>

          {/* Title */}
          <h3 className="pl-slide-title">{slide.title}</h3>
          <p className="pl-slide-headline">{slide.headline}</p>

          {/* Body */}
          <p className="pl-slide-body">{slide.body}</p>

          {/* Highlights */}
          <ul className="pl-highlights">
            {slide.highlights.map((h, i) => (
              <li key={i} className="pl-highlight" style={{ "--hi": i }}>
                <span className="pl-highlight-dot" />
                <span className="pl-highlight-text">{h}</span>
              </li>
            ))}
          </ul>

          {/* Navigation */}
          <div className="pl-nav">
            <button
              className="pl-nav-btn"
              onClick={() => goTo("prev")}
              disabled={current === 0 || animating}
              aria-label="Previous"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                <path d="M15 18l-6-6 6-6" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>

            <div className="pl-nav-counter">
              <span className="pl-nav-cur">{String(current + 1).padStart(2, "0")}</span>
              <span className="pl-nav-sep" />
              <span className="pl-nav-tot">{String(slides.length).padStart(2, "0")}</span>
            </div>

            <div className="pl-dots">
              {slides.map((_, i) => (
                <button
                  key={i}
                  className={`pl-dot ${i === current ? "pl-dot--active" : ""}`}
                  onClick={() => jumpTo(i)}
                  aria-label={`Slide ${i + 1}`}
                />
              ))}
            </div>

            <button
              className="pl-nav-btn"
              onClick={() => goTo("next")}
              disabled={current === slides.length - 1 || animating}
              aria-label="Next"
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