import { useEffect, useRef } from 'react';
import "../Style/Vm.css";

/* ─── data ────────────────────────────────────────────────── */
const CARDS = [
  {
    id: 'vision',
    mod: 'vm-card--vision',
    icon: '👁',
    label: 'Vision',
    text:
      'To be the enduring symbol of excellence — a legacy brand that inspires every generation to pursue craft, beauty, and purpose without compromise.',
  },
  {
    id: 'mission',
    mod: 'vm-card--mission',
    icon: '◎',
    label: 'Mission',
    text:
      'We exist to curate the rare, celebrate the artisan, and deliver experiences so refined they become lifelong memories for those who seek the extraordinary.',
  },
];

/* ─── component ──────────────────────────────────────────── */
export default function Vm() {
  const sectionRef = useRef(null);

  /* Intersection Observer — re-trigger animations on scroll into view */
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const cards = section.querySelectorAll('.vm-card');
    const circles = section.querySelectorAll('.vm-circle');
    const arcs = section.querySelectorAll('.vm-arc');
    const headers = section.querySelectorAll(
      '.vm-header__eyebrow, .vm-header__title, .vm-header__rule'
    );

    const reset = () => {
      [...cards, ...circles, ...arcs, ...headers].forEach((el) => {
        el.style.animationName = 'none';
        el.style.opacity = '';
      });
    };

    const trigger = () => {
      [...cards, ...circles, ...arcs, ...headers].forEach((el) => {
        void el.offsetWidth; // reflow
        el.style.animationName = '';
      });
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          reset();
          requestAnimationFrame(() => requestAnimationFrame(trigger));
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="vm-section" ref={sectionRef} aria-label="Vision and Mission">
      {/* Background ornament */}
      <div className="vm-bg-ornament" aria-hidden="true" />

      {/* Header */}
      <header className="vm-header">
        <p className="vm-header__eyebrow">Purpose. Passion. Progress.</p>
        <h2 className="vm-header__title">
           Purpose Behind the Journey
        </h2>
        <div className="vm-header__rule" aria-hidden="true">
          <span />
          <i />
          <span />
        </div>
      </header>

      {/* Cards */}
      <div className="vm-grid">
        {CARDS.map((card) => (
          <article key={card.id} className={`vm-card ${card.mod}`}>
            {/* Circle — pops from top */}
            <div className="vm-circle-wrap" aria-hidden="true">
              <div className="vm-circle">
                <span className="vm-circle__icon">{card.icon}</span>
                <span className="vm-circle__label">{card.label}</span>
              </div>
            </div>

            {/* Curved arc — slides up from bottom */}
            <div className="vm-arc-wrap">
              <div className="vm-arc" aria-label={`${card.label}: ${card.text}`}>
                <p className="vm-arc__text">{card.text}</p>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}