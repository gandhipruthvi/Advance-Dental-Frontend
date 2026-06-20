/* Doctor + Technology + Testimonials + Journey */

const Doctor = () => {
  return (
    <section id="doctor" style={{ 
      background: 'linear-gradient(180deg, var(--ivory) 0%, var(--white) 100%)', 
      borderBottom: '1px solid var(--divider)',
      position: 'relative',
      overflow: 'hidden',
      padding: '120px 6vw'
    }}>
      {/* Background Soft Blobs */}
      <div style={{
        position: 'absolute', top: '20%', right: '-10%',
        width: 400, height: 400, borderRadius: '50%',
        background: 'rgba(0, 195, 137, 0.03)', filter: 'blur(80px)',
        pointerEvents: 'none', zIndex: 0
      }} />
      <div style={{
        position: 'absolute', bottom: '10%', left: '-10%',
        width: 300, height: 300, borderRadius: '50%',
        background: 'rgba(0, 195, 137, 0.02)', filter: 'blur(60px)',
        pointerEvents: 'none', zIndex: 0
      }} />

      <div className="doc-grid" style={{ 
        display: 'grid', 
        gridTemplateColumns: '1.2fr 1fr', 
        gap: 80, 
        alignItems: 'center',
        position: 'relative',
        zIndex: 1
      }}>
        {/* Left Column: Text & CTAs */}
        <div>
          <Reveal>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 10, background: 'rgba(0, 195, 137, 0.06)', padding: '6px 14px', borderRadius: 99, border: '1px solid rgba(0, 195, 137, 0.15)', marginBottom: 24 }}>
              <SmileArc size={20} color="var(--green-deep)" />
              <span className="mono" style={{ fontSize: 9.5, fontWeight: 700, letterSpacing: '0.08em', color: 'var(--green-deep)' }}>
                04 · MEET THE DOCTOR
              </span>
            </div>
          </Reveal>

          <Reveal delay={80}>
            <h2 style={{ fontSize: 'clamp(32px, 4.5vw, 56px)', fontFamily: 'var(--font-title)', fontWeight: 500, color: 'var(--charcoal)', lineHeight: 1.1, marginBottom: 24 }}>
              The hands behind <em style={{ fontStyle: 'italic', color: 'var(--green-deep)' }}>your smile.</em>
            </h2>
          </Reveal>

          <Reveal delay={140}>
            <p style={{ fontSize: 15.5, lineHeight: 1.65, color: 'var(--charcoal)', marginBottom: 20, maxWidth: 560 }}>
              Dr. Bhavin Aagja trained at one of India's premier dental institutes, spending over a decade refining a craft most clinics treat as a standard service. To him, dentistry isn't a procedure — it's portraiture. Every smile he designs is studied, sketched, and digitally previewed in 3D before a single tooth is touched.
            </p>
          </Reveal>

          <Reveal delay={200}>
            <p style={{ fontSize: 15.5, lineHeight: 1.65, color: 'var(--muted)', marginBottom: 24, maxWidth: 560 }}>
              He lectures at dental conferences across Asia, guides our specialized clinical team, and personally shapes the smile design of every patient who walks into our studio.
            </p>
          </Reveal>

          <Reveal delay={240}>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 28, maxWidth: 560 }}>
              {['BDS', 'MDS — Prosthodontics', '12+ years', 'Prosthodontics Specialist', 'Invisalign Certified', 'DSD Master'].map((c) => (
                <span key={c} style={{
                  padding: '6px 14px', borderRadius: 999, fontSize: 11, fontWeight: 700,
                  border: '1px solid var(--divider)', color: 'var(--charcoal)', background: 'var(--white)',
                  fontFamily: 'var(--font-mono)', letterSpacing: '0.02em'
                }}>{c}</span>
              ))}
            </div>
          </Reveal>

          <Reveal delay={280}>
            <blockquote className="serif" style={{
              fontSize: 22, fontStyle: 'italic', lineHeight: 1.4, color: 'var(--green-deep)',
              borderLeft: '2.5px solid var(--green)', paddingLeft: 20, marginBottom: 32, maxWidth: 560,
            }}>
              "Every smile I design has to feel like it was always meant to be there."
            </blockquote>
          </Reveal>

          {/* Action Buttons */}
          <Reveal delay={320}>
            <div style={{ display: 'flex', gap: 16, alignItems: 'center', marginBottom: 40, flexWrap: 'wrap' }}>
              <a href="#contact" className="btn-black" style={{ padding: '14px 28px', fontSize: 13.5 }}>
                <span>Book a Consultation</span>
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" style={{ transform: 'rotate(-45deg)', marginLeft: 4 }}>
                  <line x1="5" y1="12" x2="19" y2="12"></line>
                  <polyline points="12 5 19 12 12 19"></polyline>
                </svg>
              </a>
              <a href="#stories" className="btn-ghost" style={{ padding: '14px 28px', fontSize: 13.5 }}>
                <span>Patient Stories</span>
              </a>
            </div>
          </Reveal>

          {/* Ratings Summary (Google Style) */}
          <Reveal delay={360}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 14, borderTop: '1px solid var(--divider)', paddingTop: 28, flexWrap: 'wrap' }}>
              <span className="mono" style={{ fontSize: 11, fontWeight: 700, color: 'var(--charcoal)', letterSpacing: '0.02em' }}>
                Google Rating 5.0
              </span>
              <div style={{ display: 'flex', gap: 2 }}>
                {[1,2,3,4,5].map(star => (
                  <svg key={star} width="14" height="14" viewBox="0 0 24 24" fill="#FFB800" stroke="#FFB800" strokeWidth="2">
                    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                  </svg>
                ))}
              </div>
              <span className="mono" style={{ fontSize: 10.5, color: 'var(--muted)', letterSpacing: '0.02em' }}>
                Based on 200+ Verified Patient Reviews
              </span>
            </div>
          </Reveal>
        </div>

        {/* Right Column: Doctor Image & Floating Badges */}
        <Reveal delay={160}>
          <div style={{ position: 'relative', display: 'flex', justifyContent: 'center', alignItems: 'center', width: '100%', minHeight: 580 }}>
            
            {/* Concentric Radar Rings */}
            <div style={{ position: 'absolute', width: 550, height: 550, borderRadius: '50%', border: '1.5px dashed rgba(0, 195, 137, 0.22)', pointerEvents: 'none', zIndex: 0 }} />
            <div style={{ position: 'absolute', width: 450, height: 450, borderRadius: '50%', border: '1px solid rgba(17, 17, 21, 0.12)', pointerEvents: 'none', zIndex: 0 }} />
            <div style={{ position: 'absolute', width: 350, height: 350, borderRadius: '50%', border: '1px solid rgba(17, 17, 21, 0.08)', pointerEvents: 'none', zIndex: 0 }} />

            {/* Doctor Portrait Image Wrapper */}
            <div style={{ 
              position: 'relative', 
              width: 390, 
              height: 490, 
              borderRadius: 32, 
              overflow: 'hidden', 
              border: '1px solid var(--divider)',
              boxShadow: '0 20px 40px rgba(17,17,21,0.06)',
              zIndex: 1,
              background: 'var(--white)'
            }}>
              <img 
                src="assets/dr_bhavin.png" 
                style={{ 
                  width: '100%', 
                  height: '100%', 
                  objectFit: 'cover', 
                  objectPosition: 'center 15%' 
                }} 
                alt="Dr. Bhavin Aagja" 
              />
            </div>

            {/* Floating Badge 1: Left side (Avatars + Team info) */}
            <div className="doc-badge-left" style={{
              position: 'absolute',
              bottom: 130,
              left: -60,
              background: 'rgba(255, 255, 255, 0.88)',
              backdropFilter: 'blur(8px)',
              WebkitBackdropFilter: 'blur(8px)',
              padding: '12px 18px',
              borderRadius: 16,
              border: '1px solid var(--divider)',
              boxShadow: '0 12px 24px rgba(17,17,21,0.04)',
              display: 'flex',
              flexDirection: 'column',
              gap: 8,
              zIndex: 3,
              transition: 'all 0.3s ease'
            }}>
              {/* Overlapping Avatar Initials */}
              <div style={{ display: 'flex', alignItems: 'center' }}>
                {['AR', 'HP', 'NS'].map((initials, idx) => (
                  <div key={idx} style={{
                    width: 28, height: 28, borderRadius: '50%',
                    background: idx % 2 === 0 ? 'var(--charcoal)' : 'var(--sand)',
                    color: idx % 2 === 0 ? 'var(--white)' : 'var(--charcoal)',
                    border: '1.5px solid var(--white)',
                    marginLeft: idx > 0 ? -8 : 0,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: 9, fontWeight: 700, position: 'relative', zIndex: 3 - idx
                  }}>
                    {initials}
                  </div>
                ))}
                <div style={{
                  width: 28, height: 28, borderRadius: '50%',
                  background: 'var(--green)',
                  color: '#fff',
                  border: '1.5px solid var(--white)',
                  marginLeft: -8,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: 10, fontWeight: 700, zIndex: 0
                }}>
                  +
                </div>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                <span className="mono" style={{ fontSize: 9.5, fontWeight: 700, color: 'var(--charcoal)' }}>Specialist Team</span>
                <span style={{ fontSize: 11, color: 'var(--muted)' }}>Prosthodontist & Oral Rehab</span>
              </div>
            </div>

            {/* Floating Badge 2: Right side (Smile count / Happy Clients) */}
            <div className="doc-badge-right" style={{
              position: 'absolute',
              bottom: 50,
              right: -60,
              background: 'rgba(255, 255, 255, 0.88)',
              backdropFilter: 'blur(8px)',
              WebkitBackdropFilter: 'blur(8px)',
              padding: '12px 18px',
              borderRadius: 16,
              border: '1px solid var(--divider)',
              boxShadow: '0 12px 24px rgba(17,17,21,0.04)',
              display: 'flex',
              alignItems: 'center',
              gap: 12,
              zIndex: 3,
              transition: 'all 0.3s ease'
            }}>
              <div style={{
                width: 32, height: 32, borderRadius: '50%',
                background: 'var(--green-deep)',
                display: 'flex', alignItems: 'center', justifyContent: 'center'
              }}>
                <SmileArc size={18} color="#fff" />
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                <span className="mono" style={{ fontSize: 12, fontWeight: 700, color: 'var(--charcoal)' }}>5,000+</span>
                <span style={{ fontSize: 11, color: 'var(--muted)', whiteSpace: 'nowrap' }}>Happy Smile Makeovers</span>
              </div>
            </div>

          </div>
        </Reveal>
      </div>

      <style>{`
        @media (max-width: 960px) {
          .doc-grid { grid-template-columns: 1fr !important; gap: 60px !important; }
        }
        @media (max-width: 480px) {
          .doc-badge-left { left: 12px !important; bottom: 20px !important; }
          .doc-badge-right { right: 12px !important; top: 20px !important; bottom: auto !important; }
        }
      `}</style>
    </section>
  );
};


const Technology = () => {
  const callouts = [
    { t: '3D Intraoral Scanner', d: 'No impressions. No gag reflex.', x: 22, y: 28 },
    { t: 'Digital Smile Design', d: 'See your new smile before we begin.', x: 68, y: 22 },
    { t: 'CBCT Imaging', d: 'Surgical precision, half the radiation.', x: 16, y: 70 },
    { t: 'Painless Anesthesia', d: 'Wand-delivered. You barely notice.', x: 78, y: 58 },
    { t: 'Laser Dentistry', d: 'Suture-free for soft-tissue work.', x: 44, y: 82 },
  ];
  return (
    <section id="technology" style={{ background: 'var(--charcoal)', color: 'var(--ivory)' }}>
      <Reveal>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: 10, background: 'rgba(0, 195, 137, 0.08)', padding: '6px 14px', borderRadius: 99, border: '1px solid rgba(0, 195, 137, 0.25)', marginBottom: 24 }}>
          <SmileArc size={20} color="var(--green)" />
          <span className="mono" style={{ fontSize: 9.5, fontWeight: 700, letterSpacing: '0.08em', color: 'var(--green)', textTransform: 'uppercase' }}>
            05 · STUDIO
          </span>
        </div>
        <h2 style={{ marginTop: 18, maxWidth: 900, color: 'var(--ivory)' }}>
          Built like an <em style={{ fontStyle: 'italic', color: 'var(--green)' }}>Apple Store.</em><br />
          Equipped like a research lab.
        </h2>
        <p style={{ maxWidth: 540, color: 'rgba(250,248,245,.65)', marginTop: 18, fontSize: 16, lineHeight: 1.6 }}>
          A studio designed by an architect, not a dental supplier. Walk in and you will forget why you came.
        </p>
      </Reveal>

      <Reveal delay={120}>
        <div style={{ marginTop: 60, position: 'relative', aspectRatio: '16/9', borderRadius: 8, overflow: 'hidden' }}>
          <img 
            src="assets/studio_interior_v3.png" 
            alt="Studio interior — wide architectural shot" 
            style={{ 
              position: 'absolute', 
              inset: 0, 
              width: '100%', 
              height: '100%', 
              objectFit: 'cover',
              filter: 'brightness(0.7)'
            }} 
          />
          {callouts.map((c) => (
            <div key={c.t} className="callout" style={{ left: `${c.x}%`, top: `${c.y}%` }}>
              <span className="dot" />
              <span className="line" />
              <div className="card">
                <div style={{ fontSize: 13, fontWeight: 700, color: '#fff' }}>{c.t}</div>
                <div style={{ fontSize: 11, color: 'rgba(255,255,255,.7)', marginTop: 2 }}>{c.d}</div>
              </div>
            </div>
          ))}
          <button className="tour-btn">
            <span style={{ width: 36, height: 36, borderRadius: 999, background: 'var(--green)', display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>
              <span style={{ width: 0, height: 0, borderLeft: '10px solid #fff', borderTop: '6px solid transparent', borderBottom: '6px solid transparent', marginLeft: 2 }} />
            </span>
            <span style={{ marginLeft: 14, fontSize: 13, fontWeight: 600, fontFamily: 'var(--font-title)' }}>360° virtual studio tour</span>
          </button>
        </div>
      </Reveal>

      <style>{`
        .callout {
          position: absolute; transform: translate(-50%, -50%);
          display: flex; align-items: center; gap: 14px;
        }
        .callout .dot {
          width: 12px; height: 12px; border-radius: 999px; background: var(--green);
          box-shadow: 0 0 0 6px rgba(0,195,137,.22);
          animation: pulse 2.4s ease-in-out infinite;
        }
        .callout .line { width: 36px; height: 1px; background: rgba(0,195,137,.55); }
        .callout .card {
          background: rgba(17,17,21,.92); backdrop-filter: blur(8px);
          padding: 12px 16px; border-radius: 8px; min-width: 200px;
          border: 1px solid rgba(255,255,255,.08);
        }
        @keyframes pulse {
          0%, 100% { box-shadow: 0 0 0 6px rgba(0,195,137,.22); }
          50% { box-shadow: 0 0 0 12px rgba(0,195,137,.05); }
        }
        .tour-btn {
          position: absolute; bottom: 24px; right: 24px;
          display: inline-flex; align-items: center;
          background: var(--charcoal); backdrop-filter: blur(10px);
          padding: 8px 18px 8px 8px; border-radius: 999px;
          color: #fff;
          border: 1px solid rgba(255,255,255,0.15);
        }
        @media (max-width: 720px) {
          .callout .card { display: none; }
        }
      `}</style>
    </section>
  );
};

const TESTIMONIALS = [
  {
    name: 'Aanya R.',
    tx: 'Porcelain Veneers',
    q: 'I came in thinking I needed one tooth fixed. Walked out with the smile I had in my head for ten years.',
    detail: 'The Digital Smile Design process was mind-blowing. I could see the exact shape and size of my future teeth in 3D before starting. Dr. Bhavin’s precision is unmatched, and the custom veneers feel completely natural.',
    rating: 5,
    video: true
  },
  {
    name: 'Karthik M.',
    tx: 'Dental Implants',
    q: 'They explained everything twice. Then explained it once more, slower, for my wife.',
    detail: 'From the initial CBCT scan to the final crown placement, the entire implant process was seamless and painless. The level of transparency, guidance, and patient care here is truly world-class.',
    rating: 5,
    video: false
  },
  {
    name: 'Meera D.',
    tx: 'Clear Aligners',
    q: 'Eight months. Three trays at a time. Zero pain.',
    detail: 'I had been putting off orthodontic treatment for years. The clear aligners at Advance Dental were comfortable, practically invisible, and the digital progression tracking kept me motivated. Highly recommend!',
    rating: 5,
    video: false
  },
  {
    name: 'Rohan T.',
    tx: 'Full Mouth Rehab',
    q: 'I had not eaten an almond in years. I have a bowl on my desk now.',
    detail: 'Decades of dental wear made eating a painful chore. Dr. Bhavin rebuilt my entire bite with a custom combination of implants and crowns. I can finally smile and eat with absolute confidence again.',
    rating: 5,
    video: true
  },
  {
    name: 'Priya K.',
    tx: 'Laser Whitening',
    q: 'Subtle, not Hollywood fake. Exactly what I asked for.',
    detail: 'I wanted a brighter smile but was terrified of tooth sensitivity. The laser whitening treatment was quick, completely comfortable, and gave me a natural, glowing brightness that I love.',
    rating: 5,
    video: false
  }
];

const Testimonials = () => {
  const [activeIndex, setActiveIndex] = React.useState(0);
  const [isPlaying, setIsPlaying] = React.useState(true);

  React.useEffect(() => {
    if (!isPlaying) return;
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % TESTIMONIALS.length);
    }, 6000);
    return () => clearInterval(interval);
  }, [isPlaying]);

  const activeTestimonial = TESTIMONIALS[activeIndex];

  return (
    <section id="stories" style={{ 
      background: `
        radial-gradient(circle at 10% 20%, rgba(0, 195, 137, 0.05) 0%, transparent 45%),
        radial-gradient(circle at 90% 80%, rgba(0, 195, 137, 0.04) 0%, transparent 45%),
        radial-gradient(rgba(17, 17, 21, 0.02) 1.5px, transparent 1.5px),
        var(--ivory)
      `,
      backgroundSize: '100% 100%, 100% 100%, 32px 32px, 100% 100%',
      borderBottom: '1px solid var(--divider)', 
      padding: '120px 6vw',
      position: 'relative',
      overflow: 'hidden'
    }}
      onMouseEnter={() => setIsPlaying(false)}
      onMouseLeave={() => setIsPlaying(true)}
    >
      {/* Abstract architectural blueprints/grids in background */}
      <div style={{
        position: 'absolute',
        top: '-10%',
        right: '-5%',
        width: 550,
        height: 550,
        pointerEvents: 'none',
        opacity: 0.12,
        zIndex: 0,
        color: 'var(--green-deep)'
      }}>
        <svg viewBox="0 0 100 100" width="100%" height="100%" style={{ transform: 'rotate(45deg)' }}>
          <circle cx="50" cy="50" r="45" fill="none" stroke="currentColor" strokeWidth="0.25" strokeDasharray="1.5 3" />
          <circle cx="50" cy="50" r="35" fill="none" stroke="currentColor" strokeWidth="0.15" />
          <path d="M 50 5 L 50 95 M 5 50 L 95 50" stroke="currentColor" strokeWidth="0.1" strokeDasharray="1 4" />
        </svg>
      </div>

      <div style={{
        position: 'absolute',
        bottom: '-12%',
        left: '-8%',
        width: 450,
        height: 450,
        pointerEvents: 'none',
        opacity: 0.08,
        zIndex: 0,
        color: 'var(--green-deep)'
      }}>
        <svg viewBox="0 0 100 100" width="100%" height="100%">
          <circle cx="50" cy="50" r="40" fill="none" stroke="currentColor" strokeWidth="0.2" />
          <circle cx="50" cy="50" r="28" fill="none" stroke="currentColor" strokeWidth="0.15" strokeDasharray="2 2" />
          <path d="M 10 50 A 40 40 0 0 0 90 50" fill="none" stroke="currentColor" strokeWidth="0.4" />
        </svg>
      </div>

      {/* Technical blueprint tick markers in corners */}
      <div style={{ position: 'absolute', top: 36, left: 36, width: 14, height: 14, borderTop: '1.5px solid rgba(17,17,21,0.12)', borderLeft: '1.5px solid rgba(17,17,21,0.12)', pointerEvents: 'none' }} />
      <div style={{ position: 'absolute', top: 36, right: 36, width: 14, height: 14, borderTop: '1.5px solid rgba(17,17,21,0.12)', borderRight: '1.5px solid rgba(17,17,21,0.12)', pointerEvents: 'none' }} />
      <div style={{ position: 'absolute', bottom: 36, left: 36, width: 14, height: 14, borderBottom: '1.5px solid rgba(17,17,21,0.12)', borderLeft: '1.5px solid rgba(17,17,21,0.12)', pointerEvents: 'none' }} />
      <div style={{ position: 'absolute', bottom: 36, right: 36, width: 14, height: 14, borderBottom: '1.5px solid rgba(17,17,21,0.12)', borderRight: '1.5px solid rgba(17,17,21,0.12)', pointerEvents: 'none' }} />

      <Reveal>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 60, flexWrap: 'wrap', gap: 20 }}>
          <div>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 10, background: 'rgba(0, 195, 137, 0.06)', padding: '6px 14px', borderRadius: 99, border: '1px solid rgba(0, 195, 137, 0.15)', marginBottom: 24 }}>
              <SmileArc size={20} color="var(--green-deep)" />
              <span className="mono" style={{ fontSize: 9.5, fontWeight: 700, letterSpacing: '0.08em', color: 'var(--green-deep)' }}>
                06 · PATIENT STORIES
              </span>
            </div>
            <h2 style={{ fontSize: 'clamp(32px, 4vw, 48px)', fontFamily: 'var(--font-title)', fontWeight: 500, color: 'var(--charcoal)', lineHeight: 1.15 }}>
              In their own <em style={{ fontStyle: 'italic', color: 'var(--green-deep)' }}>words.</em>
            </h2>
          </div>
          <a href="#contact" className="btn-ghost" style={{ padding: '14px 28px', fontSize: 13.5 }}>
            <span>Share Your Story</span>
          </a>
        </div>
      </Reveal>

      {/* Grid container for Patient Stories */}
      <div className="stories-grid">
        {/* Left Column: Stack of Patient Name Cards */}
        <div className="patient-name-stack">
          {TESTIMONIALS.map((t, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={t.name}
                onClick={() => {
                  setActiveIndex(idx);
                  setIsPlaying(false);
                }}
                className={`patient-name-card ${isActive ? 'active' : ''}`}
                style={{
                  textAlign: 'left',
                  background: isActive ? 'var(--white)' : 'rgba(255, 255, 255, 0.25)',
                  border: isActive ? '1px solid var(--green-deep)' : '1px solid var(--divider)',
                  borderRadius: 16,
                  padding: '20px 24px',
                  cursor: 'pointer',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 6,
                  transform: isActive ? 'scale(1.05) translateX(8px)' : 'scale(1)',
                  boxShadow: isActive ? '0 12px 24px rgba(17,17,21,0.06)' : 'none',
                  opacity: isActive ? 1 : 0.75,
                  transition: 'all 0.22s cubic-bezier(0.16, 1, 0.3, 1)',
                  outline: 'none',
                  position: 'relative',
                  width: '100%'
                }}
              >
                {/* Active Accent Indicator */}
                {isActive && (
                  <div style={{
                    position: 'absolute',
                    left: 0,
                    top: '20%',
                    bottom: '20%',
                    width: 3.5,
                    background: 'var(--green-deep)',
                    borderRadius: '0 4px 4px 0'
                  }} />
                )}
                <span style={{
                  fontSize: 16,
                  fontWeight: 700,
                  color: isActive ? 'var(--green-deep)' : 'var(--charcoal)',
                  fontFamily: 'var(--font-title)',
                  transition: 'color 0.3s ease'
                }}>
                  {t.name}
                </span>
                <span className="mono" style={{
                  fontSize: 10,
                  letterSpacing: '0.04em',
                  color: 'var(--muted)'
                }}>
                  {t.tx}
                </span>
              </button>
            );
          })}
        </div>

        {/* Right Column: Active Testimonial Box */}
        <div style={{
          background: 'var(--white)',
          border: '1px solid var(--divider)',
          borderRadius: 24,
          padding: '48px 56px',
          boxShadow: '0 20px 40px rgba(17,17,21,0.04)',
          position: 'relative',
          minHeight: 380,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          overflow: 'hidden'
        }}>
          <div key={activeIndex} style={{ display: 'contents' }}>
            {/* Faint Background Quote Mark */}
            <div className="t-animate-quote" style={{
              position: 'absolute',
              right: 40,
              top: -10,
              fontSize: 180,
              fontFamily: 'Georgia, serif',
              color: 'rgba(0, 195, 137, 0.05)',
              lineHeight: 1,
              pointerEvents: 'none',
              userSelect: 'none',
              fontWeight: 'bold',
              zIndex: 0
            }}>
              ”
            </div>

            {/* Content box */}
            <div style={{
              display: 'flex',
              flexDirection: 'column',
              gap: 20,
              position: 'relative',
              zIndex: 1
            }}>
              {/* Main Highlight Quote */}
              <h3 className="serif t-animate-title" style={{
                fontSize: 'clamp(22px, 2.8vw, 32px)',
                fontWeight: 400,
                fontStyle: 'italic',
                lineHeight: 1.4,
                color: 'var(--charcoal)',
                margin: 0
              }}>
                "{activeTestimonial.q}"
              </h3>

              {/* Detailed Feedback Review Text */}
              <p className="t-animate-body" style={{
                fontSize: 15.5,
                lineHeight: 1.7,
                color: 'var(--muted)',
                margin: 0,
                maxWidth: '92%'
              }}>
                {activeTestimonial.detail}
              </p>

              {/* Watch Video button (conditionally rendered) */}
              {activeTestimonial.video && (
                <div style={{ 
                  display: 'inline-flex', 
                  alignItems: 'center', 
                  gap: 12, 
                  background: 'var(--ivory)', 
                  padding: '10px 18px', 
                  borderRadius: 12,
                  border: '1px solid var(--divider)',
                  alignSelf: 'flex-start',
                  cursor: 'pointer',
                  marginTop: 8
                }}
                  className="t-video-btn t-animate-video"
                >
                  <span style={{ 
                    width: 28, 
                    height: 28, 
                    borderRadius: 999, 
                    background: 'var(--green-deep)', 
                    display: 'inline-flex', 
                    alignItems: 'center', 
                    justifyContent: 'center' 
                  }}>
                    <span style={{ 
                      width: 0, 
                      height: 0, 
                      borderLeft: '8px solid #fff', 
                      borderTop: '5px solid transparent', 
                      borderBottom: '5px solid transparent', 
                      marginLeft: 2 
                    }} />
                  </span>
                  <span className="mono" style={{ fontSize: 10.5, fontWeight: 700, color: 'var(--charcoal)' }}>
                    Watch video story · 1:24
                  </span>
                </div>
              )}
            </div>

            {/* Dotted border separator */}
            <div className="t-animate-footer" style={{
              borderTop: '1px dashed var(--divider)',
              marginTop: 40,
              paddingTop: 24,
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: 16,
              position: 'relative',
              zIndex: 1
            }}>
              {/* Patient Info */}
              <div>
                <div style={{
                  fontSize: 16,
                  fontWeight: 700,
                  fontFamily: 'var(--font-title)',
                  color: 'var(--charcoal)'
                }}>
                  {activeTestimonial.name}
                </div>
                <div className="mono" style={{
                  fontSize: 10.5,
                  color: 'var(--muted)',
                  marginTop: 2
                }}>
                  Verified Patient · {activeTestimonial.tx}
                </div>
              </div>

              {/* 5 Rating Stars */}
              <div style={{ display: 'flex', gap: 4 }}>
                {Array.from({ length: activeTestimonial.rating }).map((_, i) => (
                  <SmileArc key={i} size={15} stroke={2.5} color="var(--green-deep)" />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .stories-grid {
          display: grid;
          grid-template-columns: 320px 1fr;
          gap: 48px;
          align-items: start;
        }
        .patient-name-stack {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }
        .patient-name-card:hover:not(.active) {
          opacity: 1 !important;
          background: rgba(255, 255, 255, 0.4) !important;
          border-color: rgba(0, 195, 137, 0.3) !important;
          transform: translateY(-2px) !important;
        }
        .t-video-btn {
          transition: all 0.3s ease;
        }
        .t-video-btn:hover {
          background: var(--white) !important;
          box-shadow: 0 4px 12px rgba(17,17,21,0.04);
          transform: translateY(-1px);
        }
        
        @keyframes testimonialSlideIn {
          0% {
            opacity: 0;
            transform: translateY(20px);
            filter: blur(6px);
          }
          100% {
            opacity: 1;
            transform: translateY(0);
            filter: blur(0);
          }
        }
        
        @keyframes quoteScaleIn {
          0% {
            opacity: 0;
            transform: scale(0.6) rotate(-15deg);
          }
          100% {
            opacity: 1;
            transform: scale(1) rotate(0deg);
          }
        }

        .t-animate-title {
          animation: testimonialSlideIn 0.32s cubic-bezier(0.16, 1, 0.3, 1) both;
          animation-delay: 0s;
        }
        .t-animate-body {
          animation: testimonialSlideIn 0.32s cubic-bezier(0.16, 1, 0.3, 1) both;
          animation-delay: 0.02s;
        }
        .t-animate-video {
          animation: testimonialSlideIn 0.32s cubic-bezier(0.16, 1, 0.3, 1) both;
          animation-delay: 0.04s;
        }
        .t-animate-footer {
          animation: testimonialSlideIn 0.32s cubic-bezier(0.16, 1, 0.3, 1) both;
          animation-delay: 0.06s;
        }
        .t-animate-quote {
          animation: quoteScaleIn 0.38s cubic-bezier(0.16, 1, 0.3, 1) both;
          animation-delay: 0.01s;
        }

        @media (max-width: 960px) {
          .stories-grid {
            grid-template-columns: 260px 1fr;
            gap: 28px;
          }
        }

        @media (max-width: 760px) {
          .stories-grid {
            grid-template-columns: 1fr;
            gap: 32px;
          }
          .patient-name-stack {
            flex-direction: row;
            overflow-x: auto;
            padding-bottom: 12px;
            scroll-snap-type: x mandatory;
            -webkit-overflow-scrolling: touch;
          }
          .patient-name-card {
            flex-shrink: 0;
            width: 200px !important;
            transform: none !important;
            scroll-snap-align: start;
          }
          .patient-name-card.active {
            transform: scale(1.02) !important;
          }
        }
      `}</style>
    </section>
  );
};

const Journey = () => {
  const steps = [
    { t: 'Book your consultation', d: 'Free 30-minute smile assessment with the doctor, not a salesperson.', tf: 'Day 0' },
    { t: 'Digital smile design', d: 'See your new smile as a 3D preview before any treatment begins.', tf: 'Day 1–3' },
    { t: 'Personalized plan', d: 'Transparent pricing in writing. EMI options. No surprises.', tf: 'Day 3–7' },
    { t: 'The transformation', d: 'Comfortable, paced visits in the studio. Always with Dr. Bhavin.', tf: '2 weeks – 6 months' },
    { t: 'Lifelong aftercare', d: 'Annual reviews, free polishing, and a lifetime guarantee on veneers and implants.', tf: 'Forever' },
  ];
  return (
    <section style={{ 
      background: 'linear-gradient(180deg, var(--sand) 0%, var(--ivory) 100%)', 
      borderBottom: '1px solid var(--divider)',
      position: 'relative',
      overflow: 'hidden',
      padding: '120px 6vw',
      backgroundImage: `
        radial-gradient(at 0% 0%, rgba(0, 195, 137, 0.04) 0px, transparent 40%),
        radial-gradient(at 100% 100%, rgba(0, 195, 137, 0.03) 0px, transparent 40%),
        linear-gradient(rgba(17, 17, 21, 0.025) 1px, transparent 1px), 
        linear-gradient(90deg, rgba(17, 17, 21, 0.025) 1px, transparent 1px)
      `,
      backgroundSize: '100% 100%, 100% 100%, 32px 32px, 32px 32px'
    }}>
      {/* Background Soft Blurs */}
      <div style={{
        position: 'absolute', top: '40%', left: '50%', transform: 'translate(-50%, -50%)',
        width: 500, height: 500, borderRadius: '50%',
        background: 'rgba(0, 195, 137, 0.02)', filter: 'blur(100px)',
        pointerEvents: 'none', zIndex: 0
      }} />

      <Reveal>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: 10, background: 'rgba(0, 195, 137, 0.06)', padding: '6px 14px', borderRadius: 99, border: '1px solid rgba(0, 195, 137, 0.15)', marginBottom: 24, position: 'relative', zIndex: 1 }}>
          <SmileArc size={20} color="var(--green-deep)" />
          <span className="mono" style={{ fontSize: 9.5, fontWeight: 700, letterSpacing: '0.08em', color: 'var(--green-deep)' }}>
            07 · THE JOURNEY
          </span>
        </div>
        <h2 style={{ fontSize: 'clamp(32px, 4vw, 48px)', fontFamily: 'var(--font-title)', fontWeight: 500, color: 'var(--charcoal)', lineHeight: 1.15, position: 'relative', zIndex: 1 }}>
          How a smile <em style={{ fontStyle: 'italic', color: 'var(--green-deep)' }}>begins.</em>
        </h2>
      </Reveal>

      <div className="journey" style={{ marginTop: 72, position: 'relative', maxWidth: 920, marginLeft: 'auto', marginRight: 'auto', zIndex: 1 }}>
        <Reveal style={{ position: 'absolute', top: 0, bottom: 0, left: '50%', transform: 'translateX(-50%)', zIndex: 0, width: 1.5, height: '100%' }}>
          <div className="j-spine" style={{ position: 'absolute', top: 0, bottom: 0, left: 0, transform: 'none' }} />
        </Reveal>
        {steps.map((s, i) => (
          <Reveal key={s.t} delay={i * 100}>
            <div className="j-step" data-side={i % 2 === 0 ? 'left' : 'right'}>
              <div className="j-node">
                <SmileArc size={24} stroke={2.5} color="var(--green)" />
              </div>
              <div className="j-card">
                <span className="mono" style={{ fontSize: 10, letterSpacing: '0.16em', textTransform: 'uppercase', color: 'var(--green-deep)', fontWeight: 700 }}>Step 0{i + 1} · {s.tf}</span>
                <h3 style={{ fontSize: 20, marginTop: 8, marginBottom: 8, fontWeight: 700, letterSpacing: '-0.01em', fontFamily: 'var(--font-title)', color: 'var(--charcoal)' }}>{s.t}</h3>
                <p style={{ color: 'var(--muted)', fontSize: 14, lineHeight: 1.5, margin: 0 }}>{s.d}</p>
              </div>
            </div>
          </Reveal>
        ))}
      </div>

      <style>{`
        /* Disable default scroll reveal translation on journey wrappers */
        .journey > .reveal {
          opacity: 1 !important;
          transform: none !important;
          transition: none !important;
        }
        .journey > .reveal:first-child {
          position: absolute;
          top: 0;
          bottom: 0;
          left: 50%;
          transform: translateX(-50%);
          width: 1.5px;
          height: 100%;
        }

        .j-spine {
          width: 1.5px;
          height: 0%;
          background: linear-gradient(180deg, transparent, var(--green) 8%, var(--green) 92%, transparent);
          opacity: 0.5;
          transition: height 1.6s cubic-bezier(0.16, 1, 0.3, 1) 0.1s;
        }
        .journey .reveal.in .j-spine {
          height: 100%;
        }

        .j-step {
          display: grid; grid-template-columns: 1fr 60px 1fr; align-items: center;
          margin-bottom: 48px; position: relative;
          cursor: pointer;
        }
        .j-step .j-card {
          background: rgba(255, 255, 255, 0.7);
          backdrop-filter: blur(8px);
          -webkit-backdrop-filter: blur(8px);
          border: 1px solid rgba(17, 17, 21, 0.06);
          border-radius: 20px;
          padding: 24px 28px;
          box-shadow: 0 4px 12px rgba(17, 17, 21, 0.01);
          
          /* Entrance state default */
          opacity: 0;
          transition: all 0.8s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .j-step[data-side="left"] .j-card { 
          grid-column: 1; 
          margin-right: 32px; 
          transform: translateX(-40px);
        }
        .j-step[data-side="right"] .j-card { 
          grid-column: 3; 
          margin-left: 32px; 
          transform: translateX(40px);
        }

        .j-node {
          grid-column: 2; width: 60px; height: 60px; border-radius: 999px; background: var(--white);
          display: flex; align-items: center; justify-content: center;
          border: 1.5px solid rgba(0, 195, 137, 0.3); margin: 0 auto;
          box-shadow: 0 0 0 8px var(--sand);
          position: relative; z-index: 1;
          
          /* Entrance state default */
          transform: scale(0);
          opacity: 0;
          transition: all 0.6s cubic-bezier(0.34, 1.56, 0.64, 1) 0.1s;
        }
        .j-node svg {
          transition: all 0.5s cubic-bezier(0.16, 1, 0.3, 1);
        }

        /* Revealed scroll states */
        .journey .reveal.in .j-node {
          transform: scale(1);
          opacity: 1;
        }
        .journey .reveal.in .j-card {
          transform: translateX(0);
          opacity: 1;
        }

        /* Hover effects when hovering over the step block */
        .j-step:hover .j-card {
          background: var(--white);
          border-color: var(--green-deep);
          box-shadow: 0 20px 40px rgba(17, 17, 21, 0.05);
        }
        .j-step[data-side="left"]:hover .j-card {
          transform: translateX(-6px) translateY(-2px);
        }
        .j-step[data-side="right"]:hover .j-card {
          transform: translateX(6px) translateY(-2px);
        }
        .j-step:hover .j-node {
          transform: scale(1.15);
          border-color: var(--green-deep);
          background: var(--white);
          box-shadow: 0 0 0 10px rgba(0, 195, 137, 0.12);
        }
        .j-step:hover .j-node svg {
          transform: rotate(15deg) scale(1.1);
          color: var(--green-deep) !important;
        }

        @media (max-width: 720px) {
          .journey > .reveal:first-child {
            left: 30px !important;
            transform: translateX(-50%) !important;
          }
          .j-step { grid-template-columns: 60px 1fr; margin-bottom: 32px; }
          .j-step .j-node { grid-column: 1; }
          .j-step[data-side="left"] .j-card,
          .j-step[data-side="right"] .j-card {
            grid-column: 2 !important;
            margin: 0 0 0 16px !important;
            padding: 20px 24px !important;
            transform: translateX(30px) !important; /* Slide in from right on mobile */
          }
          .journey .reveal.in .j-card {
            transform: translateX(0) !important;
          }
          .j-step[data-side="left"]:hover .j-card,
          .j-step[data-side="right"]:hover .j-card {
            transform: translateY(-2px) !important;
          }
        }
      `}</style>
    </section>
  );
};

Object.assign(window, { Doctor, Technology, Testimonials, Journey });
