import React, { useState, useRef } from 'react';
import '../Style/Bstory.css';

// ── Import your 4 photos here ───────────────────────────────
import arunPhoto1 from '../Assets/arun-kumar.jpg';
import arunPhoto2 from '../Assets/arun-kumar1.jpg';
import arunPhoto3 from '../Assets/arun-kumar2.jpg';
import arunPhoto4 from '../Assets/arun-kumar3.jpg';

const stories = [
  {
    num: '01 / 04',
    title: 'How the Journey Started',
    role: 'Managing Director, K.K. Balusamy & Co.',
    body: `Arun Kumar Balusamy's journey into textiles was not handed to him — it was earned. Inspired by his father, the legendary textile tycoon K.K. Balusamy, he entered the family business not as an heir, but as a learner. His first role? Mixing glue for product labels. From that humble beginning he observed, absorbed, and grew — building an intimate understanding of every layer of the business. His BBM degree from PSG College of Arts & Science, Coimbatore, gave him an academic foundation, but it was his unrelenting curiosity and passion for fabrics that set his destiny in motion.`,
    img: arunPhoto1,
  },
  {
    num: '02 / 04',
    title: 'Early Challenges',
    role: 'Managing Director, K.K. Balusamy & Co.',
    body: `Stepping into a 60-year legacy business, the pressure to honour tradition while driving change was immense. Navigating a highly competitive textile market, managing a 5,000-plus customer base, and carving out his own identity within a family enterprise demanded extraordinary resilience. Yet Arun met every obstacle with his signature "Never Say No" attitude — refusing to be defined by difficulty. He embraced unconventional strategies and proved his mettle not through inheritance but through sheer determination and raw capability.`,
    img: arunPhoto2,
  },
  {
    num: '03 / 04',
    title: 'Growth Milestones',
    role: 'Managing Director, K.K. Balusamy & Co.',
    body: `Under Arun Kumar's stewardship, K.K. Balusamy & Co. — an ISO Certified Clothes Manufacturer in Erode — transcended its origins. He spearheaded the founding of KKB Garments and Arun Mills, diversified the group's portfolio, and introduced long-range planning and structured financial development. Today the KKB Group stands as a pillar of the textile industry, serving customers across India. Arun now holds portfolios as Managing Director, Joint Secretary, Proprietor, Trustee, and Partner — testament to his expansive vision.`,
    img: arunPhoto3,
  },
  {
    num: '04 / 04',
    title: 'Business Philosophy',
    role: 'Managing Director, K.K. Balusamy & Co.',
    body: `At the heart of Arun Kumar's success lies a philosophy rooted in passion, purpose, and people. He believes that in an era of hyper-competition and relentless disruption, the only way to stand out is to stand for something meaningful. His leadership is hands-on — he doesn't just show the way, he walks it alongside his team. He draws inspiration from motivational literature, channels energy through fitness, yoga, and cycling, and maintains a quiet intensity that keeps him focused on excellence. "Passion," he says, "is the secret of my success."`,
    img: arunPhoto4,
  },
];

const BStory = () => {
  const [current, setCurrent] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  const animating = useRef(false);

  const goTo = (idx) => {
    if (animating.current || idx === current) return;

    animating.current = true;
    setIsAnimating(true);

    setTimeout(() => {
      setCurrent(idx);

      setTimeout(() => {
        setIsAnimating(false);
        animating.current = false;
      }, 450);
    }, 220);
  };

  const next = () => goTo((current + 1) % stories.length);
  const prev = () => goTo((current - 1 + stories.length) % stories.length);

  const slide = stories[current];

  return (
    <section className="bstory-section">
      <div className="bstory-inner">

        <div className="bstory-header">
          <h2 className="bstory-heading">Success Stories</h2>
        </div>

        <div className="bstory-card">

          {/* Left — Text */}
          <div className="bstory-content">

            <div
              className={`bstory-text-slide ${
                isAnimating ? 'exit' : 'enter'
              }`}
            >
              <span className="bstory-slide-num">{slide.num}</span>

              <span className="bstory-quote-icon">
                &ldquo;
              </span>

              <h3 className="bstory-name">
                {slide.title}
              </h3>

              <p className="bstory-role">
                {slide.role}
              </p>

              <p className="bstory-body">
                {slide.body}
              </p>
            </div>

            <div className="bstory-nav">
              <button
                className="bstory-arrow"
                onClick={prev}
                aria-label="Previous"
              >
                &#8249;
              </button>

              <div className="bstory-dots">
                {stories.map((_, i) => (
                  <button
                    key={i}
                    className={`bstory-dot ${
                      i === current ? 'active' : ''
                    }`}
                    onClick={() => goTo(i)}
                    aria-label={`Slide ${i + 1}`}
                  />
                ))}
              </div>

              <button
                className="bstory-arrow"
                onClick={next}
                aria-label="Next"
              >
                &#8250;
              </button>
            </div>
          </div>

          {/* Right — Photo */}
          <div className="bstory-photo-wrap">
            <img
              src={slide.img}
              alt={slide.title}
              className={`bstory-photo ${
                isAnimating ? 'img-exit' : 'img-enter'
              }`}
            />
          </div>

        </div>
      </div>
    </section>
  );
};

export default BStory;