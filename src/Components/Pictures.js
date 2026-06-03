import React, { useState, useRef } from "react";
import "../Style/Pictures.css";

/* ─── Tab Configuration ─────────────────────────────────── */
const TABS = [
  {
    id: "all",
    label: "All",
    title: "A Life of Purpose & Legacy",
    description:
      "A curated collection of moments that define a journey shaped by service, honour, culture, and community — each image a chapter in an extraordinary story.",
  },
  {
    id: "business",
    label: "Business",
    title: "Ventures & Visionary Leadership",
    description:
      "Milestones from boardrooms to groundbreakings — capturing the entrepreneurial spirit and strategic vision that built institutions and transformed industries.",
  },
  {
    id: "hkn",
    label: "Hindu Kalvi Nilayam",
    title: "Hindu Kalvi Nilayam",
    description:
      "Dedicated to the pursuit of knowledge rooted in tradition — moments from the classrooms, ceremonies, and cultural events that nurture young minds with values and wisdom.",
  },
  {
    id: "awards",
    label: "Awards & Recognition",
    title: "Honours Bestowed, Excellence Acknowledged",
    description:
      "A gallery of recognition from peers, institutions, and governments — celebrating achievements that have left an indelible mark on society and inspired generations.",
  },
  {
    id: "social",
    label: "Social & Community",
    title: "Social & Community Activities",
    description:
      "From rural outreach to urban initiatives — documenting the relentless commitment to uplift communities, champion causes, and stand beside those who need it most.",
  },
  {
    id: "personal",
    label: "Personal & Legacy",
    title: "Personal Moments & Enduring Legacy",
    description:
      "Intimate glimpses behind the public persona — family, reflection, celebration, and the quiet moments that shaped the character of a remarkable individual.",
  },
];

/* ─── Image Data ────────────────────────────────────────── */
const IMAGES = {
  all: [
    { id: 1,  src: require("../Assets/arun-kumar.jpg"),  alt: "Moment 1"  },
    { id: 2,  src: require("../Assets/arun-kumar1.jpg"), alt: "Moment 2"  },
    { id: 3,  src: require("../Assets/arun-kumar2.jpg"), alt: "Moment 3"  },
    { id: 4,  src: require("../Assets/arun-kumar2.jpg"), alt: "Moment 4"  },
    { id: 5,  src: require("../Assets/arun-kumar2.jpg"), alt: "Moment 5"  },
    { id: 6,  src: require("../Assets/arun-kumar2.jpg"), alt: "Moment 6"  },
    { id: 7,  src: require("../Assets/arun-kumar2.jpg"), alt: "Moment 7"  },
    { id: 8,  src: require("../Assets/arun-kumar2.jpg"), alt: "Moment 8"  },
    { id: 9,  src: require("../Assets/arun-kumar2.jpg"), alt: "Moment 9"  },
    { id: 10, src: require("../Assets/arun-kumar2.jpg"), alt: "Moment 10" },
    { id: 11, src: require("../Assets/arun-kumar2.jpg"), alt: "Moment 11" },
    { id: 12, src: require("../Assets/arun-kumar2.jpg"), alt: "Moment 12" },
    { id: 13, src: require("../Assets/arun-kumar2.jpg"), alt: "Moment 13" },
    { id: 14, src: require("../Assets/arun-kumar2.jpg"), alt: "Moment 14" },
    { id: 15, src: require("../Assets/arun-kumar2.jpg"), alt: "Moment 15" },
    { id: 16, src: require("../Assets/arun-kumar2.jpg"), alt: "Moment 16" },
    { id: 17, src: require("../Assets/arun-kumar2.jpg"), alt: "Moment 17" },
    { id: 18, src: require("../Assets/arun-kumar2.jpg"), alt: "Moment 18" },
  ],
  business: [
    { id: 1,  src: require("../Assets/arun-kumar.jpg"),  alt: "Business 1"  },
    { id: 2,  src: require("../Assets/arun-kumar1.jpg"), alt: "Business 2"  },
    { id: 3,  src: require("../Assets/arun-kumar2.jpg"), alt: "Business 3"  },
    { id: 4,  src: require("../Assets/arun-kumar2.jpg"), alt: "Business 4"  },
    { id: 5,  src: require("../Assets/arun-kumar2.jpg"), alt: "Business 5"  },
    { id: 6,  src: require("../Assets/arun-kumar2.jpg"), alt: "Business 6"  },
    { id: 7,  src: require("../Assets/arun-kumar2.jpg"), alt: "Business 7"  },
    { id: 8,  src: require("../Assets/arun-kumar2.jpg"), alt: "Business 8"  },
    { id: 9,  src: require("../Assets/arun-kumar2.jpg"), alt: "Business 9"  },
    { id: 10, src: require("../Assets/arun-kumar2.jpg"), alt: "Business 10" },
    { id: 11, src: require("../Assets/arun-kumar2.jpg"), alt: "Business 11" },
    { id: 12, src: require("../Assets/arun-kumar2.jpg"), alt: "Business 12" },
  ],
  hkn: [
    { id: 1,  src: require("../Assets/arun-kumar.jpg"),  alt: "HKN 1"  },
    { id: 2,  src: require("../Assets/arun-kumar1.jpg"), alt: "HKN 2"  },
    { id: 3,  src: require("../Assets/arun-kumar2.jpg"), alt: "HKN 3"  },
    { id: 4,  src: require("../Assets/arun-kumar2.jpg"), alt: "HKN 4"  },
    { id: 5,  src: require("../Assets/arun-kumar2.jpg"), alt: "HKN 5"  },
    { id: 6,  src: require("../Assets/arun-kumar2.jpg"), alt: "HKN 6"  },
    { id: 7,  src: require("../Assets/arun-kumar2.jpg"), alt: "HKN 7"  },
    { id: 8,  src: require("../Assets/arun-kumar2.jpg"), alt: "HKN 8"  },
    { id: 9,  src: require("../Assets/arun-kumar2.jpg"), alt: "HKN 9"  },
    { id: 10, src: require("../Assets/arun-kumar2.jpg"), alt: "HKN 10" },
    { id: 11, src: require("../Assets/arun-kumar2.jpg"), alt: "HKN 11" },
    { id: 12, src: require("../Assets/arun-kumar2.jpg"), alt: "HKN 12" },
  ],
  awards: [
    { id: 1,  src: require("../Assets/arun-kumar.jpg"),  alt: "Award 1"  },
    { id: 2,  src: require("../Assets/arun-kumar1.jpg"), alt: "Award 2"  },
    { id: 3,  src: require("../Assets/arun-kumar2.jpg"), alt: "Award 3"  },
    { id: 4,  src: require("../Assets/arun-kumar2.jpg"), alt: "Award 4"  },
    { id: 5,  src: require("../Assets/arun-kumar2.jpg"), alt: "Award 5"  },
    { id: 6,  src: require("../Assets/arun-kumar2.jpg"), alt: "Award 6"  },
    { id: 7,  src: require("../Assets/arun-kumar2.jpg"), alt: "Award 7"  },
    { id: 8,  src: require("../Assets/arun-kumar2.jpg"), alt: "Award 8"  },
    { id: 9,  src: require("../Assets/arun-kumar2.jpg"), alt: "Award 9"  },
    { id: 10, src: require("../Assets/arun-kumar2.jpg"), alt: "Award 10" },
    { id: 11, src: require("../Assets/arun-kumar2.jpg"), alt: "Award 11" },
    { id: 12, src: require("../Assets/arun-kumar2.jpg"), alt: "Award 12" },
  ],
  social: [
    { id: 1,  src: require("../Assets/arun-kumar.jpg"),  alt: "Social 1"  },
    { id: 2,  src: require("../Assets/arun-kumar1.jpg"), alt: "Social 2"  },
    { id: 3,  src: require("../Assets/arun-kumar2.jpg"), alt: "Social 3"  },
    { id: 4,  src: require("../Assets/arun-kumar2.jpg"), alt: "Social 4"  },
    { id: 5,  src: require("../Assets/arun-kumar2.jpg"), alt: "Social 5"  },
    { id: 6,  src: require("../Assets/arun-kumar2.jpg"), alt: "Social 6"  },
    { id: 7,  src: require("../Assets/arun-kumar2.jpg"), alt: "Social 7"  },
    { id: 8,  src: require("../Assets/arun-kumar2.jpg"), alt: "Social 8"  },
    { id: 9,  src: require("../Assets/arun-kumar2.jpg"), alt: "Social 9"  },
    { id: 10, src: require("../Assets/arun-kumar2.jpg"), alt: "Social 10" },
    { id: 11, src: require("../Assets/arun-kumar2.jpg"), alt: "Social 11" },
    { id: 12, src: require("../Assets/arun-kumar2.jpg"), alt: "Social 12" },
  ],
  personal: [
    { id: 1,  src: require("../Assets/arun-kumar.jpg"),  alt: "Personal 1"  },
    { id: 2,  src: require("../Assets/arun-kumar1.jpg"), alt: "Personal 2"  },
    { id: 3,  src: require("../Assets/arun-kumar2.jpg"), alt: "Personal 3"  },
    { id: 4,  src: require("../Assets/arun-kumar2.jpg"), alt: "Personal 4"  },
    { id: 5,  src: require("../Assets/arun-kumar2.jpg"), alt: "Personal 5"  },
    { id: 6,  src: require("../Assets/arun-kumar2.jpg"), alt: "Personal 6"  },
    { id: 7,  src: require("../Assets/arun-kumar2.jpg"), alt: "Personal 7"  },
    { id: 8,  src: require("../Assets/arun-kumar2.jpg"), alt: "Personal 8"  },
    { id: 9,  src: require("../Assets/arun-kumar2.jpg"), alt: "Personal 9"  },
    { id: 10, src: require("../Assets/arun-kumar2.jpg"), alt: "Personal 10" },
    { id: 11, src: require("../Assets/arun-kumar2.jpg"), alt: "Personal 11" },
    { id: 12, src: require("../Assets/arun-kumar2.jpg"), alt: "Personal 12" },
  ],
};

const CARDS_PER_PAGE = 6; // 2 rows × 3 cols

/* ─── Lightbox ───────────────────────────────────────────── */
function Lightbox({ images, index, onClose, onPrev, onNext }) {
  if (index === null) return null;
  return (
    <div className="picture-lightbox-overlay" onClick={onClose}>
      <button className="picture-lightbox-close" onClick={onClose} aria-label="Close">✕</button>
      <button
        className="picture-lightbox-arrow picture-lightbox-arrow--left"
        onClick={(e) => { e.stopPropagation(); onPrev(); }}
        aria-label="Previous"
      >‹</button>
      <div className="picture-lightbox-image-wrap" onClick={(e) => e.stopPropagation()}>
        <img src={images[index].src} alt={images[index].alt} className="picture-lightbox-img" />
        <p className="picture-lightbox-counter">{index + 1} / {images.length}</p>
      </div>
      <button
        className="picture-lightbox-arrow picture-lightbox-arrow--right"
        onClick={(e) => { e.stopPropagation(); onNext(); }}
        aria-label="Next"
      >›</button>
    </div>
  );
}

/* ─── Main Component ─────────────────────────────────────── */
export default function Pictures() {
  const [activeTab, setActiveTab]       = useState("all");
  const [page, setPage]                 = useState(0);
  const [animating, setAnimating]       = useState(false);
  const [slideDir, setSlideDir]         = useState("right"); // "right" | "left"
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const currentTab = TABS.find((t) => t.id === activeTab);
  const images     = IMAGES[activeTab] || [];
  const totalPages = Math.ceil(images.length / CARDS_PER_PAGE);
  const pageImages = images.slice(page * CARDS_PER_PAGE, (page + 1) * CARDS_PER_PAGE);

  /* ── tab switch ── */
  const handleTabChange = (id) => {
    if (id === activeTab) return;
    setAnimating(true);
    setTimeout(() => {
      setActiveTab(id);
      setPage(0);
      setAnimating(false);
    }, 280);
  };

  /* ── page navigation ── */
  const goPage = (dir) => {
    const next = page + dir;
    if (next < 0 || next >= totalPages) return;
    setSlideDir(dir > 0 ? "right" : "left");
    setAnimating(true);
    setTimeout(() => {
      setPage(next);
      setAnimating(false);
    }, 280);
  };

  /* ── lightbox ── */
  const openLightbox  = (localIdx) => setLightboxIndex(page * CARDS_PER_PAGE + localIdx);
  const closeLightbox = () => setLightboxIndex(null);
  const prevImage     = () => setLightboxIndex((i) => (i - 1 + images.length) % images.length);
  const nextImage     = () => setLightboxIndex((i) => (i + 1) % images.length);

  const gridClass = `picture-grid${animating ? ` picture-grid--exit-${slideDir}` : ""}`;

  return (
    <section className="picture-section">

      {/* ── Decorative top rule ── */}
      <div className="picture-rule" aria-hidden="true">
        <span className="picture-rule__line" />
        <span className="picture-rule__diamond">◆</span>
        <span className="picture-rule__line" />
      </div>

      {/* ── Header ── */}
      <div className={`picture-header${animating ? " picture-header--fade" : ""}`}>
        <p className="picture-eyebrow">Photo Gallery</p>
        <h2 className="picture-title">
  {currentTab.title.split(" ").map((word, index) => (
    <span key={index}>
      {word}&nbsp;
    </span>
  ))}
</h2>
      </div>

      {/* ── Tabs ── */}
      <div className="picture-tabs" role="tablist">
        {TABS.map((tab) => (
          <button
            key={tab.id}
            role="tab"
            aria-selected={activeTab === tab.id}
            className={`picture-tab${activeTab === tab.id ? " picture-tab--active" : ""}`}
            onClick={() => handleTabChange(tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* ── Grid + Side Arrows ── */}
      <div className="picture-stage">

        {/* Left arrow */}
        <button
          className={`picture-nav picture-nav--left${page === 0 ? " picture-nav--hidden" : ""}`}
          onClick={() => goPage(-1)}
          aria-label="Previous page"
        >‹</button>

        {/* 2×3 grid */}
        <div className={gridClass}>
          {pageImages.map((img, idx) => (
            <div
              key={img.id}
              className="picture-card"
              style={{ animationDelay: `${idx * 60}ms` }}
              onClick={() => openLightbox(idx)}
            >
              <div className="picture-card__inner">
                <img
                  src={img.src}
                  alt={img.alt}
                  className="picture-card__img"
                  loading="lazy"
                />
                <div className="picture-card__overlay" aria-hidden="true" />
              </div>
            </div>
          ))}
        </div>

        {/* Right arrow */}
        <button
          className={`picture-nav picture-nav--right${page >= totalPages - 1 ? " picture-nav--hidden" : ""}`}
          onClick={() => goPage(1)}
          aria-label="Next page"
        >›</button>

      </div>

      {/* ── Dot indicators ── */}
      <div className="picture-dots" aria-label="Page indicators">
        {Array.from({ length: totalPages }).map((_, i) => (
          <button
            key={i}
            className={`picture-dot${i === page ? " picture-dot--active" : ""}`}
            onClick={() => { setSlideDir(i > page ? "right" : "left"); setAnimating(true); setTimeout(() => { setPage(i); setAnimating(false); }, 280); }}
            aria-label={`Page ${i + 1}`}
          />
        ))}
      </div>

      {/* ── Description ── */}
      <div className={`picture-description${animating ? " picture-description--fade" : ""}`}>
        <div className="picture-description__inner">
          <span className="picture-description__ornament">✦</span>
          <p>{currentTab.description}</p>
          <span className="picture-description__ornament">✦</span>
        </div>
      </div>

      {/* ── Bottom rule ── */}
      <div className="picture-rule picture-rule--bottom" aria-hidden="true">
        <span className="picture-rule__line" />
        <span className="picture-rule__diamond">◆</span>
        <span className="picture-rule__line" />
      </div>

      {/* ── Lightbox ── */}
      <Lightbox
        images={images}
        index={lightboxIndex}
        onClose={closeLightbox}
        onPrev={prevImage}
        onNext={nextImage}
      />
    </section>
  );
}