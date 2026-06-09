import React, { useEffect, useRef, useMemo } from 'react';
import '../Style/CulturalSection.css';
import { useLanguage } from '../Context/Languagecontext';

// Core Structural Map Configurations (Isolating icons, IDs, layout structures from runtime copy)
const PILLARS_LAYOUT_STRUCTURE = [
  {
    id: 'literary',
    icon: '📜',
    hasPoints: true,
  },
  {
    id: 'scholarships',
    icon: '🎓',
    hasPoints: true,
  },
  {
    id: 'debates',
    icon: '🎙️',
    programsConfig: [
      { subId: 'patti', icon: '💬' },
      { subId: 'chinthandai', icon: '💡' },
      { subId: 'scholar', icon: '🎤' }
    ]
  },
  {
    id: 'programs',
    icon: '🌺',
    hasPoints: true,
    badgeValue: '₹6,00,000'
  },
];

export default function CulturalSection() {
  const sectionRef = useRef(null);
  const { t, lang } = useLanguage();
  const culturalData = t.culturalSection;

  /* ── Structural Assembly combining Translation Assets ── */
  const localizedPillars = useMemo(() => {
    const rawPillarsCopy = culturalData?.pillars || {};
    return PILLARS_LAYOUT_STRUCTURE.map((layout) => {
      const copy = rawPillarsCopy[layout.id] || {};
      
      let processedPrograms = null;
      if (layout.programsConfig) {
        const rawProgs = copy.programs || {};
        processedPrograms = layout.programsConfig.map(pConfig => ({
          icon: pConfig.icon,
          name: rawProgs[pConfig.subId]?.name || '',
          desc: rawProgs[pConfig.subId]?.desc || ''
        }));
      }

      return {
        id: layout.id,
        icon: layout.icon,
        tag: copy.tag || '',
        title: copy.title || '',
        body: copy.body || null,
        points: layout.hasPoints ? (copy.points || []) : null,
        programs: processedPrograms,
        badge: layout.badgeValue ? { value: layout.badgeValue, label: copy.badge?.label || '' } : null
      };
    });
  }, [culturalData]);

  /* ── Scroll-triggered entrance animations ── */
  useEffect(() => {
    const els = sectionRef.current?.querySelectorAll('.cs-animate') || [];
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('cs-visible');
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  /* ── Count-up for canada amount ── */
  useEffect(() => {
    const el = sectionRef.current?.querySelector('.cs-count');
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          animateCount(el, 7, '₹', ` ${lang === 'ta' ? 'இலட்சம்' : 'Lakhs'}`, 1800);
          io.disconnect();
        }
      },
      { threshold: 0.6 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [lang]);

  /* ── Parallax watermark ── */
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    let raf = false;
    const onScroll = () => {
      if (raf) return;
      raf = true;
      requestAnimationFrame(() => {
        const rect     = section.getBoundingClientRect();
        const progress = 1 - rect.bottom / (window.innerHeight + rect.height);
        section.style.setProperty('--par-y', `${(progress * 55).toFixed(1)}px`);
        raf = false;
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  /* ── 3-D card tilt ── */
  const handleTilt = (e) => {
    const card = e.currentTarget;
    const r    = card.getBoundingClientRect();
    const nx   = (e.clientX - r.left)  / r.width  - 0.5;
    const ny   = (e.clientY - r.top)   / r.height - 0.5;
    card.style.transform  = `translateY(-6px) perspective(900px) rotateX(${(-ny * 5).toFixed(2)}deg) rotateY(${(nx * 5).toFixed(2)}deg)`;
    card.style.transition = 'transform 0.08s linear';
  };
  
  const resetTilt = (e) => {
    e.currentTarget.style.transform  = '';
    e.currentTarget.style.transition = '';
  };

  return (
    <section className={`cs-section ${lang === 'ta' ? 'cs-section--tamil' : ''}`} id="cultural-tamil" ref={sectionRef}>
      <div className="cs-inner">

        {/* ── Section Header ── */}
        <div className="cs-header cs-animate" data-delay="1">
          <div className="cs-header-accent" aria-hidden="true">
            <span className="cs-dot" />
            <span className="cs-line" />
          </div>
          <div className="cs-header-text">
            <span className="cs-eyebrow">{culturalData?.eyebrow}</span>
            <h2 className="cs-title">
              {culturalData?.titleNormal1}<em>{culturalData?.titleEmphasis}</em><br />{culturalData?.titleNormal2}
            </h2>
            <p className="cs-subtitle">{culturalData?.subtitle}</p>
          </div>
        </div>

        {/* ── CKK Trust Origin Banner ── */}
        <div className="cs-banner cs-animate" data-delay="2">
          <div className="cs-banner-body">
            <p className="cs-banner-tag">{culturalData?.banner?.tag}</p>
            <h3 className="cs-banner-title">{culturalData?.banner?.title}</h3>
            <p className="cs-banner-desc">
              {culturalData?.banner?.descNormal1}
              <strong>{culturalData?.banner?.descBold}</strong>
              {culturalData?.banner?.descNormal2}
            </p>
          </div>
          <div className="cs-monogram" aria-hidden="true">CKK</div>
        </div>

        {/* ── Pillars Grid ── */}
        <div className="cs-grid">
          {localizedPillars.map((p, i) => (
            <article
              key={p.id}
              className={`cs-card cs-card--${p.id} cs-animate`}
              data-delay={i + 2}
              onMouseMove={handleTilt}
              onMouseLeave={resetTilt}
            >
              <div className="cs-card-header">
                <div className="cs-card-icon" aria-hidden="true">{p.icon}</div>
                <div>
                  <p className="cs-card-tag">{p.tag}</p>
                  <h3 className="cs-card-title">{p.title}</h3>
                </div>
              </div>

              {p.body && <p className="cs-card-body">{p.body}</p>}

              {p.points && (
                <ul className="cs-card-list">
                  {p.points.map((pt, j) => <li key={j}>{pt}</li>)}
                </ul>
              )}

              {p.programs && (
                <div className="cs-programs">
                  {p.programs.map((pg, j) => (
                    <div className="cs-chip" key={j}>
                      <span className="cs-chip-icon" aria-hidden="true">{pg.icon}</span>
                      <span className="cs-chip-name">{pg.name}</span>
                      <span className="cs-chip-desc">{pg.desc}</span>
                    </div>
                  ))}
                </div>
              )}

              {p.badge && (
                <div className="cs-badge">
                  <span className="cs-badge-value">{p.badge.value}</span>
                  <span className="cs-badge-label">{p.badge.label}</span>
                </div>
              )}
            </article>
          ))}

          {/* ── Canada Card (full-width special) ── */}
          <article
            className="cs-card cs-card--canada cs-animate"
            data-delay="6"
            onMouseMove={handleTilt}
            onMouseLeave={resetTilt}
          >
            <span className="cs-leaf" aria-hidden="true">🍁</span>

            <div className="cs-canada-main">
              <div className="cs-card-header">
                <div className="cs-card-icon" aria-hidden="true">🌍</div>
                <div>
                  <p className="cs-card-tag">{culturalData?.canadaCard?.tag}</p>
                  <h3 className="cs-card-title">{culturalData?.canadaCard?.title}</h3>
                </div>
              </div>
              <p className="cs-card-body">{culturalData?.canadaCard?.body}</p>
              <ul className="cs-card-list">
                {culturalData?.canadaCard?.points?.map((pt, j) => (
                  <li key={j}>{pt}</li>
                ))}
              </ul>
            </div>

            <div className="cs-canada-divider" aria-hidden="true" />

            <div className="cs-canada-stat">
              <span className="cs-count cs-canada-amount">₹7 {lang === 'ta' ? 'இலட்சம்' : 'Lakhs'}</span>
              <span className="cs-canada-label">
                {culturalData?.canadaCard?.label}
              </span>
            </div>
          </article>
        </div>

        {/* ── Ornament ── */}
        <div className="cs-ornament cs-animate" data-delay="2" aria-hidden="true">
          <span className="cs-orn-line" />
          <span className="cs-orn-symbol">✦ ✦ ✦</span>
          <span className="cs-orn-line" />
        </div>

        {/* ── Annual Spend Strip ── */}
        <div className="cs-strip cs-animate" data-delay="3">
          <div className="cs-strip-left">
            <span className="cs-strip-eyebrow">{culturalData?.strip?.eyebrow}</span>
            <span className="cs-strip-heading">{culturalData?.strip?.heading}</span>
          </div>
          <div className="cs-strip-right">
            <span className="cs-strip-amount">₹6,00,000</span>
            <span className="cs-strip-unit">{culturalData?.strip?.unit}</span>
          </div>
        </div>

      </div>
    </section>
  );
}

/* ── helper: count-up ── */
function animateCount(el, target, prefix, suffix, duration) {
  const ease = (t) => 1 - Math.pow(2, -10 * t);
  let start  = null;
  const tick = (ts) => {
    if (!start) start = ts;
    const p = Math.min((ts - start) / duration, 1);
    el.textContent = prefix + (ease(p) * target).toFixed(0) + suffix;
    if (p < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}