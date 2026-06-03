import { useEffect, useRef } from 'react';
import '../Style/Service.css';

import img1 from '../Assets/Service1.jpg';
import img2 from '../Assets/Service2.jpg';
import img3 from '../Assets/Service3.jpg';
import img4 from '../Assets/Service5.jpg';

const CARDS = [
  {
    id: 1,
    mod: 'sv-card--1 sv-card--img',
    img: img1,
    alt: 'Community gathering at a local event',
    // tag: 'Community',
    headline: 'Educational ',
    headlineItalic: 'Support',
    sub: 'Investing in minds, shaping the future.',
    // index: '01 / 04',
  },
  {
    id: 2,
    mod: 'sv-card--2 sv-card--img',
    img: img2,
    alt: 'Artisans at work in a local workshop',
    tag: 'Craftsmanship',
    headline: 'Hands That Build Dreams',
    headlineItalic: 'Build',
    sub: 'Supporting local makers & artisans.',
  },
  {
    id: 3,
    mod: 'sv-card--3 sv-card--img',
    img: img3,
    alt: 'Interview with a community leader',
    tag: 'Stories',
    headline: 'Social Impact',
    headlineItalic: ' Programs',
    sub: 'Conversations that matter.',
  },
  {
    id: 4,
    mod: 'sv-card--4 sv-card--quote',
    quote:
      "We were created to cut through the ordinary \u2014 to make things with the resources we had, to invite the world in, and ensure our culture's survival through design.",
    attr: '\u2014 Michael Murphy, Community Leader',
  },
  {
    id: 5,
    mod: 'sv-card--5 sv-card--img',
    img: img4,
    alt: 'Fishermen on a boat at dawn',
    tag: 'Empowerment',
    headline: 'Charity & ',
    headlineItalic: 'Welfare',
    sub: 'Lending a hand, lifting a soul.',
  },
];

function renderHeadline(headline, italicWord) {
  if (!italicWord) return headline;
  const parts = headline.split(italicWord);
  return (
    <>
      {parts[0]}
      <em>{italicWord}</em>
      {parts[1]}
    </>
  );
}

export default function Service() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const animated = section.querySelectorAll(
      '.service-header__eyebrow, .service-header__title, .service-header__desc, .sv-card'
    );

    const reset = () => {
      animated.forEach((el) => {
        el.style.animationName = 'none';
        el.style.opacity = '';
      });
    };

    const trigger = () => {
      animated.forEach((el) => {
        void el.offsetWidth;
        el.style.animationName = '';
      });
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          reset();
          requestAnimationFrame(() => requestAnimationFrame(trigger));
        }
      },
      { threshold: 0.1 }
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      className="service-section"
      ref={sectionRef}
      aria-label="Service Beyond Business"
    >
      <header className="service-header">
        <div className="service-header__left">
          <p className="service-header__eyebrow">Empowering People</p>
          <h2 className="service-header__title">
            Service <em>Beyond</em>
            <br />
            Business
          </h2>
        </div>
        <p className="service-header__desc">
          We don&apos;t just run a business &mdash; we invest in communities,
          uplift artisans, and leave a mark that outlasts any transaction.
        </p>
      </header>

      <div className="service-grid">
        {CARDS.map((card) => {
          if (card.quote) {
            return (
              <article key={card.id} className={`sv-card ${card.mod}`}>
                <span className="sv-quote__mark" aria-hidden="true">&ldquo;</span>
                <p className="sv-quote__text">{card.quote}</p>
                <p className="sv-quote__attr">{card.attr}</p>
              </article>
            );
          }

          return (
            <article key={card.id} className={`sv-card ${card.mod}`}>
              <img
                className="sv-card__img"
                src={card.img}
                alt={card.alt}
                loading="lazy"
              />
              <div className="sv-card__overlay" aria-hidden="true" />
              <div className="sv-card__content">
                {card.id === 1 ? (
                  <>
                    <div className="sv-card__top-label">
                      <span className="sv-card__index">{card.index}</span>
                      <span className="sv-card__tag">{card.tag}</span>
                    </div>
                    <div>
                      <div className="sv-card__rule" aria-hidden="true" />
                      <h2 className="sv-card__headline">
                        {renderHeadline(card.headline, card.headlineItalic)}
                      </h2>
                      {card.sub && <p className="sv-card__sub">{card.sub}</p>}
                    </div>
                  </>
                ) : (
                  <div>
                    <span className="sv-card__tag">{card.tag}</span>
                    <div className="sv-card__rule" aria-hidden="true" />
                    <h3 className="sv-card__headline">
                      {renderHeadline(card.headline, card.headlineItalic)}
                    </h3>
                    {card.sub && <p className="sv-card__sub">{card.sub}</p>}
                  </div>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}