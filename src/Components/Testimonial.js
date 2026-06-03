import React, { useState, useEffect, useRef } from 'react';
import '../Style/Testimonial.css';

const testimonials = [
  // Students
  {
    id: 1,
    category: 'Student',
    quote:
      'The fee concession I received changed everything. Without Mr. Arunkumar\'s initiative, my family could never have afforded this education. Today I am an engineer because of that one act of generosity.',
    name: 'Priya Lakshmi',
    role: 'Alumni, EHKN Matric School',
    initials: 'PL',
    accent: '#F4C764',
  },
  {
    id: 2,
    category: 'Student',
    quote:
      'Participating in the world record event in 2013 was the proudest day of my school life. He made us believe we could achieve something extraordinary.',
    name: 'Karthik Rajan',
    role: 'Student, Hindu Global School',
    initials: 'KR',
    accent: '#F4C764',
  },
  // Teachers
  {
    id: 3,
    category: 'Teacher',
    quote:
      'After 28 years of service, receiving my full gratuity on retirement was not something I expected. Mr. Arunkumar ensured every teacher was treated with the dignity they deserved.',
    name: 'Mrs. Saraswathi',
    role: 'Retired Teacher, EHKN',
    initials: 'SS',
    accent: '#C9942A',
  },
  {
    id: 4,
    category: 'Teacher',
    quote:
      'He built an institution where teachers are respected, not just employed. That culture starts from the top — from him.',
    name: 'Mr. Venkatesh',
    role: 'Senior Faculty, Erode Arts College',
    initials: 'MV',
    accent: '#C9942A',
  },
  // Community Leaders
  {
    id: 5,
    category: 'Community Leader',
    quote:
      'The dialysis unit he supported has quietly saved over a thousand lives. He never sought credit — he just made sure it worked.',
    name: 'S. Santhakumari',
    role: 'Joint Director, Medical & Rural Health Services',
    initials: 'SK',
    accent: '#F9DB96',
  },
  {
    id: 6,
    category: 'Community Leader',
    quote:
      'In 13 years of the government-charity dialysis partnership, his team\'s consistency has been remarkable. Erode is fortunate to have such a son.',
    name: 'C. Kathiravan',
    role: 'District Collector, Erode',
    initials: 'CK',
    accent: '#F9DB96',
  },
  // Business Leaders
  {
    id: 7,
    category: 'Business Leader',
    quote:
      'Leading the BNI Beacon Chapter alongside him was a masterclass in networking. ₹120 crores in business generated — and he made every member feel like family.',
    name: 'Chandrasekar',
    role: 'Managing Director, Escom Group',
    initials: 'CS',
    accent: '#F4C764',
  },
  {
    id: 8,
    category: 'Business Leader',
    quote:
      'Ninety percent of textile shop owners on Bazaar Street learned the trade under his roof. That is not business — that is legacy.',
    name: 'Senthil Kumar',
    role: 'Director, Sakthi Masala',
    initials: 'SK',
    accent: '#F4C764',
  },
  // Beneficiaries
  {
    id: 9,
    category: 'Beneficiary',
    quote:
      'My husband needed dialysis three times a week. The free meals from Arul Seva Sangam meant I could stay by his side every single day without worrying about food.',
    name: 'Meenakshi Devi',
    role: 'Patient Attendant, Erode Govt Hospital',
    initials: 'MD',
    accent: '#C9942A',
  },
  {
    id: 10,
    category: 'Beneficiary',
    quote:
      'He donated equipment worth ₹6 lakhs to our crematorium so families in grief would not face any hardship. That kind of service comes from the heart.',
    name: 'Thalapathi',
    role: 'Trustee, Erode Aatma',
    initials: 'TH',
    accent: '#C9942A',
  },
];

const categories = ['All', 'Student', 'Teacher', 'Community Leader', 'Business Leader', 'Beneficiary'];

export default function Testimonials() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [activeIndex, setActiveIndex] = useState(0);
  const [animating, setAnimating] = useState(false);
  const timerRef = useRef(null);

  const filtered = activeCategory === 'All'
    ? testimonials
    : testimonials.filter(t => t.category === activeCategory);

  const goTo = (index) => {
    if (animating) return;
    setAnimating(true);
    setTimeout(() => {
      setActiveIndex(index);
      setAnimating(false);
    }, 260);
  };

  const next = () => goTo((activeIndex + 1) % filtered.length);
  const prev = () => goTo((activeIndex - 1 + filtered.length) % filtered.length);

  useEffect(() => {
    setActiveIndex(0);
  }, [activeCategory]);

  useEffect(() => {
    clearInterval(timerRef.current);
    timerRef.current = setInterval(() => {
      setAnimating(true);
      setTimeout(() => {
        setActiveIndex(i => (i + 1) % filtered.length);
        setAnimating(false);
      }, 260);
    }, 5000);
    return () => clearInterval(timerRef.current);
  }, [activeIndex, filtered.length, activeCategory]);

  const current = filtered[activeIndex] || filtered[0];

  return (
    <section className="testi-section" id="testimonials">
      <div className="testi-texture" />

      {/* Header */}
      <div className="testi-header">
        <span className="testi-eyebrow">What People Say</span>
        <h2 className="testi-title">Voices of Impact</h2>
        <div className="testi-rule">
          <span /><em className="testi-gem">✦</em><span />
        </div>
      </div>

      {/* Category Tabs */}
      <div className="testi-tabs" role="tablist">
        {categories.map(cat => (
          <button
            key={cat}
            role="tab"
            aria-selected={activeCategory === cat}
            className={`testi-tab ${activeCategory === cat ? 'testi-tab--active' : ''}`}
            onClick={() => setActiveCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Card Stage */}
      <div className="testi-stage">
        <button className="testi-nav testi-nav--prev" onClick={prev} aria-label="Previous">&#8249;</button>

        <div className={`testi-card ${animating ? 'testi-card--out' : 'testi-card--in'}`}
             style={{ '--av-accent': current.accent }}>
          <span className="testi-bigquote">&ldquo;</span>
          <blockquote className="testi-quote">{current.quote}</blockquote>
          <div className="testi-author">
            <div className="testi-avatar">{current.initials}</div>
            <div className="testi-author__info">
              <strong className="testi-author__name">{current.name}</strong>
              <span className="testi-author__role">{current.role}</span>
            </div>
            <span className="testi-badge">{current.category}</span>
          </div>
        </div>

        <button className="testi-nav testi-nav--next" onClick={next} aria-label="Next">&#8250;</button>
      </div>

      {/* Dots */}
      <div className="testi-dots">
        {filtered.map((_, i) => (
          <button
            key={i}
            className={`testi-dot ${i === activeIndex ? 'testi-dot--active' : ''}`}
            onClick={() => goTo(i)}
            aria-label={`Go to ${i + 1}`}
          />
        ))}
      </div>

      <p className="testi-counter">{activeIndex + 1}<span> / {filtered.length}</span></p>
    </section>
  );
}