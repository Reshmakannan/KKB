import React, { useEffect, useRef, useState, useMemo } from 'react';
import '../Style/Stats.css';
import { useLanguage } from '../Context/Languagecontext';

const STATS_LAYOUT_BLUEPRINT = [
  { id: 1, keyId: 'educationalSupport', icon: '🎓' },
  { id: 2, keyId: 'teacherWelfare',       icon: '📚' },
  { id: 3, keyId: 'dialysisTreatments',  icon: '🏥' },
  { id: 4, keyId: 'businessReferrals',   icon: '🤝' },
  { id: 5, keyId: 'businessGenerated',   icon: '📈' },
  { id: 6, keyId: 'studentsImpacted',    icon: '✨' },
];

function useCountUp(target, duration = 1800, active = false) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!active) return;

    const numeric = parseFloat(target.replace(/[^0-9.]/g, ''));

    if (isNaN(numeric)) {
      setCount(target);
      return;
    }

    let start = 0;
    const step = numeric / (duration / 16);

    const timer = setInterval(() => {
      start += step;

      if (start >= numeric) {
        setCount(numeric);
        clearInterval(timer);
      } else {
        setCount(parseFloat(start.toFixed(1)));
      }
    }, 16);

    return () => clearInterval(timer);
  }, [active, target, duration]);

  return count;
}

function StatCard({ stat, index, active }) {
  const raw = stat.value.replace(/[^0-9.]/g, '');
  const prefix = stat.value.match(/^[^0-9]*/)?.[0] || '';
  const suffix = stat.value.match(/[^0-9.]+$/)?.[0] || '';

  const count = useCountUp(raw, 1600, active);

  const displayNum = raw
    ? `${prefix}${
        typeof count === 'number'
          ? Number.isInteger(parseFloat(raw))
            ? Math.round(count)
            : count
          : count
      }${suffix}`
    : stat.value;

  return (
    <div
      className="vimpact-card"
      style={{ '--delay': `${index * 0.11}s` }}
    >
      <div className="vimpact-shape">
        <div className="vimpact-shape__inner">
          <div className="vimpact-ring vimpact-ring--1" aria-hidden="true" />
          <div className="vimpact-ring vimpact-ring--2" aria-hidden="true" />

          <span className="vimpact-icon" aria-hidden="true">{stat.icon}</span>

          <div className="vimpact-value">
            {displayNum}
            {stat.unit && (
              <span className="vimpact-unit"> {stat.unit}</span>
            )}
          </div>

          <div className="vimpact-label">
            {stat.label.split('\n').map((line, i) => (
              <span key={i}>{line}</span>
            ))}
          </div>

          <p className="vimpact-sublabel">
            {stat.sublabel}
          </p>
        </div>

        <div className="vimpact-edge-accent" aria-hidden="true" />
      </div>
    </div>
  );
}

export default function Impact() {
  const sectionRef = useRef(null);
  const [active, setActive] = useState(false);
  const { t } = useLanguage();
  
  // Point to the renamed json namespace structure here
  const statsSectionCopy = t.statisticalRecords;

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setActive(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const localizedStats = useMemo(() => {
    const metricsTranslations = statsSectionCopy?.metrics || {};
    return STATS_LAYOUT_BLUEPRINT.map((structure) => {
      const copy = metricsTranslations[structure.keyId] || {};
      return {
        id: structure.id,
        icon: structure.icon,
        value: copy.value || '',
        unit: copy.unit || '',
        label: copy.label || '',
        sublabel: copy.sublabel || '',
      };
    });
  }, [statsSectionCopy]);

  return (
    <section
      className="vimpact-section"
      id="stats"
      ref={sectionRef}
    >
      <div className="vimpact-glow vimpact-glow--left" aria-hidden="true" />
      <div className="vimpact-glow vimpact-glow--right" aria-hidden="true" />

      <div className="vimpact-header">
        <span className="vimpact-eyebrow">
          {statsSectionCopy?.eyebrow}
        </span>

        <h2 className="vimpact-title">
          {statsSectionCopy?.title}
        </h2>

        <p className="vimpact-subtitle">
          {statsSectionCopy?.subtitle}
        </p>

        <div className="vimpact-rule" aria-hidden="true">
          <span />
          <span className="vimpact-rule__gem">✦</span>
          <span />
        </div>
      </div>

      <div
        className={`vimpact-row ${
          active ? 'vimpact-row--visible' : ''
        }`}
      >
        {localizedStats.map((stat, i) => (
          <StatCard
            key={stat.id}
            stat={stat}
            index={i}
            active={active}
          />
        ))}
      </div>
    </section>
  );
}