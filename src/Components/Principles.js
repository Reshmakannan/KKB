import { useEffect, useRef } from "react";
import "../Style/Principles.css";

const principles = [
  {
    icon: "🎓",
    label: "Education First",
    sub: "Illuminating minds, building futures",
  },
  {
    icon: "🤝",
    label: "Community Welfare",
    sub: "Serving every soul with dignity",
  },
  {
    icon: "👫",
    label: "Youth Empowerment",
    sub: "Fuelling the leaders of tomorrow",
  },
  {
    icon: "🛕",
    label: "Cultural Preservation",
    sub: "Honouring heritage, inspiring pride",
  },
  {
    icon: "📈",
    label: "Sustainable Growth",
    sub: "Progress rooted in purpose",
  },
];

export default function Principles() {
  const sectionRef = useRef(null);
  const titleRef = useRef(null);
  const subtitleRef = useRef(null);
  const rowRef = useRef(null);
  const dividerRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
          }
        });
      },
      { threshold: 0.15 }
    );

    [titleRef, subtitleRef, dividerRef, rowRef].forEach((r) => {
      if (r.current) observer.observe(r.current);
    });

    // Observe each shape individually for stagger
    const shapes = sectionRef.current?.querySelectorAll(".principle-shape");
    shapes?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <section className="principles-section" ref={sectionRef}>
      {/* Decorative background elements */}
      <span className="principles-bg-circle principles-bg-circle--1" />
      <span className="principles-bg-circle principles-bg-circle--2" />
      <span className="principles-bg-ornament">&#10022;</span>

      <div className="principles-inner">
        {/* ── Section Header ── */}
        <div className="principles-header">
          <p className="principles-eyebrow" ref={subtitleRef}>
            His Guiding Philosophy
          </p>

          <div className="principles-divider" ref={dividerRef}>
            <span className="divider-line" />
            <span className="divider-gem">◆</span>
            <span className="divider-line" />
          </div>

          <h2 className="principles-title" ref={titleRef}>
            A Vision for <em>the People</em>
          </h2>

          <p className="principles-tagline">
            Five pillars that have defined a lifetime of dedicated service
          </p>
        </div>

        {/* ── Shapes Row ── */}
        <div className="principles-row" ref={rowRef}>
          {principles.map((p, i) => (
            <div
              className="principle-shape"
              key={p.label}
              style={{ "--i": i }}
            >
              {/* Hexagon clip wrapper */}
              <div className="shape-hex">
                <div className="shape-hex-inner">
                  <span className="shape-icon">{p.icon}</span>
                </div>
              </div>

              {/* connector dot */}
              <span className="shape-dot" />

              {/* Text below */}
              <div className="shape-text">
                <span className="shape-label">{p.label}</span>
                <span className="shape-sub">{p.sub}</span>
              </div>
            </div>
          ))}
        </div>

        {/* ── Footer flourish ── */}
        <div className="principles-footer-ornament">
          <span>&#9670;</span>&#8194;&#8194;<span>&#9670;</span>&#8194;&#8194;<span>&#9670;</span>
        </div>
      </div>
    </section>
  );
}