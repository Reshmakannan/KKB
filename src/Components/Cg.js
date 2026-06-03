import React, { useMemo, useState, useCallback, useEffect, useRef } from "react";
import "../Style/Cg.css";

import labelAssistantImg from "../Assets/arun-kumar.jpg";
import kkbLungisImg from "../Assets/arun-kumar1.jpg";
import arunMillsImg from "../Assets/arun-kumar2.jpg";
import weavingUnitImg from "../Assets/arun-kumar3.jpg";

const careerCards = [
  {
    id: "01",
    year: "2000",
    eyebrow: "Entering the Business World",
    title: "From Label Assistant to Business Leader",
    image: labelAssistantImg,
    alt: "Mr. Arunkumar beginning his career in textile operations",
    description:
      "Mr. Arunkumar began his journey at M/s. K.K. Balusamy & Co. from the most grounded role of Label Assistant. From preparing glue for product labels to understanding daily production movement, he learned the business through real work, discipline, and observation.",
    highlight:
      "That early experience shaped a leader who understands people, process, product, and pressure from the inside.",
  },
  {
    id: "02",
    year: "KKB",
    eyebrow: "Family Business, Earned Responsibility",
    title: "Strengthening the Legacy of KKB Lungis",
    image: kkbLungisImg,
    alt: "KKB Lungis textile brand legacy",
    description:
      "KKB Lungis is a respected family business, but his position was earned through involvement and consistent contribution. He studied the pulse of the lungi trade, strengthened administration, and carried the brand forward with accountability.",
    highlight:
      "As Managing Director of KKB Lungies, he remains a dependable shoulder for the wider KKB Group companies.",
  },
  {
    id: "03",
    year: "MD",
    eyebrow: "Corporate Rise",
    title: "A Managing Director Defined by Action",
    image: arunMillsImg,
    alt: "Arun Mills and textile leadership",
    description:
      "With a firm Never Say No attitude, he turned traditional challenges into structured opportunities. His leadership brought sharper financial planning, stronger systems, and a confident move toward B2C growth.",
    highlight:
      "He also owns Arun Mills, adding manufacturing depth, scale, and future-ready strength to his textile vision.",
  },
  {
    id: "04",
    year: "Scale",
    eyebrow: "Strategic Expansion",
    title: "Expanding Tradition into a Larger Textile Vision",
    image: weavingUnitImg,
    alt: "Weaving and textile manufacturing units",
    description:
      "Under his guidance, the group expanded into knitted garments, formal wear, premium dhotis, home textiles, self-reliant weaving units, and grey material manufacturing.",
    highlight:
      "His growth story connects heritage with progress, preserving the roots of KKB while building a broader textile future.",
  },
];

const TOTAL = careerCards.length;

function getOffset(index, activeIndex) {
  const raw = index - activeIndex;
  return raw < 0 ? raw + TOTAL : raw;
}

export default function Cg() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState("next");
  const [animating, setAnimating] = useState(false);
  const [inView, setInView] = useState(false);
  const sectionRef = useRef(null);

  /* ── Intersection Observer: trigger scroll-in animations ── */
  useEffect(() => {
  const el = sectionRef.current;
  if (!el) return;

  const observer = new IntersectionObserver(
    ([entry]) => {
      if (entry.isIntersecting) {
        setInView(false);

        setTimeout(() => {
          setInView(true);
        }, 60);
      } else {
        setInView(false);
      }
    },
    { threshold: 0.18 }
  );

  observer.observe(el);

  return () => observer.disconnect();
}, []);

  const go = useCallback(
    (nextIndex) => {
      if (animating || nextIndex === activeIndex) return;
      const goingForward =
        nextIndex > activeIndex ||
        (activeIndex === TOTAL - 1 && nextIndex === 0);
      setDirection(goingForward ? "next" : "prev");
      setAnimating(true);
      setActiveIndex(nextIndex);
      setTimeout(() => setAnimating(false), 560);
    },
    [activeIndex, animating]
  );

  const goNext = useCallback(() => go((activeIndex + 1) % TOTAL), [activeIndex, go]);
  const goPrev = useCallback(() => go((activeIndex - 1 + TOTAL) % TOTAL), [activeIndex, go]);

  const layeredCards = useMemo(
    () =>
      careerCards.map((card, index) => ({
        ...card,
        offset: getOffset(index, activeIndex),
      })),
    [activeIndex]
  );

  return (
    <section
      className={`cg${inView ? " cg--visible" : ""}`}
      id="career-growth"
      ref={sectionRef}
    >
      <div className="cg__container">

        {/* ── Header ── */}
        <header className="cg__header">
          <div className="cg__kicker-row">
            <span className="cg__rule" />
            <span className="cg__kicker">Career Growth &amp; Corporate Rise</span>
            <span className="cg__rule" />
          </div>
          <h2 className="cg__title">
            Rise Begins Here
          </h2>
          <p className="cg__intro">
            A rise shaped by humility, operational mastery, and the responsibility
            of carrying KKB Lungis and Arun Mills into a stronger future.
          </p>
        </header>

        {/* ── Card stack (no shell wrapper) ── */}
        <div
          className={`cg__deck cg__deck--${direction}${animating ? " cg__deck--animating" : ""}`}
          aria-label="Career growth cards"
        >
          {layeredCards.map((card, index) => (
            <article
              key={card.id}
              className={`cg__card cg__card--o${card.offset}`}
              onClick={() => card.offset !== 0 && go(index)}
              tabIndex={card.offset === 0 ? 0 : -1}
              onKeyDown={(e) => e.key === "Enter" && card.offset !== 0 && go(index)}
              role="button"
              aria-current={card.offset === 0 ? "true" : undefined}
              aria-label={card.offset !== 0 ? `View ${card.eyebrow}` : undefined}
            >
              {/* Image */}
              <div className="cg__media">
                <img src={card.image} alt={card.alt} loading="lazy" />
                <div className="cg__media-grad" aria-hidden="true" />
                {/* Floating year badge over image */}
                <span className="cg__img-badge">{card.year}</span>
              </div>

              {/* Text */}
              <div className="cg__body">
                <span className="cg__eyebrow-label">{card.eyebrow}</span>
                <h3 className="cg__card-title">{card.title}</h3>
                <p className="cg__desc">{card.description}</p>
                <p className="cg__hl">{card.highlight}</p>
              </div>
            </article>
          ))}
        </div>

        {/* ── Controls ── */}
        <div className="cg__controls">
          <button
            type="button"
            className="cg__arrow cg__arrow--prev"
            onClick={goPrev}
            aria-label="Previous card"
          >
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
              <path d="M11 14L6 9L11 4" stroke="currentColor" strokeWidth="2"
                strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>

          <nav className="cg__pips" aria-label="Card navigation">
            {careerCards.map((card, index) => (
              <button
                key={card.id}
                type="button"
                className={`cg__pip${index === activeIndex ? " cg__pip--on" : ""}`}
                onClick={() => go(index)}
                aria-label={`Go to ${card.eyebrow}`}
                aria-pressed={index === activeIndex}
              />
            ))}
          </nav>

          <button
            type="button"
            className="cg__arrow cg__arrow--next"
            onClick={goNext}
            aria-label="Next card"
          >
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
              <path d="M7 4L12 9L7 14" stroke="currentColor" strokeWidth="2"
                strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
        </div>

        {/* Divider */}
        <div className="cg__divider" aria-hidden="true">
          <span /><span className="cg__gem">◆</span><span />
        </div>

      </div>
    </section>
  );
}