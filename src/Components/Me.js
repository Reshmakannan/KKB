import React, { useEffect, useRef, useState } from 'react';
import '../Style/Me.css';

const PILLARS = [
  {
    id: 'p1',
    num: '01',
    emoji: '🏅',
    heading: 'Quality First',
    tagline: 'Commitment to superior products and standards.',
    body: 'We adhere to stringent international quality benchmarks at every stage of production. Through rigorous testing, precision engineering, and continuous monitoring, we ensure every product meets the highest standards of reliability and performance.',
    heightClass: 'pillar-tall',   // outer-left — tallest
    delay: 0.05,
  },
  {
    id: 'p2',
    num: '02',
    emoji: '🏗️',
    heading: 'Modern Infrastructure',
    tagline: 'Advanced manufacturing facilities and machinery.',
    body: 'Our facilities are equipped with next-generation automation and cutting-edge industrial machinery. This robust technological backbone optimises production efficiency, minimises downtime, and scales operations seamlessly to meet global demands.',
    heightClass: 'pillar-mid',    // inner-left — shorter
    delay: 0.15,
  },
  {
    id: 'p3',
    num: '03',
    emoji: '👥',
    heading: 'Skilled Workforce',
    tagline: 'The people who drive production excellence.',
    body: 'Operational excellence is powered by our people. Our team of highly trained engineers, technicians, and specialists combine deep technical expertise with a culture of continuous improvement, ensuring precision in execution and safety in operations.',
    heightClass: 'pillar-mid',    // inner-right — shorter
    delay: 0.25,
  },
  {
    id: 'p4',
    num: '04',
    emoji: '🌱',
    heading: 'Sustainable Growth',
    tagline: 'Responsible and eco-conscious business practices.',
    body: 'We believe in manufacturing with a purpose. By integrating eco-friendly processes, optimising resource consumption, minimising waste, and utilising energy-efficient technologies, we drive industrial growth that respects and preserves the environment.',
    heightClass: 'pillar-tall',   // outer-right — tallest
    delay: 0.35,
  },
];

/* SVG icon paths per pillar */
const ICONS = {
  p1: (
  <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle
      cx="20"
      cy="20"
      r="14"
      stroke="currentColor"
      strokeWidth="1.8"
    />
    <path
      d="M13 20.5L18 25L27 15.5"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
),
  p2: (
    // building / factory
    <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="6" y="16" width="28" height="18" rx="1.5" stroke="currentColor" strokeWidth="1.8"/>
      <path d="M6 16 L14 10 L20 16 L26 10 L34 16" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round"/>
      <rect x="15" y="24" width="10" height="10" rx="1" stroke="currentColor" strokeWidth="1.6"/>
      <line x1="11" y1="20" x2="11" y2="26" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/>
      <line x1="29" y1="20" x2="29" y2="26" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/>
    </svg>
  ),
  p3: (
    // people group
    <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="20" cy="13" r="5" stroke="currentColor" strokeWidth="1.8"/>
      <path d="M10 34c0-5.5 4.5-10 10-10s10 4.5 10 10" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
      <circle cx="8" cy="16" r="3.5" stroke="currentColor" strokeWidth="1.6"/>
      <path d="M2 34c0-4 2.7-7.2 6-7.8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/>
      <circle cx="32" cy="16" r="3.5" stroke="currentColor" strokeWidth="1.6"/>
      <path d="M38 34c0-4-2.7-7.2-6-7.8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/>
    </svg>
  ),
  p4: (
  <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path
      d="M8 30H32"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
    />
    <path
      d="M10 26L17 20L22 24L30 14"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M25 14H30V19"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
  ),
};

export default function ManufacturingExcellence() {
  const sectionRef = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const io = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setVisible(true); io.disconnect(); } },
      { threshold: 0.12 }
    );
    if (sectionRef.current) io.observe(sectionRef.current);
    return () => io.disconnect();
  }, []);

  return (
    <section className="mfg-section" ref={sectionRef}>
      <div className="mfg-inner">

        {/* ── Header ── */}
        <header className={`mfg-header ${visible ? 'mfg-in' : ''}`}>
          <p className="mfg-eyebrow">Our Core Pillars</p>
          <h2 className="mfg-title">
            Manufacturing <em>Excellence</em>
          </h2>
          <p className="mfg-subtitle">
            Backed by state-of-the-art infrastructure and an unwavering commitment to quality,
            our production operations drive sustainable, high-precision industrial solutions.
          </p>
        </header>

        {/* ── Arc Stage ── */}
        <div className="mfg-stage">
          {/* The curved fan SVG backdrop */}
          <div className="mfg-arc-backdrop" aria-hidden="true">
            <svg viewBox="0 0 1100 320" preserveAspectRatio="xMidYMax meet" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <linearGradient id="arcGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="rgba(244,199,100,0.10)"/>
                  <stop offset="100%" stopColor="rgba(245,237,207,0.55)"/>
                </linearGradient>
              </defs>
              {/* Fan arc: bottom center, spreads upward */}
              <path
                d="M550,340 L50,60 Q180,-40 550,10 Q920,-40 1050,60 Z"
                fill="url(#arcGrad)"
                stroke="rgba(244,199,100,0.18)"
                strokeWidth="1"
              />
            </svg>
          </div>

          {/* Pillars row */}
          <div className="mfg-pillars">
            {PILLARS.map((p, i) => (
              <div
                key={p.id}
                className={`mfg-pillar ${p.heightClass} ${visible ? 'mfg-in' : ''}`}
                style={{ transitionDelay: `${p.delay + 0.2}s` }}
              >
                <div className="mfg-icon-wrap">
                  <div className="mfg-icon-circle">
                    <span className="mfg-icon-svg">{ICONS[p.id]}</span>
                  </div>
                  {/* Dashed orbit ring */}
                  <div className="mfg-icon-orbit" />
                </div>
                <div className="mfg-pillar-text">
                  <span className="mfg-pillar-num">{p.num}</span>
                  <h3 className="mfg-pillar-heading">{p.heading}</h3>
                  <p className="mfg-pillar-tagline">{p.tagline}</p>
                  <p className="mfg-pillar-body">{p.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ── Bottom Badges ── */}
        <div className={`mfg-badges ${visible ? 'mfg-in' : ''}`}>
          {['ISO Certified', 'Zero-Defect Policy', 'Green Manufacturing', 'Global Standards'].map(b => (
            <span key={b} className="mfg-badge">
              <span className="mfg-badge-dot" />
              {b}
            </span>
          ))}
        </div>

      </div>
    </section>
  );
}