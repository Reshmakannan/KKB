import React, { useState, useEffect, useRef, useCallback } from 'react';
import '../Style/Productindustries.css';

import img1 from '../Assets/lungi.png';
import img2 from '../Assets/weaving.png';
import img3 from '../Assets/fabric.webp';
import img4 from '../Assets/distribution.png';

const SLIDES = [
  {
    id: 's1',
    img: img1,
    heading: 'Traditional Lungi Products',
    headingAccent: 'Lungi',          // word to italicise in gold
    tagline: 'Preserving heritage through premium ethnic wear.',
    body: 'We specialize in the production of premium traditional lungis, combining authentic weaving patterns with exceptional comfort. Crafted from high-grade cotton and fine yarns, our collections honor time-tested cultural styles while ensuring the durability, breathability, and rich color fastness demanded by modern consumers.',
  },
  {
    id: 's2',
    img: img2,
    heading: 'Textile Manufacturing',
    headingAccent: 'Manufacturing',
    tagline: 'High-capacity production and yarn weaving.',
    body: 'Powered by an advanced fleet of high-speed looms and automated spinning machinery, our manufacturing division converts raw fibers into superior quality textiles. Our robust operational framework ensures consistent warp-and-weft uniformity, allowing us to fulfill large-scale industrial contract orders with absolute precision.',
  },
  {
    id: 's3',
    img: img3,
    heading: 'Fabric Processing',
    headingAccent: 'Processing',
    tagline: 'Advanced dyeing, finishing, and quality treatment.',
    body: 'Our state-of-the-art processing units handle bleaching, vibrant eco-friendly dyeing, and advanced fabric finishing. By utilising precise chemical conditioning and rigorous pre-shrinking treatments, we enhance fabric texture, soft hand-feel, and color retention to meet stringent textile standards.',
  },
  {
    id: 's4',
    img: img4,
    heading: 'Distribution & Market Reach',
    headingAccent: 'Market',
    tagline: 'Seamless supply chain and global logistics.',
    body: 'Backed by an agile distribution network, we seamlessly connect our manufacturing hubs to domestic wholesale hubs and international markets. Our optimised supply chain logistics ensure on-time delivery, robust inventory management, and reliable retail pipeline support across diverse geographies.',
  },
];

const AUTO_PLAY_MS = 6000;

/* ─── Highlight one word in the heading ─────────────────── */
function HeadingWithAccent({ text, accent }) {
  if (!accent || !text.includes(accent)) {
    return <>{text}</>;
  }
  const parts = text.split(accent);
  return (
    <>
      {parts[0]}
      <em>{accent}</em>
      {parts[1]}
    </>
  );
}

/* ─── Main component ────────────────────────────────────── */
export default function ProductsIndustries() {
  const [current, setCurrent] = useState(0);
  const [exitDir, setExitDir]   = useState(null); // 'left' | 'right'
  const [progress, setProgress] = useState(0);
  const intervalRef  = useRef(null);
  const progressRef  = useRef(null);
  const startTimeRef = useRef(null);
  const total = SLIDES.length;

  /* ── Progress bar tick ── */
  const startProgress = useCallback(() => {
    cancelAnimationFrame(progressRef.current);
    startTimeRef.current = performance.now();

    const tick = (now) => {
      const elapsed = now - startTimeRef.current;
      const pct = Math.min((elapsed / AUTO_PLAY_MS) * 100, 100);
      setProgress(pct);
      if (pct < 100) progressRef.current = requestAnimationFrame(tick);
    };
    progressRef.current = requestAnimationFrame(tick);
  }, []);

  /* ── Auto-play ── */
  const startAuto = useCallback(() => {
    clearInterval(intervalRef.current);
    intervalRef.current = setInterval(() => {
      goNext();
    }, AUTO_PLAY_MS);
    startProgress();
  }, []); // eslint-disable-line

  useEffect(() => {
    startAuto();
    return () => {
      clearInterval(intervalRef.current);
      cancelAnimationFrame(progressRef.current);
    };
  }, [startAuto]);

  const goTo = (idx, dir = 'left') => {
    setExitDir(dir);
    setTimeout(() => {
      setCurrent(idx);
      setExitDir(null);
    }, 50);
    clearInterval(intervalRef.current);
    cancelAnimationFrame(progressRef.current);
    setProgress(0);
    startAuto();
  };

  const goPrev = () => goTo((current - 1 + total) % total, 'right');
  const goNext = () => goTo((current + 1) % total, 'left');

  return (
    <section className="pi-section" aria-label="Products & Industries">

      {/* Fixed top header strip */}
      <div className="pi-header-strip">
        <p className="pi-title">Products &amp; Industries</p>
        <p className="pi-subtitle">
          From core heritage weaving to modern textile processing, we integrate traditional
          craftsmanship with high-capacity manufacturing to supply premium fabrics globally.
        </p>
      </div>

      {/* Slides */}
      <div className="pi-slides">
        {SLIDES.map((slide, i) => {
          let cls = 'pi-slide';
          if (i === current) cls += ' active';
          else if (exitDir === 'left'  && i === (current - 1 + total) % total) cls += ' exit-left';
          else if (exitDir === 'right' && i === (current + 1) % total)          cls += ' exit-right';

          return (
            <div key={slide.id} className={cls} aria-hidden={i !== current}>
              {/* BG image */}
              <img
                className="pi-bg"
                src={slide.img}
                alt={slide.heading}
                loading={i === 0 ? 'eager' : 'lazy'}
              />

              {/* Dark gradient overlay */}
              <div className="pi-overlay" />

              {/* Large slide number watermark */}
              <span className="pi-slide-num" aria-hidden="true">
                0{i + 1}
              </span>

              {/* Slide content */}
              <div className="pi-content">
                <p className="pi-section-label">Our Products</p>
                <span className="pi-emoji" aria-hidden="true">{slide.emoji}</span>
                <h2 className="pi-heading">
                  <HeadingWithAccent text={slide.heading} accent={slide.headingAccent} />
                </h2>
                <p className="pi-tagline">{slide.tagline}</p>
                <div className="pi-divider" />
                <p className="pi-body">{slide.body}</p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Dot indicators */}
      <div className="pi-dots" role="tablist" aria-label="Slide indicators">
        {SLIDES.map((_, i) => (
          <button
            key={i}
            className={`pi-dot ${i === current ? 'active' : ''}`}
            onClick={() => goTo(i, i > current ? 'left' : 'right')}
            role="tab"
            aria-selected={i === current}
            aria-label={`Go to slide ${i + 1}`}
          />
        ))}
      </div>

      {/* Slide counter */}
      <div className="pi-counter" aria-live="polite">
        <span>{String(current + 1).padStart(2, '0')}</span> / {String(total).padStart(2, '0')}
      </div>

      {/* Prev / Next */}
      <nav className="pi-nav" aria-label="Slide navigation">
        <button className="pi-btn" onClick={goPrev} aria-label="Previous slide">
          <svg viewBox="0 0 24 24"><polyline points="15 18 9 12 15 6" /></svg>
        </button>
        <button className="pi-btn" onClick={goNext} aria-label="Next slide">
          <svg viewBox="0 0 24 24"><polyline points="9 6 15 12 9 18" /></svg>
        </button>
      </nav>

      {/* Progress bar */}
      <div
        className="pi-progress"
        style={{ width: `${progress}%` }}
        role="progressbar"
        aria-valuenow={Math.round(progress)}
        aria-valuemin={0}
        aria-valuemax={100}
      />

    </section>
  );
}