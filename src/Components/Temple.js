import React from 'react';
import '../Style/Temple.css';

// Import your temple images here
// import kasturiImg from '../assets/kasturi-ranganathar.png';
// import kamakshiImg from '../assets/kamakshiamman.png';
// import karuvalurImg from '../assets/karuvalur-mariamman.png';
// import kabaleeImg from '../assets/kabaleeswarar.png';

const temples = [
  {
    id: 1,
    name: 'Kasturi Ranganathar Temple',
    role: 'Rajagopuram Constructor',
    description:
      'Constructed the grand Rajagopuram (gateway tower) for the Erode Town Kasturi Ranganathar Temple and conducted the sacred Kumbhabhishekam consecration ceremony, an investment of ₹1,25,00,000.',
    // image: kasturiImg,
    imagePlaceholder: 'KR',
  },
  {
    id: 2,
    name: 'Arulmigu Kamakshiamman Temple',
    role: 'Renovator & Consecrator',
    description:
      'Completely renovated and consecrated the Arulmigu Kamakshiamman Temple in his native village of Kanakkampalayam in 2008, breathing new life into this cherished shrine.',
    // image: kamakshiImg,
    imagePlaceholder: 'KA',
  },
  {
    id: 3,
    name: 'Karuvalur Mariamman Temple',
    role: 'Renovator & Consecrator',
    description:
      'Restored and consecrated the Arulmigu Karuvalur Mariamman Temple in Kanakkampalayam, preserving centuries of devotion and cultural heritage for future generations.',
    // image: karuvalurImg,
    imagePlaceholder: 'KM',
  },
  {
    id: 4,
    name: 'Arudra Kabaleeswarar Temple',
    role: 'Sacred Renovator',
    description:
      'Carried out sacred renovation and consecration works for the Arudra Kabaleeswarar Temple, restoring its spiritual grandeur and upholding the region\'s sacred traditions.',
    // image: kabaleeImg,
    imagePlaceholder: 'AK',
  },
];

const trustActivities = [
  {
    icon: 'ॐ',
    title: 'K.K.B. Religious Trust',
    detail:
      'As Managing Trustee, organised a massive Mahabharatham discourse series delivered by renowned orators Suki Sivam and Nagai Mukundan — receiving overwhelming public response from the people of Erode.',
  },
  {
    icon: '🏛',
    title: 'C.K.K. Centenary Marriage Hall',
    detail:
      'Constructed the C.K.K. Centenary Memorial Marriage Hall in memory of his grandfather C.K. Kandasamy Mudaliar and dedicated it entirely to public use.',
  },
  {
    icon: '◎',
    title: 'Temple Donation Drive',
    detail:
      'Contributed ₹1,00,000 each for the renovation and spiritual works of Arulmigu Netrunathar Temple, Perunduraiyar Temple, Kavundapadi Siva Temple, and Bhavani Sri Sangameswarar Temple.',
  },
];

export default function Temple() {
  return (
    <section className="temple-section" id="temple">
      {/* ── Section Header ── */}
      <div className="temple-header">
        <span className="temple-eyebrow">Devotion &amp; Heritage</span>
        <h2 className="temple-title">Temple &amp; Heritage Preservation</h2>
        <p className="temple-subtitle">
          A lifelong commitment to preserving the sacred traditions and spiritual
          landmarks of Erode — rebuilding temples, consecrating shrines, and
          keeping devotion alive for generations to come.
        </p>
        <div className="temple-divider">
          <span />
          <span className="temple-divider-diamond" />
          <span />
        </div>
      </div>

      {/* ── Temple Cards Grid (checkerboard) ── */}
      <div className="temple-grid">
        {temples.map((temple, index) => {
          const isEven = index % 2 === 0;
          return (
            <div
              key={temple.id}
              className={`temple-card ${isEven ? 'card-even' : 'card-odd'}`}
            >
              {/* Image cell */}
              <div className="temple-card__image-cell">
                {temple.image ? (
                  <img
                    src={temple.image}
                    alt={temple.name}
                    className="temple-card__photo"
                  />
                ) : (
                  <div className="temple-card__photo-placeholder">
                    <span className="placeholder-initials">{temple.imagePlaceholder}</span>
                    <div className="placeholder-ornament" />
                  </div>
                )}
                <div className="temple-card__number">0{temple.id}</div>
              </div>

              {/* Info cell */}
              <div className="temple-card__info-cell">
                <div className="temple-card__tag">{temple.role}</div>
                <h3 className="temple-card__name">{temple.name}</h3>
                <p className="temple-card__desc">{temple.description}</p>
                <div className="temple-card__social">
                  <span className="social-icon">✦</span>
                  <span className="social-icon">✦</span>
                  <span className="social-icon">✦</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* ── Religious Trust Activities ── */}
      <div className="trust-container">
        <div className="trust-header">
          <span className="trust-eyebrow">Spiritual Legacy</span>
          <h3 className="trust-title">Religious Trust Activities</h3>
        </div>
        <div className="trust-cards">
          {trustActivities.map((item, i) => (
            <div className="trust-card" key={i}>
              <div className="trust-card__icon">{item.icon}</div>
              <div className="trust-card__body">
                <h4 className="trust-card__title">{item.title}</h4>
                <p className="trust-card__detail">{item.detail}</p>
              </div>
              <div className="trust-card__line" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}