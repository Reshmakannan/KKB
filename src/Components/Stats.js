import React, { useEffect, useRef, useState } from 'react';
import '../Style/Stats.css';

const stats = [
  {
    id: 1,
    value: '₹23',
    unit: 'Cr',
    label: 'Educational\nSupport',
    sublabel: 'Fee concessions to students',
    icon: '🎓',
  },
  {
    id: 2,
    value: '₹3',
    unit: 'Cr',
    label: 'Teacher\nWelfare',
    sublabel: 'Retirement gratuity disbursed',
    icon: '📚',
  },
  {
    id: 3,
    value: '1L+',
    unit: '',
    label: 'Dialysis\nTreatments',
    sublabel: 'Lives supported at Govt Hospital',
    icon: '🏥',
  },
  {
    id: 4,
    value: '2000+',
    unit: '',
    label: 'Business\nReferrals',
    sublabel: 'Given through BNI Beacon Chapter',
    icon: '🤝',
  },
  {
    id: 5,
    value: '₹120',
    unit: 'Cr',
    label: 'Business\nGenerated',
    sublabel: 'Local trade via BNI network',
    icon: '📈',
  },
  {
    id: 6,
    value: '10K+',
    unit: '',
    label: 'Students\nImpacted',
    sublabel: 'Across institutions & scholarships',
    icon: '✨',
  },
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
      className="impactstats-card"
      style={{ '--delay': `${index * 0.11}s` }}
    >
      <div className="impactstats-shape">
        <div className="impactstats-shape__inner">
          <div className="impactstats-ring impactstats-ring--1" />
          <div className="impactstats-ring impactstats-ring--2" />

          <span className="impactstats-icon">{stat.icon}</span>

          <div className="impactstats-value">
            {displayNum}
            {stat.unit && (
              <span className="impactstats-unit">{stat.unit}</span>
            )}
          </div>

          <div className="impactstats-label">
            {stat.label.split('\n').map((line, i) => (
              <span key={i}>{line}</span>
            ))}
          </div>

          <p className="impactstats-sublabel">
            {stat.sublabel}
          </p>
        </div>

        <div className="impactstats-edge-accent" />
      </div>
    </div>
  );
}

export default function Impact() {
  const sectionRef = useRef(null);
  const [active, setActive] = useState(false);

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

  return (
    <section
      className="impactstats-section"
      id="stats"
      ref={sectionRef}
    >
      <div className="impactstats-glow impactstats-glow--left" />
      <div className="impactstats-glow impactstats-glow--right" />

      <div className="impactstats-header">
        <span className="impactstats-eyebrow">
          By The Numbers
        </span>

        <h2 className="impactstats-title">
          Impact in Numbers
        </h2>

        <p className="impactstats-subtitle">
          A legacy measured not in words, but in lives changed,
          institutions strengthened, and communities uplifted —
          across every field of service.
        </p>

        <div className="impactstats-rule">
          <span />
          <span className="impactstats-rule__gem">✦</span>
          <span />
        </div>
      </div>

      <div
        className={`impactstats-row ${
          active ? 'impactstats-row--visible' : ''
        }`}
      >
        {stats.map((stat, i) => (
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