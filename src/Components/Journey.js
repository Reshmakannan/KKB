import React, { useState, useEffect, useRef } from 'react';
import '../Style/Journey.css';

// ── Image imports (place your 8 PNGs in src/assets/journey/)
import img1979 from '../Assets/arun-kumar.jpg';
import img1997 from '../Assets/arun-kumar.jpg';
import img1999 from '../Assets/arun-kumar.jpg';
import img2000 from '../Assets/arun-kumar.jpg';
import img2005 from '../Assets/arun-kumar.jpg';
import img2010 from '../Assets/arun-kumar.jpg';
import img2015 from '../Assets/arun-kumar.jpg';
import img2024 from '../Assets/arun-kumar.jpg';

const journeyData = [
  {
    year: 1979,
    title: 'Birth & Humble Beginnings',
    subtitle: 'Rooted in Vision & Values',
    description:
      'Born into a family steeped in textile tradition and community leadership, Arun Kumar Balusamy inherited discipline, integrity, and business ethics from his father — renowned entrepreneur K.K. Balusamy. Success was never handed; it was earned.',
    image: img1979,
  },
  {
    year: 1997,
    title: 'School — Erode Hindu Kalvi Nilayam',
    subtitle: 'Character Forged in Discipline',
    description:
      'His schooling years built a foundation of strong interpersonal skills, competitive spirit, and natural leadership. Focused, practical, and driven — these traits shaped the entrepreneur he was destined to become.',
    image: img1997,
  },
  {
    year: 1999,
    title: 'PSG College of Arts & Science',
    subtitle: 'Passion Beyond Academics',
    description:
      "Pursuing BBM/BBA at one of Tamil Nadu's premier institutions, he discovered a deep interest in fabrics, market operations, and business administration — combining academic rigour with real-world industry insight.",
    image: img1999,
  },
  {
    year: 2000,
    title: 'Label Assistant — K.K. Balusamy & Co.',
    subtitle: 'Ground Level to the Top',
    description:
      'He entered the family business not as an heir, but as a label assistant — mixing glue, handling labels, mastering operations. Through tireless dedication and continuous learning, he rose entirely on merit.',
    image: img2000,
  },
  {
    year: 2005,
    title: 'Rise as Visionary Leader',
    subtitle: '"Never Say No" Mindset',
    description:
      'Expanding the company into knitted garments, formal wear, dhotis, home textiles, and weaving units — he led product development, strategic planning, financial growth, and B2C evolution with courage and unconventional thinking.',
    image: img2005,
  },
  {
    year: 2010,
    title: 'Social Responsibility',
    subtitle: 'Empowering Communities',
    description:
      "Serving as Trustee of the Young Merchants Welfare Association and President of AIMPA's Youth Wing, he mentored thousands of workers into independent entrepreneurs and organized world-record youth forums.",
    image: img2010,
  },
  {
    year: 2015,
    title: 'Managing Director',
    subtitle: 'Leadership Through Action',
    description:
      'Today he serves as Managing Director, Trustee, Proprietor, Partner, and Joint Secretary — leading with courage and relentless execution. His journey from label assistant to MD remains a benchmark of meritocratic leadership.',
    image: img2015,
  },
  {
    year: 2024,
    title: 'Legacy & Continuing Vision',
    subtitle: 'Impact Beyond Business',
    description:
      'A devoted family man, avid reader, fitness enthusiast — Arun Kumar Balusamy stands as a symbol of entrepreneurial passion, visionary leadership, and lasting social commitment, inspiring the next generation of industrialists.',
    image: img2024,
  },
];

export default function Journey() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [animating, setAnimating] = useState(false);
  const [direction, setDirection] = useState('right');
  const [isVisible, setIsVisible] = useState(false);

  const contentRef = useRef(null);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(false);
          setTimeout(() => {
            setIsVisible(true);
          }, 50);
        } else {
          setIsVisible(false);
        }
      },
      { threshold: 0.25 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  const handleSelect = (idx) => {
    if (idx === activeIndex || animating) return;
    setDirection(idx > activeIndex ? 'right' : 'left');
    setAnimating(true);

    setTimeout(() => {
      setActiveIndex(idx);
      setAnimating(false);
    }, 380);
  };

  const handleNext = () => {
    if (activeIndex < journeyData.length - 1) {
      handleSelect(activeIndex + 1);
    }
  };

  const handleBack = () => {
    if (activeIndex > 0) {
      handleSelect(activeIndex - 1);
    }
  };

  const active = journeyData[activeIndex];

  return (
    <section
      ref={sectionRef}
      className={`journey-section ${isVisible ? 'animate' : ''}`}
      id="journey"
    >
      {/* Section Header */}
      <div className="journey-header">
        <span className="journey-eyebrow">Our Story</span>
        <h2 className="journey-title"> Journey</h2>
        <div className="journey-title-bar" />
      </div>

      {/* Timeline Rail */}
      <div className="timeline-wrapper">
        <div className="timeline-rail">
          {journeyData.map((item, idx) => (
            <button
              key={item.year}
              className={`timeline-node ${idx === activeIndex ? 'active' : ''} ${idx < activeIndex ? 'passed' : ''}`}
              onClick={() => handleSelect(idx)}
              aria-label={`Go to ${item.year}`}
            >
              <span className="node-star">
                {idx <= activeIndex ? '★' : '☆'}
              </span>
              <span className="node-year">{item.year}</span>
            </button>
          ))}

          {/* Progress line */}
          <div
            className="timeline-progress"
            style={{
              width: `${(activeIndex / (journeyData.length - 1)) * 100}%`,
            }}
          />
        </div>
      </div>

      {/* Year Badge + Back + Next */}
      <div className="journey-badge-row">
        <div className="journey-year-badge">
          {/* ── Back button (new) ── */}
          <button
            className="badge-back"
            onClick={handleBack}
            disabled={activeIndex === 0}
            aria-label="Previous year"
          >
            ‹
          </button>

          <span>{active.year}</span>

          {/* ── Next button (unchanged) ── */}
          <button
            className="badge-next"
            onClick={handleNext}
            disabled={activeIndex === journeyData.length - 1}
            aria-label="Next year"
          >
            ›
          </button>
        </div>
      </div>

      {/* Content Card */}
      <div className="journey-content-wrap">
        <div
          ref={contentRef}
          className={`journey-card ${
            animating ? `exit-${direction}` : 'enter'
          }`}
        >
          {/* Image block */}
          <div className="journey-image-block">
            <div className="journey-image-inner">
              <div className="image-year-overlay">{active.year}</div>

              {active.image ? (
                <img src={active.image} alt={active.title} />
              ) : (
                <div className="image-placeholder-icon">
                  <svg
                    viewBox="0 0 80 80"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <circle
                      cx="40"
                      cy="28"
                      r="14"
                      stroke="currentColor"
                      strokeWidth="2.5"
                    />
                    <path
                      d="M10 72c0-16.569 13.431-30 30-30s30 13.431 30 30"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                    />
                  </svg>
                </div>
              )}
            </div>

            <div className="image-caption">{active.subtitle}</div>
          </div>

          {/* Text */}
          <div className="journey-text-block">
            <h3 className="journey-card-title">{active.title}</h3>

            <div className="journey-card-divider" />

            <p className="journey-card-desc">{active.description}</p>

            {/* Pagination dots */}
            <div className="journey-dots">
              {journeyData.map((_, idx) => (
                <button
                  key={idx}
                  className={`dot ${idx === activeIndex ? 'active' : ''}`}
                  onClick={() => handleSelect(idx)}
                  aria-label={`Step ${idx + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}