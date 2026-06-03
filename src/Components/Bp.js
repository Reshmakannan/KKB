import React, { useEffect, useRef } from 'react';
import '../Style/Bp.css';

const businesses = [
  {
    id: 'kkb-garments',
    tag: 'Textile Heritage',
    name: 'KKB Garments',
    tagline: 'Weaving Legacy into Every Thread',
    description:
      'Born from decades of textile mastery, KKB Garments stands as a living testament to craftsmanship that refuses to compromise. Each piece carries the weight of heritage and the precision of modern manufacturing — trusted by markets across India for consistent quality and an unrelenting eye for detail.',
    points: [
      { label: 'Specialisation', value: 'Premium lungi manufacturing with heritage-grade craftsmanship' },
      { label: 'Market Presence', value: 'Deeply rooted across South Indian markets with loyal, long-standing clientele' },
      { label: 'Craftsmanship', value: 'Strict quality benchmarks that honour traditional textile artistry' },
    ],
    accent: 'var(--clr-crimson)',
    num: '01',
  },
  {
    id: 'arun-mills',
    tag: 'Manufacturing Force',
    name: 'Arun Mills',
    tagline: 'Powering Production at Scale',
    description:
      'Arun Mills represents the operational backbone of the KKB Group — a facility built for precision, speed, and scale. With robust infrastructure and a production philosophy anchored in efficiency, Arun Mills supplies the industry with raw capability that drives finished excellence.',
    points: [
      { label: 'Operations', value: 'High-capacity manufacturing with streamlined, modern production workflows' },
      { label: 'Capabilities', value: 'End-to-end textile production supporting multiple downstream businesses' },
      { label: 'Industry Role', value: 'A foundational contributor to the regional textile supply chain' },
    ],
    accent: 'var(--clr-gold)',
    num: '02',
  },
  {
    id: 'kkb-group',
    tag: 'Group Ventures',
    name: 'KKB Group Associations',
    tagline: 'Vision That Extends Beyond Boundaries',
    description:
      'Arun Kumars influence reaches far beyond a single enterprise. As a trusted leader and strategic advisor across multiple ventures, he shapes business outcomes through wisdom, foresight, and an instinct for opportunity — nurturing a group ecosystem that grows together, guided by shared values.',
    points: [
      { label: 'Ventures', value: 'Diverse portfolio of businesses anchored in textiles, trade, and industry' },
      { label: 'Leadership', value: 'Active advisory and directorial roles across the group s affiliated entities' },
      { label: 'Strategy', value: 'Long-horizon planning and mentorship that drives sustainable group growth' },
    ],
    accent: 'var(--clr-crimson-deep)',
    num: '03',
  },
];

const BPortfolio = () => {
  const cardsRef = useRef([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('bp-card--visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );

    cardsRef.current.forEach((el) => el && observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section className="bp-section">
      {/* subtle decorative line */}
      <div className="bp-deco-line" aria-hidden="true" />

      <div className="bp-inner">
        <div className="bp-header">
          <p className="bp-eyebrow">Enterprises &amp; Ventures</p>
          <h2 className="bp-heading">Business Portfolio</h2>
          <p className="bp-subhead">
            A curated look at the businesses Arun Kumar Balusamy leads, builds, and inspires — each a chapter in a larger story of industry and impact.
          </p>
        </div>

        <div className="bp-grid">
          {businesses.map((biz, i) => (
            <article
              key={biz.id}
              className="bp-card"
              ref={(el) => (cardsRef.current[i] = el)}
              style={{ '--bp-accent': biz.accent, '--bp-delay': `${i * 0.12}s` }}
            >
              <div className="bp-card-top">
                <span className="bp-num">{biz.num}</span>
                <span className="bp-tag">{biz.tag}</span>
              </div>

              <div className="bp-card-body">
                <h3 className="bp-name">{biz.name}</h3>
                <p className="bp-tagline">{biz.tagline}</p>
                <p className="bp-desc">{biz.description}</p>
              </div>

              <ul className="bp-points">
                {biz.points.map((pt) => (
                  <li key={pt.label} className="bp-point">
                    <span className="bp-point-label">{pt.label}</span>
                    <span className="bp-point-value">{pt.value}</span>
                  </li>
                ))}
              </ul>

              <div className="bp-card-bar" aria-hidden="true" />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BPortfolio;