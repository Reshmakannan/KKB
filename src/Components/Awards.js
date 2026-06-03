import React, { useRef, useState, useEffect } from 'react';
import '../Style/Awards.css';

// ── Import your award/recognition images here ─────────────────
import eduAward1Img    from '../Assets/Service1.jpg';
import eduAward2Img    from '../Assets/Service1.jpg';
import communityImg    from '../Assets/Service1.jpg';
import bizLeadImg      from '../Assets/Service1.jpg';
import pubRecogImg     from '../Assets/Service1.jpg';
import honoraryImg     from '../Assets/Service1.jpg';
import limcaImg        from '../Assets/Service1.jpg';
import asianImg        from '../Assets/Service1.jpg';
import tamilanImg      from '../Assets/Service1.jpg';
import bniBadgeImg     from '../Assets/Service1.jpg';
import dialysisImg     from '../Assets/Service1.jpg';
import templeImg       from '../Assets/Service1.jpg';
// ─────────────────────────────────────────────────────────────

const awards = [
  // ── Educational Awards ──────────────────────────────────────
  {
    id: 1,
    category: 'Educational Award',
    categoryIcon: '🎓',
    title: '₹23 Crore Fee Concession',
    subtitle: 'Erode Hindu Kalvi Nilayam',
    description:
      'Provided ₹23 crores in tuition fee concessions to students, ensuring quality education reaches every deserving child regardless of financial background.',
    year: '2008 – Present',
    image: eduAward1Img,
    accent: '#F4C764',
  },
  {
    id: 2,
    category: 'Educational Award',
    categoryIcon: '🎓',
    title: '₹3 Crore Teacher Gratuity',
    subtitle: 'Faculty Welfare Initiative',
    description:
      'Disbursed ₹3 crores as retirement gratuity and benefits to dedicated teachers, recognising lifelong contributions to education.',
    year: '2008 – Present',
    image: eduAward2Img,
    accent: '#C9942A',
  },

  // ── Community Service Awards ─────────────────────────────────
  {
    id: 3,
    category: 'Community Service',
    categoryIcon: '🤝',
    title: 'Arul Seva Sangam',
    subtitle: 'Managing Trustee',
    description:
      'Founded and leads a trust providing free daily midday meals to patients at the Erode Government Hospital and their attendants — a daily act of compassion.',
    year: '2010 – Present',
    image: communityImg,
    accent: '#8B1A1A',
  },
  {
    id: 4,
    category: 'Community Service',
    categoryIcon: '🤝',
    title: 'Dialysis Unit Felicitation',
    subtitle: 'Olirum Erode Foundation',
    description:
      'Honoured at the landmark celebration of 1 lakh dialysis treatments served to 1,503 patients at Erode Government Hospital\'s charity dialysis unit.',
    year: '2024',
    image: dialysisImg,
    accent: '#F4C764',
  },

  // ── Business Leadership Awards ───────────────────────────────
  {
    id: 5,
    category: 'Business Leadership',
    categoryIcon: '🏆',
    title: 'BNI Beacon Chapter Award',
    subtitle: 'Regional Organisational Award',
    description:
      'Led 85-member BNI Beacon Chapter to generate ₹120 crores in local business contributions. Received the prestigious BNI regional organisational award on July 25.',
    year: 'July 25',
    image: bizLeadImg,
    accent: '#C9942A',
  },
  {
    id: 6,
    category: 'Business Leadership',
    categoryIcon: '🏆',
    title: 'K.K. Balusamy & Co. Golden Jubilee',
    subtitle: '50 Years of Excellence',
    description:
      'Celebrated the Golden Jubilee of the family textile legacy — K.K. Balusamy & Co. — under his stewardship as Executive Director, honoured with a special souvenir release.',
    year: 'Golden Jubilee',
    image: bizLeadImg,
    accent: '#F4C764',
  },

  // ── World Records / Public Recognition ──────────────────────
  {
    id: 7,
    category: 'World Record',
    categoryIcon: '🌍',
    title: 'Limca Book of World Records',
    subtitle: '36 Record Categories — 2013',
    description:
      'Organised world-record competitions across 36 categories at Erode Hindu Kalvi Nilayam and Hindu International School, earning an entry in the Limca Book of World Records.',
    year: '2013',
    image: limcaImg,
    accent: '#8B1A1A',
  },
  {
    id: 8,
    category: 'World Record',
    categoryIcon: '🌍',
    title: 'Asian & Tamilan Book of Records',
    subtitle: 'Student Achievement Drive',
    description:
      'The same 2013 inter-school world-record drive also earned recognition in the Asian Book of World Records and the Tamilan Book of World Records.',
    year: '2013',
    image: asianImg,
    accent: '#C9942A',
  },

  // ── Honorary Felicitations ───────────────────────────────────
  {
    id: 9,
    category: 'Honorary Felicitation',
    categoryIcon: '✦',
    title: 'State Role-Model Citation',
    subtitle: 'Dialysis Centre — Government of Tamil Nadu',
    description:
      'The dialysis unit co-managed by him was publicly cited by Erode District Collector C. Kathiravan as "a role model for the entire state" of Tamil Nadu.',
    year: '2024',
    image: honoraryImg,
    accent: '#F4C764',
  },
  {
    id: 10,
    category: 'Honorary Felicitation',
    categoryIcon: '✦',
    title: 'Rajagopuram Consecration',
    subtitle: 'Kasturi Ranganathar Temple',
    description:
      'Constructed and consecrated the grand Rajagopuram of Erode Town Kasturi Ranganathar Temple at ₹1.25 crore — felicitated by religious and civic leaders of Erode.',
    year: '2008',
    image: templeImg,
    accent: '#8B1A1A',
  },
  {
    id: 11,
    category: 'Tamil Contribution',
    categoryIcon: '📖',
    title: 'Tamil Association of Canada Grant',
    subtitle: 'C.K.K. Trust — Global Outreach',
    description:
      'Contributed ₹7 lakhs to the Tamil Association of Canada through the C.K.K. Trust, extending Erode s cultural and linguistic heritage to the global diaspora.',
    year: '2022',
    image: tamilanImg,
    accent: '#C9942A',
  },
  {
    id: 12,
    category: 'Community Leadership',
    categoryIcon: '🌟',
    title: 'Cross-Party Political Eminence',
    subtitle: 'Sought by CM & Cabinet Ministers',
    description:
      'A testament to his community stature — former Chief Minister Edappadi K. Palaniswami and Minister K.A. Sengottaiyan personally sought his support, crossing party lines.',
    year: '2024–2026',
    image: pubRecogImg,
    accent: '#F4C764',
  },
];

// Duplicate for seamless infinite loop
const allAwards = [...awards, ...awards];

export default function Awards() {
  const trackRef = useRef(null);
  const [isPaused, setIsPaused] = useState(false);
  const [hoveredId, setHoveredId] = useState(null);

  // Pause animation on hover / touch
  const handleMouseEnter = (id) => {
    setIsPaused(true);
    setHoveredId(id);
  };
  const handleMouseLeave = () => {
    setIsPaused(false);
    setHoveredId(null);
  };
  const handleTouchStart = (id) => {
    setIsPaused(true);
    setHoveredId(id);
  };
  const handleTouchEnd = () => {
    setTimeout(() => {
      setIsPaused(false);
      setHoveredId(null);
    }, 1200);
  };

  return (
    <section className="awards-section" id="awards">
      {/* ── Background atmosphere ── */}
      <div className="awards-bg-glow awards-glow-left" />
      <div className="awards-bg-glow awards-glow-right" />

      {/* ── Header ── */}
      <div className="awards-header">
        <span className="awards-eyebrow">Honours &amp; Recognition</span>
        <h2 className="awards-title">Awards &amp; Recognition</h2>
        <p className="awards-subtitle">
          Decades of selfless service, visionary leadership, and cultural
          stewardship — acknowledged by institutions, governments, and
          communities across Tamil Nadu and beyond.
        </p>
        <div className="awards-ornament">
          <span className="orn-line" />
          <span className="orn-star">✦</span>
          <span className="orn-star dim">✦</span>
          <span className="orn-star">✦</span>
          <span className="orn-line" />
        </div>
      </div>

      {/* ── Slider ── */}
      <div className="awards-slider-viewport">
        {/* edge fades */}
        <div className="awards-fade awards-fade-left" />
        <div className="awards-fade awards-fade-right" />

        <div
          ref={trackRef}
          className={`awards-track ${isPaused ? 'awards-track--paused' : ''}`}
          aria-label="Awards carousel"
        >
          {allAwards.map((award, index) => (
            <article
              key={`${award.id}-${index}`}
              className={`award-card ${hoveredId === `${award.id}-${index}` ? 'award-card--active' : ''}`}
              style={{ '--accent': award.accent }}
              onMouseEnter={() => handleMouseEnter(`${award.id}-${index}`)}
              onMouseLeave={handleMouseLeave}
              onTouchStart={() => handleTouchStart(`${award.id}-${index}`)}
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
                  <div className="award-card__img-placeholder">
                    <span className="placeholder-icon">{award.categoryIcon}</span>
                    <div className="placeholder-grid" />
                  </div>
                )}
                {/* gradient overlay */}
                <div className="award-card__overlay" />
              </div>

              {/* ── Content layer ── */}
              <div className="award-card__content">
                <div className="award-card__top">
                  <span className="award-card__category">
                    <span className="award-card__category-icon">{award.categoryIcon}</span>
                    {award.category}
                  </span>
                  <span className="award-card__year">{award.year}</span>
                </div>

                <div className="award-card__bottom">
                  <div className="award-card__accent-bar" />
                  <h3 className="award-card__title">{award.title}</h3>
                  <p className="award-card__subtitle">{award.subtitle}</p>
                  <p className="award-card__desc">{award.description}</p>
                </div>
              </div>

              {/* corner ornament */}
              <div className="award-card__corner-ornament" />
            </article>
          ))}
        </div>
      </div>

      {/* ── Category legend ── */}
      <div className="awards-legend">
        {['Educational Award', 'Community Service', 'Business Leadership', 'World Record', 'Honorary Felicitation'].map((cat) => (
          <span key={cat} className="legend-pill">{cat}</span>
        ))}
      </div>
    </section>
  );
}