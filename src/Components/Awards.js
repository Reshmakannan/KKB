import React, { useRef, useState, useEffect, useMemo } from 'react';
import '../Style/Awards.css';
import { useLanguage } from '../Context/Languagecontext';

// ── Asset Blueprint Matrix ───────────────────────────────────
import eduAward1Img    from '../Assets/arun-kumar10.jpeg';
import eduAward2Img    from '../Assets/hk20.jpg';
import communityImg    from '../Assets/s1 (1).jpeg';
import bizLeadImg      from '../Assets/Service5.jpg';
import pubRecogImg     from '../Assets/a14.JPG';
import honoraryImg     from '../Assets/kkb.webp';
import limcaImg        from '../Assets/arun-kumar8.jpg';
import asianImg        from '../Assets/ak1.JPG';
import tamilanImg      from '../Assets/ar.png';
import bniBadgeImg     from '../Assets/ar1.png';
import dialysisImg     from '../Assets/ar2.png';
import templeImg       from '../Assets/Service7.jpg';

// Core Structural Map Array (Maintains functional logic, asset maps and theme accents)
const AWARDS_STRUCTURAL_BLUEPRINT = [
  { id: 1,  key: 'feeConcession',      catKey: 'educational',       icon: '🎓', accent: '#F4C764', image: eduAward1Img },
  { id: 2,  key: 'teacherGratuity',    catKey: 'educational',       icon: '🎓', accent: '#C9942A', image: eduAward2Img },
  { id: 3,  key: 'aruseva',            catKey: 'community',         icon: '🤝', accent: '#8B1A1A', image: communityImg },
  { id: 4,  key: 'dialysisUnit',       catKey: 'community',         icon: '🤝', accent: '#F4C764', image: bizLeadImg },
  { id: 5,  key: 'bniBeacon',          catKey: 'business',          icon: '🏆', accent: '#C9942A', image: pubRecogImg },
  { id: 6,  key: 'balusamyCo',         catKey: 'business',          icon: '🏆', accent: '#F4C764', image: honoraryImg },
  { id: 7,  key: 'limcaBook',          catKey: 'worldRecord',       icon: '🌍', accent: '#8B1A1A', image: limcaImg },
  { id: 8,  key: 'asianBook',          catKey: 'worldRecord',       icon: '🌍', accent: '#C9942A', image: asianImg },
  { id: 9,  key: 'roleModel',          catKey: 'honorary',          icon: '✦',  accent: '#F4C764', image: tamilanImg },
  { id: 10, key: 'rajagopuram',        catKey: 'honorary',          icon: '✦',  accent: '#8B1A1A', image: bniBadgeImg },
  { id: 11, key: 'canadaGrant',        catKey: 'tamilContribution', icon: '📖', accent: '#C9942A', image: dialysisImg },
  { id: 12, key: 'politicalEminence',  catKey: 'communityLead',     icon: '🌟', accent: '#F4C764', image: templeImg },
];

// Configuration for Bottom Filter Footer (Static Category Mapping keys)
const LEGEND_FILTER_KEYS = ['educational', 'community', 'business', 'worldRecord', 'honorary'];

export default function Awards() {
  const trackRef = useRef(null);
  const { t, lang } = useLanguage();
  const awardsCopy = t.awardsSection;

  const [isPaused, setIsPaused] = useState(false);
  const [hoveredId, setHoveredId] = useState(null);

  /* ── Structural Assembly combining Translation Assets ── */
  const localizedAwards = useMemo(() => {
    const itemsCopy = awardsCopy?.items || {};
    const catsCopy  = awardsCopy?.categories || {};

    return AWARDS_STRUCTURAL_BLUEPRINT.map((struct) => {
      const copy = itemsCopy[struct.key] || {};
      return {
        id:          struct.id,
        category:    catsCopy[struct.catKey] || '',
        categoryIcon: struct.icon,
        accent:      struct.accent,
        image:       struct.image,
        title:       copy.title       || '',
        subtitle:    copy.subtitle    || '',
        description: copy.description || '',
        year:        copy.year        || '',
      };
    });
  }, [awardsCopy]);

  // Duplicate structured list for seamless infinite marquee execution loops
  const marqueeBufferCollection = useMemo(() => (
    [...localizedAwards, ...localizedAwards]
  ), [localizedAwards]);

  // Pause marquee ticker animations on desktop interactive hooks
  const handleMouseEnter = (compositeId) => {
    setIsPaused(true);
    setHoveredId(compositeId);
  };

  const handleMouseLeave = () => {
    setIsPaused(false);
    setHoveredId(null);
  };

  // Mobile Touch optimization parameters
  const handleTouchStart = (compositeId) => {
    setIsPaused(true);
    setHoveredId(compositeId);
  };

  const handleTouchEnd = () => {
    setTimeout(() => {
      setIsPaused(false);
      setHoveredId(null);
    }, 1200);
  };

  return (
    <section
      className={`awards-section ${lang === 'ta' ? 'awards-section--tamil' : ''}`}
      id="awards"
    >
      {/* ── Background atmosphere ── */}
      <div className="awards-bg-glow awards-glow-left"  aria-hidden="true" />
      <div className="awards-bg-glow awards-glow-right" aria-hidden="true" />

      {/* ── Header ── */}
      <div className="awards-header">
        <span className="awards-eyebrow">{awardsCopy?.eyebrow}</span>
        <h2 className="awards-title">{awardsCopy?.title}</h2>
        <p className="awards-subtitle">{awardsCopy?.subtitle}</p>
        <div className="awards-ornament" aria-hidden="true">
          <span className="orn-line" />
          <span className="orn-star">✦</span>
          <span className="orn-star dim">✦</span>
          <span className="orn-star">✦</span>
          <span className="orn-line" />
        </div>
      </div>

      {/* ── Slider Viewport ── */}
      <div className="awards-slider-viewport">
        {/* Mirror masking overlays */}
        <div className="awards-fade awards-fade-left"  aria-hidden="true" />
        <div className="awards-fade awards-fade-right" aria-hidden="true" />

        <div
          ref={trackRef}
          className={`awards-track ${isPaused ? 'awards-track--paused' : ''}`}
          aria-label="Awards carousel"
        >
          {marqueeBufferCollection.map((award, index) => {
            const uniqueCompositeKey = `${award.id}-${index}`;
            return (
              <article
                key={uniqueCompositeKey}
                className={`award-card ${hoveredId === uniqueCompositeKey ? 'award-card--active' : ''}`}
                style={{ '--accent': award.accent }}
                onMouseEnter={() => handleMouseEnter(uniqueCompositeKey)}
                onMouseLeave={handleMouseLeave}
                onTouchStart={() => handleTouchStart(uniqueCompositeKey)}
                onTouchEnd={handleTouchEnd}
              >
                {/* ── Image layer ── */}
                <div className="award-card__img-wrap">
                  {award.image ? (
                    <img
                      src={award.image}
                      alt={award.title}
                      className="award-card__img"
                      loading="lazy"
                    />
                  ) : (
                    <div className="award-card__img-placeholder" aria-hidden="true">
                      <span className="placeholder-icon">{award.categoryIcon}</span>
                      <div className="placeholder-grid" />
                    </div>
                  )}
                  <div className="award-card__overlay" aria-hidden="true" />
                </div>

                {/* ── Content layer ── */}
                <div className="award-card__content">
                  <div className="award-card__top">
                    <span className="award-card__category">
                      <span className="award-card__category-icon" aria-hidden="true">
                        {award.categoryIcon}
                      </span>
                      {award.category}
                    </span>
                    <span className="award-card__year">{award.year}</span>
                  </div>

                  <div className="award-card__bottom">
                    <div className="award-card__accent-bar" aria-hidden="true" />
                    <h3 className="award-card__title">{award.title}</h3>
                    <p className="award-card__subtitle">{award.subtitle}</p>
                    <p className="award-card__desc">{award.description}</p>
                  </div>
                </div>

                {/* corner ornament */}
                <div className="award-card__corner-ornament" aria-hidden="true" />
              </article>
            );
          })}
        </div>
      </div>

      {/* ── Category legend footer ── */}
      <div className="awards-legend">
        {LEGEND_FILTER_KEYS.map((catKey) => (
          <span key={catKey} className="legend-pill">
            {awardsCopy?.categories?.[catKey] || ''}
          </span>
        ))}
      </div>
    </section>
  );
}