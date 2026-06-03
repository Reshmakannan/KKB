import React, { useEffect, useRef, useState, useCallback } from 'react';
import '../Style/Earlylife.css';

// ── Import actual images here ─────────────────────────────────
// import educationImg  from '../assets/education.jpg';
// import businessImg   from '../assets/business.jpg';
// import socialImg     from '../assets/social.jpg';
// import charitableImg from '../assets/charitable.jpg';
// import politicalImg  from '../assets/political.jpg';

// ── Chapter Data ─────────────────────────────────────────────
const chapters = [
  {
    id: 1,
    num: 'I',
    year: 'Education',
    category: 'Educational Service',
    title: 'Patron of Education',
    tagline: 'Building Futures, Shaping Generations',
    body: 'Founder of Hindu Global CBSE School (est. 2022), he delivers international-standard education to Erode. As Joint Secretary of the Mudaliar Educational Trust, he oversees Erode Arts & Science College, Dr. RANM Arts & Science College, EIT Polytechnic, and Kamatchiamman ITI.',
    quote: 'A Saraswati in educational service — the pride of students, the guardian of knowledge.',
    traits: [
      'Founder — Hindu Global CBSE School, 2022',
      'Joint Secretary — Mudaliar Educational Trust',
      'Oversees 5 educational institutions',
      'Annual scholarships via C.K.K. Trust',
    ],
    image: null,
    expandTitle: 'A Lifetime Dedicated to Learning',
    expandContent: [
      'Under the Erode Hindu Kalvi Nilayam Trust, he holds responsibility for Erode Hindu Kalvi Nilayam MHSS, Hindu Global CBSE School, and Erode Hindu Nursery & Primary Schools across two locations.',
      'Through the C.K.K. Trust — founded in memory of his grandfather Mr. C.K. Kandasamy Mudaliar — he conducts annual literary festivals, debate forums (Pattimandram), and thought-sharing sessions, distributing scholarships to both male and female students each year.',
      'He presented cheques worth ₹55 Lakhs as gratuity to 51 retired teachers and staff of Erode Hindu Kalvi Nilayam MHSS — honouring a lifetime of service in education.',
    ],
  },
  {
    id: 2,
    num: 'II',
    year: 'Business',
    category: 'Business Achievement',
    title: 'The Entrepreneur\'s Entrepreneur',
    tagline: 'Creating Businesses, Not Just Businesses',
    body: 'EUMA — his landmark initiative at K.K.B & Co. — didn\'t just train workers, it transformed them into independent entrepreneurs. Today, 90% of textile workers in Erode Bazaar Street trace their roots to his enterprise. His B2C model redefined retail commerce in the region.',
    quote: 'Countless entrepreneurs were created. They didn\'t leave with skills alone — they left with futures.',
    traits: [
      '90% of Erode Bazaar textile workers — K.K.B alumni',
      'EUMA — skills to entrepreneurship pipeline',
      'B2C setup for retail business growth',
      'Pioneer of industrial incubation in Erode',
    ],
    image: null,
    expandTitle: 'From One Enterprise, Many Enterprises',
    expandContent: [
      'EUMA (under K.K.B & Co.) taught textile-related technical skills to workers — and then actively supported them in launching independent businesses, making the enterprise a true incubator of livelihoods.',
      'The B2C organisation was established specifically to encourage retail business, bridging the gap between producers and consumers and nurturing a culture of direct commerce in the region.',
      'His approach to business was always ecosystem-first: build one strong enterprise, and from it, grow a hundred more. This philosophy made him one of Erode\'s most impactful industrial leaders.',
    ],
  },
  {
    id: 3,
    num: 'III',
    year: 'Social Work',
    category: 'Social Service',
    title: 'Serving the Community',
    tagline: 'A Guardian to the Elderly, A Strength to the Needy',
    body: 'As Managing Trustee of Aru Seva Sangam, he provides free daily meals to patients and their attendants at Erode Government Hospital. He donated ₹6 Lakhs in equipment to Erode Aatma (Electric Crematorium) and serves as its Trustee — extending dignity even in life\'s final moments.',
    quote: 'A sweetheart to the youth, a guardian to the elderly — he serves where it matters most.',
    traits: null,
    image: null,
    expandTitle: 'Compassion in Action',
    expandContent: [
      'Aru Seva Sangam, under his leadership as Managing Trustee, has been consistently providing free lunches to patients undergoing treatment at the Erode Government Hospital, as well as to their family attendants — a quiet act of extraordinary compassion.',
      'His ₹6 Lakh contribution of equipment to Erode Aatma (Electric Crematorium), where he also serves as Trustee, ensures dignified last rites for families across the community regardless of means.',
      'These acts of service reflect a man who sees leadership not as authority, but as responsibility — choosing to show up where need is greatest and visibility is least.',
    ],
  },
  {
    id: 4,
    num: 'IV',
    year: 'Charitable',
    category: 'Charitable & Religious',
    title: 'Faith, Heritage & Community',
    tagline: 'Preserving Sacred Spaces, Building Common Ones',
    body: 'He constructed a Rajagopuram at Erode Kasthuri Ranganathar Temple — a ₹1.25 Crore act of devotion. He renovated Arudra Kapaleeswarar Temple, restored the Kamatchiamman Temple (2008) and Karuvulur Mariamman Temple (2025), and built the C.K.K. Centenary Memorial Marriage Hall for public use.',
    quote: 'Stone by stone, he built not just temples — but the spirit of a community.',
    traits: null,
    image: null,
    expandTitle: 'A Legacy Carved in Stone',
    expandContent: [
      'The Rajagopuram construction and Kumbhabhishekam at Erode Town Kasthuri Ranganathar Temple, valued at ₹1,25,00,000, stands as one of his most visible acts of devotion and community contribution.',
      'He performed renovation and Kumbhabhishekam ceremonies for Arudra Kapaleeswarar Temple, his native village Arulmigu Kamatchiamman Temple in Kanakkampalayam (2008), and Arulmigu Karuvulur Mariamman Temple (2025).',
      'Through the K.K.B Charitable Trust, he organised a landmark Mahabharatham lecture series delivered by Suki Sivam and Nagai Mukundan — drawing massive public response from across Erode. He also built the C.K.K. Centenary Memorial Marriage Hall for the benefit of the general public.',
    ],
  },
  {
    id: 5,
    num: 'V',
    year: 'Leadership',
    category: 'Political & Labor',
    title: 'Leadership Beyond Business',
    tagline: 'A Dynamic Man of Action',
    body: 'In the 2011 Tamil Nadu Legislative Assembly Election, he spearheaded the campaign for V.C. Chandrakumar — delivering a decisive victory. He has provided gratuity to employees of Erode Hindu Kalvi Nilayam, and stands as a steadfast ally of EVKS Elangovan and the communities he serves.',
    quote: 'If you are born, be born with qualities worthy of fame. — Thiruvalluvar',
    traits: null,
    image: null,
    expandTitle: 'The Complete Leader',
    expandContent: [
      'His 2011 election campaign work for Mr. V.C. Chandrakumar — resulting in a victorious MLA seat — demonstrated that his influence and organisational ability extended well beyond commerce into the political fabric of Tamil Nadu.',
      'His labour welfare commitment is equally significant: gratuity provided to the dedicated employees of Erode Hindu Kalvi Nilayam reflects a leader who never forgets the people who built what he leads.',
      '"A cultured individual who has performed noble duties across various fields — a dynamic man of action and a role model at a young age." His services span education, industry, society, faith, and governance — a complete leader in every sense.',
    ],
  },
];

function PlaceholderIcon() {
  return (
    <svg className="el-img-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
      <rect x="3" y="3" width="18" height="18" rx="2"/>
      <circle cx="8.5" cy="8.5" r="1.5"/>
      <polyline points="21 15 16 10 5 21"/>
    </svg>
  );
}

export default function EarlyLife() {
  const sectionRef   = useRef(null);
  const [current,    setCurrent]    = useState(0);
  const [headerVis,  setHeaderVis]  = useState(false);
  const [navVis,     setNavVis]     = useState(false);
  const [expanded,   setExpanded]   = useState(false);
  const [modalOpen,  setModalOpen]  = useState(false);

  const total = chapters.length;

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setHeaderVis(true);
          setTimeout(() => setNavVis(true), 400);
        }
      },
      { threshold: 0.1 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const goTo = useCallback((idx) => {
    const clamped = Math.max(0, Math.min(total - 1, idx));
    setCurrent(clamped);
    setExpanded(false);
  }, [total]);

  useEffect(() => {
    const onKey = (e) => {
      if (modalOpen) {
        if (e.key === 'Escape') setModalOpen(false);
        return;
      }
      if (e.key === 'ArrowRight') goTo(current + 1);
      if (e.key === 'ArrowLeft')  goTo(current - 1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [current, goTo, modalOpen]);

  const touchStartX = useRef(null);
  const onTouchStart = (e) => { touchStartX.current = e.touches[0].clientX; };
  const onTouchEnd   = (e) => {
    if (touchStartX.current === null) return;
    const diff = touchStartX.current - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 50) goTo(diff > 0 ? current + 1 : current - 1);
    touchStartX.current = null;
  };

  const progressWidth = `${((current + 1) / total) * 100}%`;
  const ch = chapters[current];

  return (
    <section className="el-section" id="early-life" ref={sectionRef}>

      {/* ── Decorative background elements ── */}
      <div className="el-bg-orb el-bg-orb--1" />
      <div className="el-bg-orb el-bg-orb--2" />
      <div className="el-bg-line" />

      {/* ── Header ── */}
      <header className={`el-header${headerVis ? ' visible' : ''}`}>
        <span className="el-eyebrow">A Life of Purpose & Service</span>
        <h2 className="el-title">Leadership &amp; <em>Legacy</em></h2>
        <p className="el-subtitle">Five pillars that define a life of impact</p>
      </header>

      {/* ── Slider ── */}
      <div
        className="el-slider-outer"
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
        role="region"
        aria-label="Early life chapters"
      >
        <div
          className="el-track"
          style={{ transform: `translateX(-${current * 100}%)` }}
        >
          {chapters.map((c, i) => (
            <div
              key={c.id}
              className={`el-slide${i === current ? ' active' : ''}`}
              aria-hidden={i !== current}
            >
              {/* ── Image Panel ── */}
              <div className="el-image-panel">
                {c.image ? (
                  <img src={c.image} alt={c.title} loading="lazy" />
                ) : (
                  <div className="el-img-placeholder">
                    <div className="el-img-placeholder-inner">
                      <PlaceholderIcon />
                      <p>Photo</p>
                    </div>
                  </div>
                )}
                <div className="el-image-overlay" />

                {/* Chapter num watermark */}
                <div className="el-img-badge">
                  <div className="el-img-badge-num">{c.num}</div>
                </div>

                {/* Year pill */}
                <div className="el-img-year">{c.year}</div>

                {/* Category label on image bottom */}
                <div className="el-img-cat">{c.category}</div>
              </div>

              {/* ── Text Panel ── */}
              <div className="el-text-panel" data-num={c.num}>
                {/* Decorative corner accent */}
                <div className="el-panel-corner" />

                <span className="el-chapter-label">{c.category}</span>
                <h3 className="el-slide-title">{c.title}</h3>
                <p className="el-slide-tagline">{c.tagline}</p>

                <div className="el-divider" />

                <p className="el-slide-body">{c.body}</p>

                {c.traits && (
                  <ul className="el-traits">
                    {c.traits.map((t, ti) => (
                      <li key={ti} className="el-trait">{t}</li>
                    ))}
                  </ul>
                )}

                <div className="el-quote">
                  <span className="el-quote-mark">"</span>
                  <p>{c.quote.replace(/^"|"$/g, '')}</p>
                </div>

                {/* View More */}
                <button
                  className="el-viewmore-btn"
                  onClick={() => setModalOpen(true)}
                  aria-label="View more details"
                >
                  <span>View More</span>
                  <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.8">
                    <path d="M4 10h12M10 4l6 6-6 6" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Progress bar */}
        <div className="el-progress">
          <div className="el-progress-fill" style={{ width: progressWidth }} />
        </div>
      </div>

      {/* ── Navigation ── */}
      <nav className={`el-nav${navVis ? ' visible' : ''}`} aria-label="Slide navigation">
        <button
          className="el-nav-btn"
          onClick={() => goTo(current - 1)}
          disabled={current === 0}
          aria-label="Previous chapter"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="15 18 9 12 15 6"/>
          </svg>
        </button>

        <div className="el-dots">
          {chapters.map((c, i) => (
            <button
              key={c.id}
              className={`el-dot-item${i === current ? ' active' : ''}`}
              onClick={() => goTo(i)}
              aria-label={`Go to ${c.title}`}
              aria-current={i === current ? 'true' : undefined}
            >
              <div className="el-dot" />
              <span className="el-dot-label">{c.num}</span>
            </button>
          ))}
        </div>

        <button
          className="el-nav-btn"
          onClick={() => goTo(current + 1)}
          disabled={current === total - 1}
          aria-label="Next chapter"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="9 18 15 12 9 6"/>
          </svg>
        </button>
      </nav>

      {/* ── Chapter counter ── */}
      <div className={`el-counter${navVis ? ' visible' : ''}`}>
        <span className="el-counter-current">{String(current + 1).padStart(2, '0')}</span>
        <span className="el-counter-sep">/</span>
        <span className="el-counter-total">{String(total).padStart(2, '0')}</span>
      </div>

      {/* ── View More Modal ── */}
      {modalOpen && (
        <div className="el-modal-backdrop" onClick={() => setModalOpen(false)}>
          <div className="el-modal" onClick={(e) => e.stopPropagation()} role="dialog" aria-modal="true">
            {/* Gold accent bar */}
            <div className="el-modal-accent" />

            <button className="el-modal-close" onClick={() => setModalOpen(false)} aria-label="Close">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
              </svg>
            </button>

            <span className="el-modal-cat">{ch.category}</span>
            <h3 className="el-modal-title">{ch.expandTitle}</h3>
            <div className="el-modal-divider" />

            <div className="el-modal-body">
              {ch.expandContent.map((para, i) => (
                <p key={i} className="el-modal-para">{para}</p>
              ))}
            </div>

            <div className="el-modal-footer">
              <button className="el-modal-nav" onClick={() => { goTo(current - 1); }} disabled={current === 0}>
                ← Previous
              </button>
              <span className="el-modal-indicator">{ch.year}</span>
              <button className="el-modal-nav" onClick={() => { goTo(current + 1); }} disabled={current === total - 1}>
                Next →
              </button>
            </div>
          </div>
        </div>
      )}

    </section>
  );
}