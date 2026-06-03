import { useState, useEffect, useRef } from "react";
import "../Style/Book.css";
import page1Img from "../Assets/Service1.jpg";
import page2Img from "../Assets/Service2.jpg";
import page3Img from "../Assets/Service3.jpg";
import page4Img from "../Assets/Service4.jpg";

/* ── Page data ─────────────────────────────────────────────── */
const pages = [
  {
    id: 1,
    chapter: "Chapter I",
    leftTitle: "Hindu Kalvi Nilayam",
    leftSubtitle: "Roots of a Legacy",
    leftImage: page1Img,
    leftQuote:
      "Education is not the filling of a pail, but the lighting of a fire.",
    leftAuthor: "— W.B. Yeats",
    leftBody:
      "Founded with an unwavering belief that education transforms lives, the Erode Hindu Kalvi Nilayam Trust stands as one of Tamil Nadu's most distinguished educational institutions. Under the visionary leadership of the Balusamy family, the trust has grown from a single school into a constellation of institutions serving thousands.",
    rightTitle: "Schools Under the Trust",
    rightItems: [
      {
        icon: "🏫",
        name: "Hindu Kalvi Nilayam Matric Hr. Sec. School",
        detail: "Mamaranthupalayam, Erode – 04 · Flagship institution",
      },
      {
        icon: "🌐",
        name: "Hindu Global CBSE School",
        detail: "Founded 2022 · International-standard CBSE curriculum",
      },
      {
        icon: "🌱",
        name: "Nursery & Primary School",
        detail: "Idaiyankattu Valasu, Erode",
      },
      {
        icon: "🌱",
        name: "Nursery & Primary School",
        detail: "Surampatti – 2, Erode",
      },
      {
        icon: "🌱",
        name: "Nursery & Primary School",
        detail: "Periyar Nagar, Erode",
      },
    ],
  },
  {
    id: 2,
    chapter: "Chapter II",
    leftTitle: "Higher Education",
    leftSubtitle: "Mudaliar Educational Trust",
    leftImage: page2Img,
    leftQuote:
      "The direction in which education starts a man will determine his future.",
    leftAuthor: "— Plato",
    leftBody:
      "As Joint Secretary of the Mudaliar Educational Trust, Arunkumar Balusamy oversees a network of colleges and polytechnics that have shaped the careers of thousands of students across the region. The trust's institutions are beacons of academic excellence and professional training.",
    rightTitle: "Colleges & Institutions",
    rightItems: [
      {
        icon: "🎓",
        name: "Erode Arts & Science College",
        detail: "Rangampalayam, Erode – Government Aided Institution",
      },
      {
        icon: "🎓",
        name: "Dr. RANM Arts & Science College",
        detail: "Rangampalayam, Erode – 09",
      },
      {
        icon: "⚙️",
        name: "EIT Polytechnic College",
        detail: "Kavundapadi – Technical & Engineering streams",
      },
      {
        icon: "🔧",
        name: "Kamakshiamman ITI",
        detail: "Kavundapadi – Industrial Training Institute",
      },
    ],
  },
  {
    id: 3,
    chapter: "Chapter III",
    leftTitle: "Impact in Numbers",
    leftSubtitle: "A Lifetime of Giving",
    leftImage: page3Img,
    leftQuote:
      "The best investment you can make is in the education of another.",
    leftAuthor: "— Warren Buffett (adapted)",
    leftBody:
      "Beyond building institutions, Arunkumar Balusamy's greatest legacy lies in the lives transformed through direct financial support. His philanthropic interventions have broken barriers of poverty, ensured dignity in retirement, and opened doors for the most vulnerable students.",
    rightTitle: "Financial Impact",
    rightItems: [
      {
        icon: "💰",
        name: "₹23 Crores in Fee Concessions",
        detail:
          "Tuition fee waivers granted to students of Hindu Kalvi Nilayam Matric School",
      },
      {
        icon: "🏅",
        name: "₹3 Crores in Retirement Benefits",
        detail:
          "Gratuity and retirement benefits disbursed to dedicated teachers",
      },
      {
        icon: "🤝",
        name: "Full Fee Waivers for Orphans",
        detail:
          "Complete fee concessions for children who have lost both parents",
      },
      {
        icon: "📚",
        name: "C.K.K. Trust Scholarships",
        detail:
          "Annual scholarships and ₹6 Lakhs spent on literary & academic events",
      },
    ],
  },
  {
    id: 4,
    chapter: "Chapter IV",
    leftTitle: "Educational Vision",
    leftSubtitle: "Building Tomorrow's Leaders",
    leftImage: page4Img,
    leftQuote:
      "Educate a woman, you educate a generation; educate a man, you build a nation.",
    leftAuthor: "— Tamil Proverb (adapted)",
    leftBody:
      "Arunkumar Balusamy's educational philosophy transcends mere academics. Through the Alumni Association, he reconnects former students to build lifelong networks. Through world-record competitions in 36 categories at his schools, he instilled confidence and the spirit of excellence in young minds — entries in the Limca, Asian, and Tamilan Books of World Records stand as testament.",
    rightTitle: "Notable Milestones",
    rightItems: [
      {
        icon: "🏆",
        name: "World Records (2013)",
        detail:
          "36 categories · Limca, Asian & Tamilan Books of World Records",
      },
      {
        icon: "🎓",
        name: "Hindu Global CBSE School",
        detail: "Established 2022 — delivering international-standard education",
      },
      {
        icon: "🤝",
        name: "Alumni Association",
        detail: "Reconnecting graduates, fostering lifelong community bonds",
      },
      {
        icon: "✍️",
        name: "C.K.K. Literary Festival",
        detail: "Annual awards for new writers, debates, and academic lectures",
      },
      {
        icon: "🌍",
        name: "Global Tamil Contribution",
        detail: "₹7 Lakhs donated to Tamil Association of Canada",
      },
    ],
  },
];

/* ── Main Component ──────────────────────────────────────────── */
export default function EducationalLegacy() {
  const [currentPage, setCurrentPage] = useState(0);
  const [turning, setTurning] = useState(false);
  const [direction, setDirection] = useState("next");
  const [imgLoaded, setImgLoaded] = useState(false);
  const [visible, setVisible] = useState(false);
  const sectionRef = useRef(null);
  const bookRef = useRef(null);

  /* Intersection observer for section entrance */
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.12 }
    );
    if (sectionRef.current) obs.observe(sectionRef.current);
    return () => obs.disconnect();
  }, []);

  /* Reset image loaded state on page change so fade-in re-triggers */
  useEffect(() => { setImgLoaded(false); }, [currentPage]);

  const changePage = (dir) => {
    if (turning) return;
    const next = dir === "next" ? currentPage + 1 : currentPage - 1;
    if (next < 0 || next >= pages.length) return;
    setDirection(dir);
    setTurning(true);
    setTimeout(() => {
      setCurrentPage(next);
      setTurning(false);
    }, 540);
  };

  const jumpToPage = (i) => {
    if (i === currentPage || turning) return;
    setDirection(i > currentPage ? "next" : "prev");
    setTurning(true);
    setTimeout(() => { setCurrentPage(i); setTurning(false); }, 540);
  };

  const page = pages[currentPage];

  return (
    <section
      className={`edu-section ${visible ? "edu-visible" : ""}`}
      ref={sectionRef}
    >
      {/* Ambient blobs */}
      <span className="edu-blob edu-blob--1" />
      <span className="edu-blob edu-blob--2" />

      {/* ── Header ── */}
      <div className="edu-header">
        <p className="edu-eyebrow">His Greatest Contribution</p>
        <div className="edu-divider">
          <span className="edu-divider-line" />
          <span className="edu-divider-gem">◆</span>
          <span className="edu-divider-line" />
        </div>
        <h2 className="edu-title">
          Educational <em>Legacy</em>
        </h2>
        <p className="edu-subtitle">
          Decades of unwavering commitment to transforming lives through knowledge
        </p>
      </div>

      {/* ── Book ── */}
      <div
        className={`edu-book ${turning ? `edu-book--turning-${direction}` : ""}`}
        ref={bookRef}
      >
        {/* Book Spine */}
        <div className="edu-book-spine">
          <span className="spine-text">Hindu Kalvi Nilayam</span>
        </div>

        {/* ── Left Page ── */}
        <div className="edu-page edu-page--left">
          <div className="edu-page-inner">
            <span className="page-chapter">{page.chapter}</span>
            <h3 className="page-title-left">{page.leftTitle}</h3>
            <div className="page-divider-thin" />

            {/* ── Real PNG image ── */}
            <div className="page-illustration">
              <img
                key={currentPage}               /* key forces re-mount → re-fade on every page */
                src={page.leftImage}
                alt={page.leftTitle}
                className={`page-photo ${imgLoaded ? "page-photo--loaded" : ""}`}
                onLoad={() => setImgLoaded(true)}
                draggable={false}
              />
            </div>

            {/* Quote */}
            <blockquote className="page-quote">
              <p>"{page.leftQuote}"</p>
              <cite>{page.leftAuthor}</cite>
            </blockquote>

            {/* Body */}
            <p className="page-body">{page.leftBody}</p>

            {/* Page number */}
            <span className="page-num page-num--left">{currentPage * 2 + 1}</span>
          </div>
        </div>

        {/* Gutter */}
        <div className="edu-book-gutter" />

        {/* ── Right Page ── */}
        <div className="edu-page edu-page--right">
          <div className="edu-page-inner">
            <h3 className="page-title-right">{page.rightTitle}</h3>
            <div className="page-divider-thin" />

            <ul className="page-items">
              {page.rightItems.map((item, i) => (
                <li
                  key={item.name + i}
                  className="page-item"
                  style={{ animationDelay: `${i * 0.1}s` }}
                >
                  <span className="item-icon">{item.icon}</span>
                  <div className="item-text">
                    <strong className="item-name">{item.name}</strong>
                    <span className="item-detail">{item.detail}</span>
                  </div>
                </li>
              ))}
            </ul>

            {/* Progress dots */}
            <div className="page-progress">
              {pages.map((_, i) => (
                <button
                  key={i}
                  className={`progress-dot ${i === currentPage ? "progress-dot--active" : ""}`}
                  onClick={() => jumpToPage(i)}
                  aria-label={`Go to page ${i + 1}`}
                />
              ))}
            </div>

            <span className="page-num page-num--right">{currentPage * 2 + 2}</span>
          </div>
        </div>
      </div>

      {/* ── Navigation ── */}
      <div className="edu-nav">
        <button
          className="edu-nav-btn edu-nav-btn--prev"
          onClick={() => changePage("prev")}
          disabled={currentPage === 0 || turning}
          aria-label="Previous page"
        >
          <span className="nav-arrow">‹</span>
          <span className="nav-label">Previous</span>
        </button>

        <span className="edu-nav-info">
          {currentPage + 1} <em>/</em> {pages.length}
        </span>

        <button
          className="edu-nav-btn edu-nav-btn--next"
          onClick={() => changePage("next")}
          disabled={currentPage === pages.length - 1 || turning}
          aria-label="Next page"
        >
          <span className="nav-label">Next</span>
          <span className="nav-arrow">›</span>
        </button>
      </div>

      <div className="edu-footer-ornament">
        <span>&#9670;</span>&nbsp;&nbsp;<span>&#9670;</span>&nbsp;&nbsp;<span>&#9670;</span>
      </div>
    </section>
  );
}