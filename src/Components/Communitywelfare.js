import { useEffect, useRef, useState } from "react";
import "../Style/Communitywelfare.css";

/* ── Data ─────────────────────────────────────────────────── */
const pillars = [
  {
    id: "arul",
    index: "01",
    tag: "Daily Nourishment",
    title: "Arul Seva Sangam",
    headline: "A Meal, A Moment of Grace",
    body: "Illness strips away comfort. The Arul Seva Sangam, under the managing trusteeship of Arunkumar Balusamy, ensures that no patient undergoing treatment at Erode Government Hospital — nor the family members who wait beside them — ever faces hunger. Every single day, free midday meals are served with dignity and warmth.",
    stats: [
      { value: "Daily", label: "Free Meals Served" },
      { value: "100%", label: "Free of Charge" },
      { value: "∞", label: "Compassion Given" },
    ],
    accent: "#C9942A",
    glyph: "✦",
  },
  {
    id: "dialysis",
    index: "02",
    tag: "Life-Sustaining Care",
    title: "Dialysis Support",
    headline: "One Lakh Lives Touched",
    body: "Through the Olirum Erode Foundation — established with district administration approval — a dedicated dialysis unit operates within the Erode Government Hospital. Arunkumar Balusamy stands among the community leaders and executives who made this possible. The unit has crossed a historic milestone: 1,00,000 dialysis treatments completed, serving 1,503 patients who might otherwise have faced insurmountable costs.",
    stats: [
      { value: "1 Lakh", label: "Treatments Completed" },
      { value: "1,503", label: "Patients Served" },
      { value: "13 Yrs", label: "Of Continuous Service" },
    ],
    accent: "#6B0C0E",
    glyph: "❧",
  },
  {
    id: "aatma",
    index: "03",
    tag: "Final Dignity",
    title: "Erode Aatma",
    headline: "Dignity in Departure",
    body: "Even in life's most solemn passage, Arunkumar Balusamy ensured the community was served with honour. He donated equipment worth ₹6 Lakhs to the Erode Aatma electric crematorium and continues to serve as one of its active trustees — a quiet act of service that reflects his belief that dignity is a right, not a privilege, at every stage of life.",
    stats: [
      { value: "₹6 L", label: "Equipment Donated" },
      { value: "Active", label: "Trustee Role" },
      { value: "Community", label: "First Always" },
    ],
    accent: "#9A3A3C",
    glyph: "◈",
  },
];

/* ── Animated counter hook ─────────────────────────────────── */
/* ── Animated counter hook ─────────────────────────────────── */
function useCountUp(target, duration = 1200, start = false) {
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!start || isNaN(target)) return;
    let raf;
    const startTime = performance.now();
    const tick = (now) => {
      const p = Math.min((now - startTime) / duration, 1);
      setVal(Math.floor(p * target));
      if (p < 1) raf = requestAnimationFrame(tick);
      else setVal(target);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, duration, start]);
  return val;
}

/* ── Single Pillar Card ─────────────────────────────────────── */
function PillarCard({ pillar, index }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) setVisible(true);
      },
      { threshold: 0.18 }
    );

    if (ref.current) obs.observe(ref.current);

    return () => obs.disconnect();
  }, []);

  return (
    <article
      ref={ref}
      className={`cw-card ${visible ? "cw-card--visible" : ""}`}
      style={{
        "--accent": pillar.accent,
        "--delay": `${index * 0.15}s`,
      }}
    >
      <div className="cw-card-stripe">
        <span className="cw-card-index">{pillar.index}</span>
        <span className="cw-card-glyph">{pillar.glyph}</span>
      </div>

      <div className="cw-card-body">
        <span className="cw-card-tag">{pillar.tag}</span>

        <div className="cw-card-titles">
          <h3 className="cw-card-title">{pillar.title}</h3>
          <p className="cw-card-headline">{pillar.headline}</p>
        </div>

        <div className="cw-card-rule">
          <span className="cw-rule-dot" />
          <span className="cw-rule-line" />
          <span className="cw-rule-dot" />
        </div>

        <p className="cw-card-text">{pillar.body}</p>

        <div className="cw-stats">
          {pillar.stats.map((s) => (
            <div className="cw-stat" key={s.label}>
              <span className="cw-stat-value">{s.value}</span>
              <span className="cw-stat-label">{s.label}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="cw-card-glow" />

      <span className="cw-card-corner cw-card-corner--tl">✦</span>
      <span className="cw-card-corner cw-card-corner--br">✦</span>
    </article>
  );
}
/* ── Section ────────────────────────────────────────────────── */
export default function CommunityWelfare() {
  const sectionRef = useRef(null);
  const [secVisible, setSecVisible] = useState(false);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setSecVisible(true); },
      { threshold: 0.08 }
    );
    if (sectionRef.current) obs.observe(sectionRef.current);
    return () => obs.disconnect();
  }, []);

  return (
    <section
      className={`cw-section ${secVisible ? "cw-section--visible" : ""}`}
      ref={sectionRef}
    >
      {/* ── Background texture ── */}
      <div className="cw-bg-grid" />
      <span className="cw-bg-blob cw-bg-blob--1" />
      <span className="cw-bg-blob cw-bg-blob--2" />

      {/* ── Header ── */}
      <header className="cw-header">
        <div className="cw-header-line">
          <span className="cw-header-dash" />
          <span className="cw-eyebrow">His Service to Society</span>
          <span className="cw-header-dash" />
        </div>

        <h2 className="cw-title">
          <em>Community</em> Welfare
          <br />& Social Service
        </h2>

        <p className="cw-lead">
          Three pillars of selfless service — nourishing the sick, sustaining the
          vulnerable, and honouring the departed — form the heart of Arunkumar
          Balusamy's commitment to the people of Erode.
        </p>

        {/* Ornamental divider */}
        <div className="cw-ornament">
          <span className="cw-orn-line" />
          <span className="cw-orn-diamond">◆</span>
          <span className="cw-orn-sm">◆</span>
          <span className="cw-orn-diamond">◆</span>
          <span className="cw-orn-line" />
        </div>
      </header>

      {/* ── Cards ── */}
      <div className="cw-grid">
        {pillars.map((p, i) => (
          <PillarCard pillar={p} index={i} key={p.id} />
        ))}
      </div>

      {/* ── Closing quote ── */}
      <div className="cw-closing">
        <blockquote className="cw-closing-quote">
          "He who serves the suffering serves the divine."
          <cite>— Inspired by Thiruvalluvar</cite>
        </blockquote>
      </div>
    </section>
  );
}