import React, { useEffect, useRef } from 'react';
import '../Style/CulturalSection.css';

const pillars = [
  {
    id: 'literary',
    tag: 'Annual Initiative',
    icon: '📜',
    title: 'Literary Festivals',
    body: 'Every year, the C.K.K. Trust organises a grand literary festival — a celebration of the Tamil written word that discovers and honours emerging voices in literature.',
    points: [
      'Special prizes & cash incentives awarded to new writers',
      'Platform for debut authors to reach a wider audience',
      'Distinguished academicians and authors felicitated',
      'Promotes Tamil literary arts across all generations',
    ],
  },
  {
    id: 'scholarships',
    tag: 'Student Support',
    icon: '🎓',
    title: 'Scholarships & Incentives',
    body: 'Educational scholarships and incentives are distributed annually to deserving male and female students, ensuring talent is never constrained by circumstance.',
    points: [
      'Annual distribution to meritorious students',
      'Inclusive — both male and female recipients',
      'Linked to the literary festival for cultural engagement',
    ],
  },
  {
    id: 'debates',
    tag: 'Intellectual Discourse',
    icon: '🎙️',
    title: 'Debates & Forums',
    programs: [
      { icon: '💬', name: 'Patti Mandram',       desc: 'Annual competitive debate festivals' },
      { icon: '💡', name: 'Chinthandai Arangam', desc: 'Thought-provoking seminar forums' },
      { icon: '🎤', name: 'Scholar Lectures',    desc: 'Prominent academicians & speakers' },
    ],
  },
  {
    id: 'programs',
    tag: 'Heritage Preservation',
    icon: '🌺',
    title: 'Tamil Development Programs',
    body: 'Through structured annual programs, the C.K.K. Trust breathes life into Tamil culture — honouring its roots while inspiring the next generation to carry the torch forward.',
    points: [
      'Annual cultural programs preserving Tamil traditions',
      'Recognition of contributions to Tamil literature and arts',
      'Encouraging youth participation in cultural activities',
      'Bridging classical Tamil heritage with contemporary expression',
    ],
    badge: { value: '₹6,00,000', label: 'Spent Annually' },
  },
];

export default function CulturalSection() {
  const sectionRef = useRef(null);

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
          animateCount(el, 7, '₹', ' Lakhs', 1800);
          io.disconnect();
        }
      },
      { threshold: 0.6 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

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
    <section className="cs-section" id="cultural-tamil" ref={sectionRef}>

      {/* Background layers injected via CSS ::before / ::after */}

      <div className="cs-inner">

        {/* ── Section Header ── */}
        <div className="cs-header cs-animate" data-delay="1">
          <div className="cs-header-accent" aria-hidden="true">
            <span className="cs-dot" />
            <span className="cs-line" />
          </div>
          <div className="cs-header-text">
            <span className="cs-eyebrow">Legacy · Language · Literature</span>
            <h2 className="cs-title">
              Cultural &amp; <em>Tamil</em><br />Development
            </h2>
            <p className="cs-subtitle">
              Nurturing Tamil heritage, fostering literary talent, and uniting
              communities across continents through the C.K.K. Trust.
            </p>
          </div>
        </div>

        {/* ── CKK Trust Origin Banner ── */}
        <div className="cs-banner cs-animate" data-delay="2">
          <div className="cs-banner-body">
            <p className="cs-banner-tag">Established in honour of</p>
            <h3 className="cs-banner-title">C.K.K. Trust</h3>
            <p className="cs-banner-desc">
              Founded in memory of his grandfather,{' '}
              <strong>Mr. C.K. Kandasamy Mudaliar</strong>, the C.K.K. Trust
              stands as the cultural cornerstone of Mr. Arunkumar Balusamy's
              philanthropic vision — championing Tamil literature, education,
              and global community bonds year after year.
            </p>
          </div>
          <div className="cs-monogram" aria-hidden="true">CKK</div>
        </div>

        {/* ── Pillars Grid ── */}
        <div className="cs-grid">

          {pillars.map((p, i) => (
            <article
              key={p.id}
              className={`cs-card cs-card--${p.id} cs-animate`}
              data-delay={i + 2}
              onMouseMove={handleTilt}
              onMouseLeave={resetTilt}
            >
              <div className="cs-card-header">
                <div className="cs-card-icon">{p.icon}</div>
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
                      <span className="cs-chip-icon">{pg.icon}</span>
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
                <div className="cs-card-icon">🌍</div>
                <div>
                  <p className="cs-card-tag">Global Tamil Outreach</p>
                  <h3 className="cs-card-title">Canada Tamil Association Support</h3>
                </div>
              </div>
              <p className="cs-card-body">
                Demonstrating that Tamil pride knows no borders, Mr. Arunkumar Balusamy
                extended a significant contribution to the Tamil diaspora community in
                Canada — reinforcing cultural identity and unity among Tamils living abroad.
              </p>
              <ul className="cs-card-list">
                <li>Directly supported Tamil community activities in Canada</li>
                <li>Strengthened cultural ties between Tamil Nadu and the diaspora</li>
                <li>Promoted Tamil language and heritage on an international stage</li>
              </ul>
            </div>

            <div className="cs-canada-divider" aria-hidden="true" />

            <div className="cs-canada-stat">
              <span className="cs-count cs-canada-amount">₹7 Lakhs</span>
              <span className="cs-canada-label">
                Contributed to<br />Tamil Association of Canada
              </span>
            </div>
          </article>

        </div>{/* /.cs-grid */}

        {/* ── Ornament ── */}
        <div className="cs-ornament cs-animate" data-delay="2" aria-hidden="true">
          <span className="cs-orn-line" />
          <span className="cs-orn-symbol">✦ ✦ ✦</span>
          <span className="cs-orn-line" />
        </div>

        {/* ── Annual Spend Strip ── */}
        <div className="cs-strip cs-animate" data-delay="3">
          <div className="cs-strip-left">
            <span className="cs-strip-eyebrow">Annual Cultural Investment</span>
            <span className="cs-strip-heading">
              Total spent on Tamil cultural programs per year
            </span>
          </div>
          <div className="cs-strip-right">
            <span className="cs-strip-amount">₹6,00,000</span>
            <span className="cs-strip-unit">Per Year</span>
          </div>
        </div>

      </div>{/* /.cs-inner */}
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