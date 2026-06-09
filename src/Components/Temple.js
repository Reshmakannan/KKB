import React, { useMemo } from 'react';
import '../Style/Temple.css';
import { useLanguage } from '../Context/Languagecontext';

// Import image assets
import kasturiImg from '../Assets/temple1.png';
import kamakshiImg from '../Assets/temple2.png';
import karuvalurImg from '../Assets/temple3.png';
import kabaleeImg from '../Assets/temple4.png';

// Structural Blueprint Config for Temples (Decoupled from localized texts)
const TEMPLES_LAYOUT_BLUEPRINT = [
  {
    keyId: 'kasturi',
    numericIndex: '01',
    image: kasturiImg,
    imagePlaceholder: 'KR',
  },
  {
    keyId: 'kamakshi',
    numericIndex: '02',
    image: kamakshiImg,
    imagePlaceholder: 'KA',
  },
  {
    keyId: 'karuvalur',
    numericIndex: '03',
    image: karuvalurImg,
    imagePlaceholder: 'KM',
  },
  {
    keyId: 'kabalee',
    numericIndex: '04',
    image: kabaleeImg,
    imagePlaceholder: 'AK',
  },
];

// Structural Blueprint Config for Trust Cards
const TRUST_LAYOUT_BLUEPRINT = [
  { keyId: 'kkbTrust', icon: 'ॐ' },
  { keyId: 'marriageHall', icon: '🏛' },
  { keyId: 'donationDrive', icon: '◎' },
];

export default function Temple() {
  const { t, lang } = useLanguage();
  const preservationCopy = t.templePreservation;

  /* ── Dynamic Construction of Localized Temples ── */
  const localizedTemples = useMemo(() => {
    const templeTranslations = preservationCopy?.temples || {};
    return TEMPLES_LAYOUT_BLUEPRINT.map((structure) => {
      const copy = templeTranslations[structure.keyId] || {};
      return {
        id: structure.numericIndex,
        image: structure.image,
        imagePlaceholder: structure.imagePlaceholder,
        name: copy.name || '',
        role: copy.role || '',
        description: copy.description || '',
      };
    });
  }, [preservationCopy]);

  /* ── Dynamic Construction of Localized Trust Activities ── */
  const localizedTrustActivities = useMemo(() => {
    const trustTranslations = preservationCopy?.trustActivities?.activities || {};
    return TRUST_LAYOUT_BLUEPRINT.map((structure) => {
      const copy = trustTranslations[structure.keyId] || {};
      return {
        icon: structure.icon,
        title: copy.title || '',
        detail: copy.detail || '',
      };
    });
  }, [preservationCopy]);

  return (
    <section className={`temple-section ${lang === 'ta' ? 'temple-section--tamil' : ''}`} id="temple">
      
      {/* ── Section Header ── */}
      <div className="temple-header">
        <span className="temple-eyebrow">{preservationCopy?.eyebrow}</span>
        <h2 className="temple-title">{preservationCopy?.title}</h2>
        <p className="temple-subtitle">{preservationCopy?.subtitle}</p>
        <div className="temple-divider" aria-hidden="true">
          <span />
          <span className="temple-divider-diamond" />
          <span />
        </div>
      </div>

      {/* ── Temple Cards Grid (checkerboard) ── */}
      <div className="temple-grid">
        {localizedTemples.map((temple, index) => {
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
                  <div className="temple-card__photo-placeholder" aria-hidden="true">
                    <span className="placeholder-initials">{temple.imagePlaceholder}</span>
                    <div className="placeholder-ornament" />
                  </div>
                )}
                <div className="temple-card__number">{temple.id}</div>
              </div>

              {/* Info cell */}
              <div className="temple-card__info-cell">
                <div className="temple-card__tag">{temple.role}</div>
                <h3 className="temple-card__name">{temple.name}</h3>
                <p className="temple-card__desc">{temple.description}</p>
                <div className="temple-card__social" aria-hidden="true">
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
          <span className="trust-eyebrow">{preservationCopy?.trustActivities?.eyebrow}</span>
          <h3 className="trust-title">{preservationCopy?.trustActivities?.title}</h3>
        </div>
        <div className="trust-cards">
          {localizedTrustActivities.map((item, i) => (
            <div className="trust-card" key={i}>
              <div className="trust-card__icon" aria-hidden="true">{item.icon}</div>
              <div className="trust-card__body">
                <h4 className="trust-card__title">{item.title}</h4>
                <p className="trust-card__detail">{item.detail}</p>
              </div>
              <div className="trust-card__line" aria-hidden="true" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}