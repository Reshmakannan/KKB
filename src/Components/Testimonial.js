import React, { useState, useEffect, useRef, useMemo } from 'react';
import '../Style/Testimonial.css';
import { useLanguage } from '../Context/Languagecontext';

// Core Structural Map Array (Holds functional configurations, styles and indices)
const TESTIMONIALS_STRUCTURAL_BLUEPRINT = [
  { id: 1,  itemKey: 'priyaLakshmi',   catKey: 'student',         initials: 'PL', accent: '#F4C764' },
  { id: 2,  itemKey: 'karthikRajan',   catKey: 'student',         initials: 'KR', accent: '#F4C764' },
  { id: 3,  itemKey: 'mrsSaraswathi',  catKey: 'teacher',         initials: 'SS', accent: '#C9942A' },
  { id: 4,  itemKey: 'mrVenkadesh',    catKey: 'teacher',         initials: 'MV', accent: '#C9942A' },
  { id: 5,  itemKey: 'sSanthakumari',  catKey: 'communityLeader', initials: 'SK', accent: '#F9DB96' },
  { id: 6,  itemKey: 'cKathiravan',    catKey: 'communityLeader', initials: 'CK', accent: '#F9DB96' },
  { id: 7,  itemKey: 'chandrasekar',   catKey: 'businessLeader',  initials: 'CS', accent: '#F4C764' },
  { id: 8,  itemKey: 'senthilKumar',   catKey: 'businessLeader',  initials: 'SK', accent: '#F4C764' },
  { id: 9,  itemKey: 'meenakshiDevi',  catKey: 'beneficiary',     initials: 'MD', accent: '#C9942A' },
  { id: 10, itemKey: 'thalapathi',     catKey: 'beneficiary',     initials: 'TH', accent: '#C9942A' }
];

// Configuration for Filter Tabs Categories Keys Mapping
const CATEGORY_TABS_KEYS = ['all', 'student', 'teacher', 'communityLeader', 'businessLeader', 'beneficiary'];

export default function Testimonials() {
  const { t } = useLanguage();
  const testimonialsCopy = t.testimonialRecords;

  const [activeCategory, setActiveCategory] = useState('all');
  const [activeIndex, setActiveIndex] = useState(0);
  const [animating, setAnimating] = useState(false);
  const timerRef = useRef(null);

  /* ── Dynamic Construction of Localized Testimonials ── */
  const localizedTestimonials = useMemo(() => {
    const itemsTranslations = testimonialsCopy?.items || {};
    const categoriesTranslations = testimonialsCopy?.categories || {};

    return TESTIMONIALS_STRUCTURAL_BLUEPRINT.map((blueprint) => {
      const copy = itemsTranslations[blueprint.itemKey] || {};
      return {
        id: blueprint.id,
        categoryKey: blueprint.catKey,
        category: categoriesTranslations[blueprint.catKey] || '',
        initials: blueprint.initials,
        accent: blueprint.accent,
        quote: copy.quote || '',
        name: copy.name || '',
        role: copy.role || ''
      };
    });
  }, [testimonialsCopy]);

  // Apply chosen category tab filtration layouts dynamically
  const filtered = useMemo(() => {
    if (activeCategory === 'all') return localizedTestimonials;
    return localizedTestimonials.filter(t => t.categoryKey === activeCategory);
  }, [activeCategory, localizedTestimonials]);

  const goTo = (index) => {
    if (animating) return;
    setAnimating(true);
    setTimeout(() => {
      setActiveIndex(index);
      setAnimating(false);
    }, 260);
  };

  const next = () => goTo((activeIndex + 1) % filtered.length);
  const prev = () => goTo((activeIndex - 1 + filtered.length) % filtered.length);

  // Reset indices whenever filter configurations change
  useEffect(() => {
    setActiveIndex(0);
  }, [activeCategory]);

  // Handle slide interval cycles automatically 
  useEffect(() => {
    clearInterval(timerRef.current);
    if (filtered.length <= 1) return;

    timerRef.current = setInterval(() => {
      setAnimating(true);
      setTimeout(() => {
        setActiveIndex(i => (i + 1) % filtered.length);
        setAnimating(false);
      }, 260);
    }, 5000);

    return () => clearInterval(timerRef.current);
  }, [activeIndex, filtered.length, activeCategory]);

  const current = filtered[activeIndex] || filtered[0] || {};

  return (
    <section className="testi-section" id="testimonials">
      <div className="testi-texture" aria-hidden="true" />

      {/* ── Header ── */}
      <div className="testi-header">
        <span className="testi-eyebrow">{testimonialsCopy?.eyebrow}</span>
        <h2 className="testi-title">{testimonialsCopy?.title}</h2>
        <div className="testi-rule" aria-hidden="true">
          <span /><em className="testi-gem">✦</em><span />
        </div>
      </div>

      {/* ── Category Tabs ── */}
      <div className="testi-tabs" role="tablist">
        {CATEGORY_TABS_KEYS.map(catKey => (
          <button
            key={catKey}
            role="tab"
            aria-selected={activeCategory === catKey}
            className={`testi-tab ${activeCategory === catKey ? 'testi-tab--active' : ''}`}
            onClick={() => setActiveCategory(catKey)}
          >
            {testimonialsCopy?.categories?.[catKey] || ''}
          </button>
        ))}
      </div>

      {/* ── Card Stage Carousel viewport ── */}
      <div className="testi-stage">
        <button className="testi-nav testi-nav--prev" onClick={prev} aria-label="Previous">&#8249;</button>

        <div className={`testi-card ${animating ? 'testi-card--out' : 'testi-card--in'}`}
             style={{ '--av-accent': current.accent || '#F4C764' }}>
          <span className="testi-bigquote" aria-hidden="true">&ldquo;</span>
          <blockquote className="testi-quote">{current.quote}</blockquote>
          <div className="testi-author">
            <div className="testi-avatar">{current.initials}</div>
            <div className="testi-author__info">
              <strong className="testi-author__name">{current.name}</strong>
              <span className="testi-author__role">{current.role}</span>
            </div>
            <span className="testi-badge">{current.category}</span>
          </div>
        </div>

        <button className="testi-nav testi-nav--next" onClick={next} aria-label="Next">&#8250;</button>
      </div>

      {/* ── Dots Nav controls ── */}
      <div className="testi-dots">
        {filtered.map((_, i) => (
          <button
            key={i}
            className={`testi-dot ${i === activeIndex ? 'testi-dot--active' : ''}`}
            onClick={() => goTo(i)}
            aria-label={`Go to slide ${i + 1}`}
          />
        ))}
      </div>

      <p className="testi-counter">{activeIndex + 1}<span> / {filtered.length}</span></p>
    </section>
  );
}