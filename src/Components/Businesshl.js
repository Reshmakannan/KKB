import React, { useEffect, useMemo, useRef, useState } from "react";
import "../Style/Businesshl.css";
import cardImg1 from "../Assets/kkb.webp";
import cardImg2 from "../Assets/kkb.webp";
import cardImg3 from "../Assets/kkb.webp";

const cards = [
  {
    id: "01",
    image: cardImg1,
    label: "Brand Legacy",
    title: "A trusted identity with a sharper presence",
    description:
      "We refine the brand story with a more polished visual language, helping it feel established, premium, and instantly recognizable across every touchpoint.",
    metric: "30+",
    metricLabel: "Years of trust",
    cardText:
      "A heritage-led business deserves a presentation that feels refined, current, and memorable in every interaction.",
  },
  {
    id: "02",
    image: cardImg2,
    label: "Retail Strength",
    title: "Consistency that travels across every market",
    description:
      "From distribution visibility to customer-facing presentation, the brand experience is shaped to feel clear, premium, and aligned wherever people encounter it.",
    metric: "100+",
    metricLabel: "Dealer partners",
    cardText:
      "Every outlet, dealer, and display should communicate the same confidence and quality without losing local relevance.",
  },
  {
    id: "03",
    image: cardImg3,
    label: "Customer Recall",
    title: "Memorable details that deepen recognition",
    description:
      "The brand becomes easier to remember when typography, structure, hierarchy, and presentation work together with precision and restraint.",
    metric: "50K+",
    metricLabel: "Customer reach",
    cardText:
      "Premium brands stay in memory because they repeat their strengths with clarity, balance, and a strong sense of identity.",
  },
];

function getPosition(index, activeIndex, total) {
  const diff = index - activeIndex;
  if (diff === 0) return "active";
  if ((activeIndex - 1 + total) % total === index) return "prev";
  if ((activeIndex + 1) % total === index) return "next";
  return "hidden";
}

export default function BusinessHighlight() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [visible, setVisible] = useState(false);
  const sectionRef = useRef(null);
  const touchStartX = useRef(0);

  const activeCard = cards[activeIndex];
  const positionedCards = useMemo(
    () =>
      cards.map((card, index) => ({
        ...card,
        position: getPosition(index, activeIndex, cards.length),
      })),
    [activeIndex],
  );

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
        }
      },
      { threshold: 0.2 },
    );

    if (sectionRef.current) observer.observe(sectionRef.current);

    return () => observer.disconnect();
  }, []);

  const goNext = () => {
    setActiveIndex((prev) => (prev + 1) % cards.length);
  };

  const goPrev = () => {
    setActiveIndex((prev) => (prev - 1 + cards.length) % cards.length);
  };

  const handleTouchStart = (event) => {
    touchStartX.current = event.touches[0].clientX;
  };

  const handleTouchEnd = (event) => {
    const delta = event.changedTouches[0].clientX - touchStartX.current;
    if (Math.abs(delta) < 40) return;
    if (delta < 0) goNext();
    else goPrev();
  };

  return (
    <section
      ref={sectionRef}
      className={`business-highlight${
        visible ? " business-highlight--visible" : ""
      }`}
      id="business-highlight"
    >
      <div className="business-highlight__container">
        <div className="business-highlight__content">
          <span className="business-highlight__eyebrow">
            Business Highlight
          </span>

          <h2 className="business-highlight__title">BUILDING THE BRAND</h2>

          <div key={activeCard.id} className="business-highlight__copy">
            <p className="business-highlight__label">{activeCard.label}</p>
            <h3 className="business-highlight__headline">{activeCard.title}</h3>
            <p className="business-highlight__description">
              {activeCard.description}
            </p>

            <div className="business-highlight__stat">
              <strong>{activeCard.metric}</strong>
              <span>{activeCard.metricLabel}</span>
            </div>
          </div>
        </div>

        <div className="business-highlight__carousel-wrap">
          <div
            className="business-highlight__carousel"
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
          >
            {positionedCards.map((card) => (
              <article
                key={card.id}
                className={`business-highlight__card business-highlight__card--${card.position}`}
                aria-hidden={card.position !== "active"}
              >
                <div className="business-highlight__card-badge">{card.id}</div>

                <div className="business-highlight__card-avatar">
                  <img src={card.image} alt={card.label} />
                </div>

                <div className="business-highlight__card-body">
                  <h4>{card.label}</h4>
                  <p>{card.cardText}</p>
                </div>

                <div className="business-highlight__card-footer">
                  <strong>{card.metric}</strong>
                  <span>{card.metricLabel}</span>
                </div>
              </article>
            ))}
          </div>

          <div className="business-highlight__controls">
            <button
              type="button"
              className="business-highlight__arrow"
              onClick={goPrev}
              aria-label="Previous card"
            >
              &#8592;
            </button>

            <div className="business-highlight__dots">
              {cards.map((card, index) => (
                <button
                  key={card.id}
                  type="button"
                  className={`business-highlight__dot${
                    index === activeIndex
                      ? " business-highlight__dot--active"
                      : ""
                  }`}
                  onClick={() => setActiveIndex(index)}
                  aria-label={`Show card ${index + 1}`}
                />
              ))}
            </div>

            <button
              type="button"
              className="business-highlight__arrow"
              onClick={goNext}
              aria-label="Next card"
            >
              &#8594;
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
