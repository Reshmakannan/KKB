import { useState, useCallback, useEffect } from "react";
import "../Style/Milestone.css";

/* ── Icons ── */
const Ico = ({ d, cx, cy, r, points, lines }) => (
  <svg viewBox="0 0 24 24">
    {r && <circle cx={cx} cy={cy} r={r}/>}
    {d && <path d={d}/>}
    {points && <polygon points={points}/>}
    {lines && lines.map((l,i) => <line key={i} {...l}/>)}
  </svg>
);
const IconAward   = () => <svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="6"/><path d="M8.21 13.89L7 23l5-3 5 3-1.21-9.12"/></svg>;
const IconNetwork = () => <svg viewBox="0 0 24 24"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/></svg>;
const IconBuilding= () => <svg viewBox="0 0 24 24"><path d="M3 21h18M9 8h1m-1 4h1m4-4h1m-1 4h1M5 21V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16"/></svg>;
const IconStar    = () => <svg viewBox="0 0 24 24"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>;
const IconUsers   = () => <svg viewBox="0 0 24 24"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>;
const IconTrophy  = () => <svg viewBox="0 0 24 24"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2z"/></svg>;
const IconChevR   = () => <svg viewBox="0 0 24 24"><polyline points="9 18 15 12 9 6"/></svg>;
const IconChevL   = () => <svg viewBox="0 0 24 24"><polyline points="15 18 9 12 15 6"/></svg>;
const IconStar2   = () => <svg viewBox="0 0 24 24"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>;

/* ══════════════════════════════════════
   DATA — contents unchanged
══════════════════════════════════════ */
const milestones = [
  {
    id:1, category:"Industry Recognition", tag:"BNI Award",
    icon:<IconAward/>,
    visualTitle:<>Regional <em>Award</em> Winner</>,
    contentTitle:"BNI Regional Award — Business Excellence Honoured",
    highlights:[{val:"2,000+",lbl:"Referrals"},{val:"800+",lbl:"Visitors"},{val:"₹120 Cr",lbl:"Volume"}],
    body:(
      <>
        <p>Arunkumar Palunisamy, Managing Director of Erode-based <strong>KKB &amp; Co.</strong>, was conferred the prestigious <strong>BNI Regional Award</strong> — a recognition that crowns exceptional professional dedication and transformative business impact within the Business Network International ecosystem.</p>
        <div className="content-points">
          <div className="content-point">Generated over <strong>2,000 business referrals</strong>, directly fuelling growth across the chapter.</div>
          <div className="content-point">Hosted <strong>800+ visitors</strong>, strengthening the Erode Beacon chapter's presence and reach.</div>
          <div className="content-point">Drove a monumental business volume of <strong>₹120 Crores</strong> — an extraordinary feat within a single chapter.</div>
          <div className="content-point">Secured the <strong>Erode Beacon Chapter's Regional Award</strong> on July 25 through collective leadership.</div>
        </div>
        <p className="presenter-line">Award jointly presented by <strong>Mahesh P.V. Giri</strong> and <strong>Ayush Bansal</strong>, citing Arunkumar's milestones as a source of inspiration for all BNI members.</p>
      </>
    ),
  },
  {
    id:2, category:"Legacy & Enterprise", tag:"Golden Jubilee",
    icon:<IconBuilding/>,
    visualTitle:<>50 Years of <em>Legacy</em></>,
    contentTitle:"Golden Jubilee — Half a Century of Business Excellence",
    highlights:[{val:"1974",lbl:"Est. Year"},{val:"50th",lbl:"Anniversary"},{val:"3 Gen",lbl:"Leadership"}],
    body:(
      <>
        <p>The grand <strong>Golden Jubilee</strong> of <strong>KKB Palunisamy &amp; Co.</strong> — a cornerstone establishment near Hanumantharayan Temple, Erode South Agraharam Street — was celebrated at Erode Hindu Educational Institution with remarkable splendour, marking five uninterrupted decades of textile trade excellence.</p>
        <div className="content-points">
          <div className="content-point">A <strong>commemorative Golden Jubilee Souvenir</strong> was released by Kalaiselvan, Secretary of Surya Engineering College, and received by Chairman Rajamanikkam of Shanmuga Salt Company.</div>
          <div className="content-point">Founded by the visionary <strong>K.K.B. Palunisamy</strong> and steered forward with distinction by son <strong>K.K.B.P. Arunkumar</strong> as Managing Director.</div>
          <div className="content-point">A spectacular <strong>musical performance</strong> by Surya Engineering College marked the celebration, attended by a massive gathering of public and industry luminaries.</div>
          <div className="content-point">Meticulous arrangements by Principal Manimohan, VP Gandhi, and PRO Velumani ensured a flawless evening.</div>
        </div>
      </>
    ),
  },
  {
    id:3, category:"Government Honour", tag:"State Recognition",
    icon:<IconStar/>,
    visualTitle:<>IAS <em>Honoured</em> Recognition</>,
    contentTitle:"Honoured by Senior IAS Officers of Tamil Nadu",
    highlights:[{val:"Govt.",lbl:"TN State"},{val:"TNIAMP",lbl:"Project"},{val:"District",lbl:"Collector"}],
    body:(
      <>
        <div className="award-badge"><IconStar2/> Official State Government Recognition</div>
        <p>In a mark of distinguished governmental acknowledgment, Arunkumar Palunisamy was formally honoured by senior IAS officers of Tamil Nadu — a testament to his wide-reaching contributions that extend well beyond commerce into civic and developmental spheres.</p>
        <div className="content-points">
          <div className="content-point">Honoured by <strong>Shri Dr. S. Prabhakar, I.A.S.</strong>, Special Secretary to the Government for the <strong>Tamil Nadu Irrigated Agriculture Modernisation Project</strong> — acknowledging his societal impact.</div>
          <div className="content-point">Recognised alongside by <strong>Shri Dr. S. Kandasamy, I.A.S.</strong>, District Collector of Erode — affirming district-level esteem and trust.</div>
          <div className="content-point">This honour underscores his reputation as a business leader whose influence shapes the economic and agricultural landscape of the Erode region.</div>
        </div>
      </>
    ),
  },
  {
    id:4, category:"Entrepreneurship", tag:"EUMA Legacy",
    icon:<IconUsers/>,
    visualTitle:<>90% of <em>Erode's</em> Entrepreneurs</>,
    contentTitle:"Creating Entrepreneurs — The EUMA Legacy",
    highlights:[{val:"90%",lbl:"Market Share"},{val:"100+",lbl:"Entrepreneurs"},{val:"EUMA",lbl:"Platform"}],
    body:(
      <>
        <p>Through the <strong>EUMA (Erode Uniform Merchant Association)</strong> platform, KKB &amp; Co. has done more than run a business — it has become a <em>launchpad for an entire generation of entrepreneurs</em> in the Erode textile ecosystem.</p>
        <div className="content-points">
          <div className="content-point">EUMA has actively imparted not just <strong>textile technical skills</strong> but also business acumen, mentorship, and capital-planning guidance to every employee who joined KKB &amp; Co.</div>
          <div className="content-point">Countless <strong>independent business ventures</strong> have been spawned through this mentorship model, creating a self-sustaining entrepreneurial chain.</div>
          <div className="content-point">A staggering <strong>90% of entrepreneurs and workers</strong> currently operating in the Erode textile market trace their professional roots to training and employment at KKB &amp; Co.</div>
          <div className="content-point">The <strong>B2C initiative</strong> was further established to promote and elevate the retail business sector, broadening reach and access.</div>
        </div>
      </>
    ),
  },
  {
    id:5, category:"Youth & Commerce", tag:"Associations",
    icon:<IconNetwork/>,
    visualTitle:<>Youth <em>Commerce</em> Pioneer</>,
    contentTitle:"Championing Youth in Trade & Textile",
    highlights:[{val:"YMWA",lbl:"Association"},{val:"AIMPA",lbl:"Youth Wing"},{val:"85",lbl:"BNI Members"}],
    body:(
      <>
        <p>Beyond enterprise, Arunkumar Palunisamy has invested deeply in the future — channelling energy into youth development, trade associations, and national networks that connect emerging merchants to opportunity.</p>
        <div className="content-points">
          <div className="content-point">Serves as <strong>Trustee of the Young Merchants Welfare Association (இளம் வணிகர் நலம் நாடும் சங்கம்)</strong>, originally established by his father, with the mission of integrating youth into the textile industry.</div>
          <div className="content-point">Leads the association with continuous growth, actively mentoring the next generation of textile merchants with his father's founding vision alive and expanding.</div>
          <div className="content-point">Holds the distinguished role of <strong>President of the Youth Wing (Youth Way)</strong> of AIMPA — bringing youth voice to a national platform.</div>
          <div className="content-point">Operates within the <strong>Erode Beacon chapter of BNI</strong> — an 85-member chapter — where his personal contributions propelled ₹120 Crores in trade.</div>
        </div>
      </>
    ),
  },
  {
    id:6, category:"Record Setting", tag:"World Records",
    icon:<IconTrophy/>,
    visualTitle:<>World <em>Record</em> Creator</>,
    contentTitle:"Three World Records — 36 Categories in 2013",
    highlights:[{val:"36",lbl:"Categories"},{val:"3",lbl:"World Records"},{val:"2013",lbl:"Year"}],
    body:(
      <>
        <p>In 2013, Arunkumar Palunisamy orchestrated a remarkable feat of civic leadership — organising world record competitions across <strong>36 different categories</strong> at Erode Hindu Educational Institution and Hindu International School on Perundurai Road, enabling school students to script history on a global stage.</p>
        <div className="content-points">
          <div className="content-point">Organised participation across 36 competitive categories, mobilising students, educators, and community members for a single landmark event.</div>
          <div className="content-point">Students achieved the <strong>Limca Book of World Records</strong> — one of India's most recognised record certifications, marking extraordinary achievement.</div>
          <div className="content-point">Also secured the <strong>Asian Book of World Records</strong>, placing the students and Erode on a continental map of excellence.</div>
          <div className="content-point">Culminating with the <strong>Tamilan Book of World Records</strong> — a culturally prestigious recognition honouring Tamil excellence and achievement.</div>
        </div>
        <p className="presenter-line">Venue: Erode Hindu Educational Institution &amp; Hindu International School, Perundurai Road — <strong>2013</strong></p>
      </>
    ),
  },
];

/* ══════════════════════════════════════
   CURVED CAROUSEL — 3D coverflow arc
   Each card is placed on a circle:
     - offset = index - activeIndex
     - rotateY = offset * ANGLE_STEP
     - translateZ = radius (stays on circle rim)
     - translateX = sin(angle)*radius (projected)
     - scale & opacity fall off with |offset|
══════════════════════════════════════ */

// Carousel geometry constants
const RADIUS      = 900;   // px — virtual circle radius
const ANGLE_STEP  = 22;    // degrees between adjacent cards
const MAX_VISIBLE = 2;     // cards visible each side

function getTransform(offset) {
  const angle = offset * ANGLE_STEP;            // degrees
  const rad   = (angle * Math.PI) / 180;
  const tx    = Math.sin(rad) * RADIUS;         // horizontal arc
  const tz    = Math.cos(rad) * RADIUS - RADIUS;// depth (0 for active, negative behind)
  const ry    = -angle;                          // face toward viewer
  const scale = offset === 0 ? 1 : Math.max(0.72, 1 - Math.abs(offset) * 0.14);
  const opacity = offset === 0 ? 1 : Math.max(0.0, 1 - Math.abs(offset) * 0.42);
  return { tx, tz, ry, scale, opacity };
}

export default function Milestones() {
  const total   = milestones.length;
  const [active, setActive] = useState(0);
  const [animDir, setAnimDir] = useState(0); // -1 left, 1 right

  const goTo = useCallback((idx) => {
    if (idx === active || idx < 0 || idx >= total) return;
    setAnimDir(idx > active ? 1 : -1);
    setActive(idx);
  }, [active, total]);

  const next = () => goTo(active + 1);
  const prev = () => goTo(active - 1);

  // keyboard nav
  useEffect(() => {
    const handler = (e) => {
      if (e.key === 'ArrowRight') next();
      if (e.key === 'ArrowLeft')  prev();
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [active]);

  return (
    <section className="milestones-section" id="milestones">
      {/* ── Header ── */}
      <div className="milestones-header">
        <span className="milestones-eyebrow">A Life of Achievement</span>
        <h2 className="milestones-title">Milestones of <em>Success</em></h2>
        <p className="milestones-subtitle">Decades of dedication, recognition and legacy — chapter by chapter</p>
        <div className="milestones-divider">
          <span/><i>✦ ✦ ✦</i><span/>
        </div>
      </div>

      {/* ── Curved Carousel Stage ── */}
      <div className="carousel-stage" aria-label="Milestones carousel">
        <div className="carousel-wheel">
          {milestones.map((m, i) => {
            const offset = i - active;
            if (Math.abs(offset) > MAX_VISIBLE + 1) return null; // don't render far-off cards
            const { tx, tz, ry, scale, opacity } = getTransform(offset);
            const isActive = offset === 0;
            const cls = [
              'carousel-item',
              isActive                   ? 'carousel-item--active' : '',
              Math.abs(offset) === 1     ? 'carousel-item--side'   : '',
              Math.abs(offset) > 1       ? 'carousel-item--far'    : '',
            ].filter(Boolean).join(' ');

            return (
              <div
                key={m.id}
                className={cls}
                style={{
                  transform: `translateX(${tx}px) translateZ(${tz}px) rotateY(${ry}deg) scale(${scale})`,
                  opacity,
                  zIndex: 10 - Math.abs(offset),
                  pointerEvents: isActive ? 'all' : Math.abs(offset) <= 1 ? 'all' : 'none',
                }}
                onClick={() => !isActive && goTo(i)}
                role={!isActive ? 'button' : undefined}
                aria-label={!isActive ? `Go to: ${m.contentTitle}` : undefined}
              >
                <div className="ci-inner">
                  {/* ── Left crimson panel ── */}
                  <div className="ci-visual">
                    <span className="ci-num">0{m.id}</span>
                    <div>
                      <div className="ci-icon" aria-hidden="true">{m.icon}</div>
                      <p className="ci-category">{m.category}</p>
                      <h3 className="ci-visual-title">{m.visualTitle}</h3>
                    </div>
                    <div className="ci-stats">
                      <div className="ci-stat-divider"/>
                      {m.highlights.map((h,j) => (
                        <div key={j} className="ci-stat">
                          <span className="ci-stat-val">{h.val}</span>
                          <span className="ci-stat-lbl">{h.lbl}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* ── Right content panel ── */}
                  <div className="ci-content">
                    <div className="ci-meta">
                      <span className="ci-tag">{m.tag}</span>
                      <span className="ci-idx">{String(i+1).padStart(2,'0')} / {String(total).padStart(2,'0')}</span>
                    </div>
                    <h4 className="ci-title">{m.contentTitle}</h4>
                    <div className="ci-body">{m.body}</div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* ── Progress dots ── */}
        <div
          className="milestones-progress"
          style={{ position:'absolute', bottom:'82px', left:0, right:0 }}
          role="tablist"
        >
          {milestones.map((_, i) => (
            <button
              key={i}
              className={`progress-dot${i===active?' active':i<active?' done':''}`}
              onClick={() => goTo(i)}
              aria-label={`Milestone ${i+1}`}
            />
          ))}
        </div>

        {/* ── Nav buttons ── */}
        <nav
          className="milestones-nav"
          aria-label="Milestone navigation"
          style={{ position:'absolute', bottom:'18px', left:0, right:0 }}
        >
          <button className="nav-btn secondary" onClick={prev} disabled={active===0} aria-label="Previous">
            <IconChevL/> Prev
          </button>
          <span className="nav-counter">{active+1} / {total}</span>
          <button className="nav-btn primary" onClick={next} disabled={active===total-1} aria-label="Next">
            {active===total-1 ? 'Complete' : 'Next Milestone'}
            {active<total-1 && <IconChevR/>}
          </button>
        </nav>
      </div>
    </section>
  );
}