/* Treatments + Smile Gallery (Before/After) */

const TREATMENTS = [
  { name: 'Smile Makeover & Veneers', tag: 'Crafted, layered, indistinguishable from natural enamel.', span: 'tall', image: 'assets/perfect_veneers.png' },
  { name: 'Biomimetic Dentistry', tag: 'Preserve what nature gave you. Restore the rest.', span: '', image: 'assets/checkup.png' },
  { name: 'Invisible Aligners', tag: 'Clear, comfortable, quietly transformative.', span: '', image: 'assets/aligners.png' },
  { name: 'Dental Implants', tag: 'Brand new teeth. Built to outlast the rest of you.', span: 'wide', image: 'assets/dental_implant.png' },
  { name: 'Teeth Whitening', tag: 'Eight shades brighter, in a single afternoon.', span: '', image: 'assets/teeth_whitening.png' },
  { name: 'Full Mouth Rehabilitation', tag: 'When everything needs to change. Considered, sequenced, beautiful.', span: 'tall', image: 'assets/studio_interior_v3.png' },
  { name: 'Pediatric Dentistry', tag: 'A first visit they will actually remember fondly.', span: '', image: 'assets/pediatric_dentistry.png' },
  { name: 'Root Canal & Restorative', tag: 'The procedure no one looks forward to. Re-engineered.', span: 'wide', image: 'assets/checkup.png' },
];

const Treatments = () => {
  return (
    <section id="treatments" style={{ background: 'var(--ivory)', borderBottom: '1px solid var(--divider)', padding: '120px 6vw' }}>
      <div className="t-split-container">
        
        {/* Left Sticky Column */}
        <div className="t-left-col">
          <div className="t-left-sticky">
            <div>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: 10, background: 'rgba(0, 195, 137, 0.06)', padding: '6px 14px', borderRadius: 99, border: '1px solid rgba(0, 195, 137, 0.15)', marginBottom: 24 }}>
                <SmileArc size={20} color="var(--green-deep)" />
                <span className="mono" style={{ fontSize: 9.5, fontWeight: 700, letterSpacing: '0.08em', color: 'var(--green-deep)', textTransform: 'uppercase' }}>
                  02 · TREATMENTS
                </span>
              </div>
              <h2 className="serif" style={{ marginTop: 24, fontSize: 'clamp(36px, 4vw, 52px)', lineHeight: 1.1, textTransform: 'uppercase', color: 'var(--charcoal)', fontWeight: 500 }}>
                Explore our <br />
                services, make <br />
                your smile <em style={{ fontStyle: 'italic', color: 'var(--green-deep)' }}>shine.</em>
              </h2>
            </div>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: 20, marginTop: 40, alignItems: 'flex-start' }}>
              <p style={{ maxWidth: 340, color: 'var(--muted)', fontSize: 14, lineHeight: 1.6 }}>
                Each treatment is an editorial decision. We design for your face, your bite, and the way you laugh with biomimetic precision.
              </p>
              
              <div style={{ display: 'flex', gap: 12, marginTop: 10 }}>
                <a href="#contact" className="btn-primary">
                  Book Consultation
                  <SmileArc size={16} stroke={2.5} color="#fff" />
                </a>
                <a href="#doctor" className="btn-ghost">
                  Meet the Team
                </a>
              </div>
            </div>
            
            {/* Bottom branding detail */}
            <div style={{ marginTop: 60, display: 'flex', alignItems: 'center', gap: 12 }} className="t-left-footer">
              <div style={{ width: 32, height: 32, borderRadius: '50%', border: '1px solid var(--divider)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <SmileArc size={16} stroke={2} color="var(--green)" />
              </div>
              <span className="mono" style={{ fontSize: 9, color: 'var(--muted)', letterSpacing: '0.08em', textTransform: 'uppercase', fontWeight: 600 }}>
                Best Studio of 2026
              </span>
            </div>
          </div>
        </div>

        {/* Right Bento Grid Column */}
        <div className="t-right-col">
          <div className="t-grid">
            {TREATMENTS.map((t, i) => (
              <Reveal key={t.name} delay={(i % 2) * 80} className={`t-card t-${t.span || 'standard'}`}>
                <div className="t-card-inner">
                  <img src={t.image} alt={t.name} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.6s cubic-bezier(0.16, 1, 0.3, 1)' }} className="t-card-img" />
                  <div className="t-veil" />
                  <div className="t-meta">
                    <span className="mono" style={{ fontSize: 9, letterSpacing: '0.05em', color: 'rgba(255,255,255,0.7)', textTransform: 'uppercase', fontWeight: 700 }}>Service {String(i + 1).padStart(2, '0')}</span>
                    <h3 style={{ fontSize: 20, color: '#fff', fontWeight: 600, letterSpacing: '-0.01em', marginTop: 4, fontFamily: 'var(--font-title)' }}>{t.name}</h3>
                    <p style={{ color: 'rgba(255,255,255,.85)', fontSize: 13, marginTop: 6, lineHeight: 1.4, opacity: 0, maxHeight: 0, overflow: 'hidden', transition: 'all 0.4s ease' }} className="t-desc">{t.tag}</p>
                    <span className="t-learn">
                      Learn more
                      <SmileArc size={16} stroke={2.5} color="#fff" style={{ transform: 'rotate(-45deg)', transition: 'transform 0.3s ease' }} className="arrow-arc" />
                    </span>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

      </div>

      <style>{`
        .t-split-container {
          display: grid;
          grid-template-columns: 1fr 1.25fr;
          gap: 80px;
          position: relative;
        }
        .t-left-col {
          position: relative;
        }
        .t-left-sticky {
          position: sticky;
          top: 140px;
          height: calc(100vh - 200px);
          display: flex;
          flex-direction: column;
          justify-content: space-between;
        }
        .t-right-col {
          position: relative;
        }
        .t-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          grid-auto-rows: 240px;
          gap: 20px;
        }
        .t-card { position: relative; }
        .t-card.t-tall { grid-row: span 2; }
        .t-card.t-wide { grid-column: span 2; }
        .t-card-inner {
          position: absolute; inset: 0; border-radius: 18px; overflow: hidden;
          cursor: pointer;
          border: 1px solid var(--divider);
          transition: border-color 0.3s ease;
        }
        .t-veil {
          position: absolute; inset: 0;
          background: linear-gradient(180deg, rgba(17,17,21,0) 40%, rgba(17,17,21,.85) 100%);
          transition: background .4s cubic-bezier(0.16, 1, 0.3, 1);
          z-index: 1;
        }
        .t-card-inner:hover {
          border-color: var(--green);
        }
        .t-card-inner:hover .t-card-img {
          transform: scale(1.05);
        }
        .t-card-inner:hover .t-veil {
          background: linear-gradient(180deg, rgba(0,195,137,0.1) 0%, rgba(17,17,21,.9) 100%);
        }
        .t-meta {
          position: absolute; left: 24px; right: 24px; bottom: 24px; z-index: 2;
          color: #fff;
          display: flex;
          flex-direction: column;
        }
        .t-learn {
          display: inline-flex; align-items: center; gap: 8px;
          margin-top: 14px; font-size: 12px; font-weight: 600;
          opacity: 0.8;
          color: var(--green);
          font-family: var(--font-body);
          transition: all 0.3s ease;
        }
        .t-card-inner:hover .t-desc {
          opacity: 1;
          max-height: 80px;
          margin-bottom: 4px;
        }
        .t-card-inner:hover .t-learn {
          color: #fff;
          opacity: 1;
        }
        .t-card-inner:hover .arrow-arc {
          transform: rotate(0deg) !important;
        }
        
        /* Bento animations while scrolling */
        .t-card {
          transform: translateY(40px);
          opacity: 0;
          transition: transform 0.85s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.85s ease;
        }
        .t-card.reveal.in {
          transform: translateY(0);
          opacity: 1;
        }

        @media (max-width: 960px) {
          .t-split-container {
            grid-template-columns: 1fr !important;
            gap: 48px !important;
          }
          .t-left-sticky {
            position: relative !important;
            top: 0 !important;
            height: auto !important;
            gap: 24px !important;
          }
          .t-left-footer {
            display: none !important;
          }
        }
        @media (max-width: 560px) {
          .t-grid {
            grid-template-columns: 1fr !important;
            grid-auto-rows: 220px !important;
          }
          .t-card.t-wide, .t-card.t-tall {
            grid-column: span 1 !important;
            grid-row: span 1 !important;
          }
        }
      `}</style>
    </section>
  );
};

/* ===== Before / After Slider ===== */
const BeforeAfter = ({ height = 560, beforeLabel = 'BEFORE', afterLabel = 'AFTER', dragOnly = false }) => {
  const [pos, setPos] = React.useState(50);
  const [dragging, setDragging] = React.useState(false);
  const ref = React.useRef(null);

  const handleMove = (clientX) => {
    if (!ref.current) return;
    const r = ref.current.getBoundingClientRect();
    const p = Math.max(0, Math.min(100, ((clientX - r.left) / r.width) * 100));
    setPos(p);
  };
  React.useEffect(() => {
    if (!dragging) return;
    const onMove = (e) => handleMove(e.touches ? e.touches[0].clientX : e.clientX);
    const onUp = () => setDragging(false);
    window.addEventListener('mousemove', onMove);
    window.addEventListener('mouseup', onUp);
    window.addEventListener('touchmove', onMove);
    window.addEventListener('touchend', onUp);
    return () => {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseup', onUp);
      window.removeEventListener('touchmove', onMove);
      window.removeEventListener('touchend', onUp);
    };
  }, [dragging]);

  return (
    <div
      ref={ref}
      className="ba-slider"
      style={{ position: 'relative', width: '100%', height, borderRadius: 8, overflow: 'hidden', cursor: 'ew-resize', userSelect: 'none', background: 'var(--charcoal)' }}
      onMouseDown={(e) => { setDragging(true); handleMove(e.clientX); }}
      onTouchStart={(e) => { setDragging(true); handleMove(e.touches[0].clientX); }}
    >
      <img src="assets/perfect_veneers.png" alt={`${afterLabel}`} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }} />
      <div style={{ position: 'absolute', inset: 0, clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
        <img src="assets/perfect_veneers.png" alt={`${beforeLabel}`} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', filter: 'grayscale(20%) sepia(25%) brightness(85%) contrast(90%)' }} />
      </div>

      {/* labels */}
      <div className="ba-tag" style={{ left: 20, top: 20 }}>{beforeLabel}</div>
      <div className="ba-tag" style={{ right: 20, top: 20 }}>{afterLabel}</div>

      {/* divider line */}
      <div style={{
        position: 'absolute', top: 0, bottom: 0, left: `${pos}%`,
        width: 2, background: '#fff', transform: 'translateX(-1px)', pointerEvents: 'none',
        boxShadow: '0 0 0 1px rgba(0,195,137,.4)',
      }} />

      {/* handle — smile arc */}
      <div
        className="ba-handle"
        style={{ left: `${pos}%` }}
        onMouseDown={(e) => { e.stopPropagation(); setDragging(true); }}
        onTouchStart={(e) => { e.stopPropagation(); setDragging(true); }}
      >
        <SmileArc size={28} stroke={3} color="var(--green-deep)" />
        <SmileArc size={28} stroke={3} color="var(--green-deep)" style={{ transform: 'rotate(180deg)' }} />
      </div>

      <style>{`
        .ba-tag {
          position: absolute; padding: 6px 12px; border-radius: 999px;
          background: rgba(255,255,255,.92); color: var(--charcoal);
          font-family: 'JetBrains Mono', monospace; font-size: 10px; letter-spacing: 0.18em;
          backdrop-filter: blur(6px);
        }
        .ba-handle {
          position: absolute; top: 50%; transform: translate(-50%, -50%);
          width: 64px; height: 64px; border-radius: 999px; background: #fff;
          display: flex; flex-direction: column; align-items: center; justify-content: center;
          gap: 2px; box-shadow: 0 12px 30px -8px rgba(0,0,0,.25); cursor: ew-resize;
        }
      `}</style>
    </div>
  );
};

/* ===== Smile Gallery section ===== */
const CASES = [
  { name: 'Aanya, 28', tx: ['Veneers', 'Whitening'], dur: '3 visits · 14 days', quote: 'I stopped covering my mouth in photos. That alone was worth it.', image: 'assets/hero_portrait.png' },
  { name: 'Karthik, 41', tx: ['Implants', 'Crown'], dur: '4 visits · 4 months', quote: 'I forgot what eating an apple felt like. Now I remember.', image: 'assets/dental_implant.png' },
  { name: 'Meera, 34', tx: ['Aligners'], dur: '14 trays · 8 months', quote: 'Nobody at work noticed I was straightening my teeth. That was the point.', image: 'assets/aligners.png' },
  { name: 'Rohan, 52', tx: ['Full Mouth Rehab'], dur: '11 visits · 6 months', quote: 'I came in for one tooth. I left with a face I recognized again.', image: 'assets/checkup.png' },
  { name: 'Priya, 26', tx: ['Veneers'], dur: '2 visits · 9 days', quote: 'They asked what I wanted. Then they actually listened.', image: 'assets/perfect_veneers.png' },
  { name: 'Devansh, 30', tx: ['Whitening', 'Bonding'], dur: '2 visits · 5 days', quote: 'Subtle is the right word. My mother still hasn’t figured out what changed.', image: 'assets/teeth_whitening.png' },
];

const SmileGallery = () => {
  const [filter, setFilter] = React.useState('All');
  const [counter, setCounter] = React.useState(0);
  const counterRef = React.useRef(null);
  const filters = ['All', 'Veneers', 'Implants', 'Aligners', 'Full Mouth', 'Whitening'];

  // Initialize shuffled cases once on component load to avoid reshuffling on filter changes
  const [shuffledCases] = React.useState(() => {
    const arr = [...CASES];
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  });

  React.useEffect(() => {
    if (!counterRef.current) return;
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          let n = 0;
          const id = setInterval(() => {
            n += 4;
            if (n >= 200) { n = 200; clearInterval(id); }
            setCounter(n);
          }, 16);
          io.disconnect();
        }
      });
    }, { threshold: 0.4 });
    io.observe(counterRef.current);
    return () => io.disconnect();
  }, []);

  const filtered = shuffledCases.filter((c) => filter === 'All' || c.tx.some((t) => t.toLowerCase().includes(filter.toLowerCase())));

  // Dynamically assign Bento spans for all tabs based on active count and current filter
  const getBentoSpan = (index, total, currentFilter) => {
    if (total === 6) {
      const spans = ['standard', 'wide', 'wide', 'standard', 'standard', 'wide'];
      return spans[index] || 'standard';
    }
    if (total === 2) {
      if (currentFilter.toLowerCase().includes('veneer')) {
        return index === 0 ? 'wide' : 'standard';
      } else {
        return index === 0 ? 'standard' : 'wide';
      }
    }
    if (total === 1) {
      return 'wide';
    }
    return 'standard';
  };

  return (
    <section id="gallery" style={{ background: 'var(--sand)', borderBottom: '1px solid var(--divider)' }}>
      <Reveal>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: 10, background: 'rgba(0, 195, 137, 0.06)', padding: '6px 14px', borderRadius: 99, border: '1px solid rgba(0, 195, 137, 0.15)', marginBottom: 24 }}>
          <SmileArc size={20} color="var(--green-deep)" />
          <span className="mono" style={{ fontSize: 9.5, fontWeight: 700, letterSpacing: '0.08em', color: 'var(--green-deep)', textTransform: 'uppercase' }}>
            03 · SMILE GALLERY
          </span>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginTop: 18, flexWrap: 'wrap', gap: 20 }}>
          <h2 style={{ maxWidth: 800 }}>Real patients.<br />Real <em style={{ fontStyle: 'italic', color: 'var(--green-deep)' }}>transformations.</em></h2>
          <div ref={counterRef} style={{ textAlign: 'right' }}>
            <div style={{ fontSize: 56, color: 'var(--green-deep)', lineHeight: 1, fontWeight: 800, fontFamily: 'var(--font-title)' }}>{counter}+</div>
            <div style={{ fontSize: 12, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--muted)', marginTop: 6, fontWeight: 600 }}>Smiles delivered</div>
          </div>
        </div>
      </Reveal>

      <Reveal delay={120}>
        <div style={{ marginTop: 48 }}>
          <BeforeAfter height={'min(72vh, 620px)'} />
          <p className="mono" style={{ fontSize: 11, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--muted)', marginTop: 14, textAlign: 'center' }}>
            ← Drag to reveal · Featured case: Aanya · Porcelain veneers + whitening
          </p>
        </div>
      </Reveal>

      {/* Filter chips */}
      <Reveal delay={80}>
        <div style={{ marginTop: 80, display: 'flex', gap: 10, flexWrap: 'wrap', justifyContent: 'center' }}>
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className="chip"
              data-active={filter === f}
            >
              {f}
            </button>
          ))}
        </div>
      </Reveal>

      {/* Case study grid */}
      <div className="case-grid" style={{ marginTop: 40 }}>
        {filtered.map((c, i) => {
          const span = getBentoSpan(i, filtered.length, filter);
          return (
            <Reveal key={c.name} delay={(i % 3) * 80}>
              <article className={`case-card case-${span}`}>
                <div className="case-image-wrap">
                  <img src={c.image} alt={c.name} />
                </div>
                <div className="case-content-wrap">
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 14 }}>
                    <h3 style={{ fontSize: 20, fontWeight: 700, letterSpacing: '-0.02em' }}>{c.name}</h3>
                    <span className="mono" style={{ fontSize: 10, letterSpacing: '0.14em', color: 'var(--muted)' }}>{c.dur}</span>
                  </div>
                  <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: 14 }}>
                    {c.tx.map((t) => (
                      <span key={t} style={{
                        fontSize: 10, padding: '4px 10px', borderRadius: 999,
                        background: 'rgba(0,195,137,.08)', color: 'var(--green-deep)',
                        fontWeight: 600, letterSpacing: '0.04em', border: '1px solid rgba(0,195,137,.15)'
                      }}>{t}</span>
                    ))}
                  </div>
                  <p className="serif" style={{ fontSize: 15, fontStyle: 'italic', color: 'var(--charcoal)', lineHeight: 1.55 }}>
                    "{c.quote}"
                  </p>
                  <a href="#" className="case-link">
                    Read full story
                    <SmileArc size={16} stroke={2.5} color="var(--green-deep)" style={{ transition: 'transform 0.3s ease' }} className="arrow-arc" />
                  </a>
                </div>
              </article>
            </Reveal>
          );
        })}
      </div>

      <style>{`
        .chip {
          padding: 8px 18px; border-radius: 999px;
          border: 1px solid var(--divider); background: var(--white);
          font-size: 13px; font-weight: 600; color: var(--charcoal);
          transition: all .25s ease;
        }
        .chip:hover { border-color: var(--charcoal); }
        .chip[data-active="true"] { background: var(--charcoal); color: var(--white); border-color: var(--charcoal); }
        
        .case-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          grid-auto-rows: auto;
          gap: 24px;
        }
        
        .case-card {
          display: flex;
          flex-direction: column;
          background: var(--white);
          border-radius: 8px;
          overflow: hidden;
          transition: transform .35s cubic-bezier(0.16, 1, 0.3, 1), box-shadow .35s cubic-bezier(0.16, 1, 0.3, 1), border-color .35s ease;
          border: 1px solid var(--divider);
          height: 100%;
        }
        .case-card:hover {
          transform: translateY(-6px);
          box-shadow: 0 24px 48px rgba(17,17,21,.08);
          border-color: var(--green);
        }
        
        .case-image-wrap {
          position: relative;
          width: 100%;
          aspect-ratio: 4/3;
          overflow: hidden;
          flex-shrink: 0;
        }
        .case-image-wrap img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.6s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .case-card:hover .case-image-wrap img {
          transform: scale(1.04);
        }
        
        .case-content-wrap {
          padding: 24px;
          display: flex;
          flex-direction: column;
          flex-grow: 1;
        }
        
        .case-link {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          margin-top: auto;
          padding-top: 18px;
          font-size: 13px;
          font-weight: 600;
          color: var(--green-deep);
        }
        .case-link .arrow-arc {
          transform: rotate(-45deg);
        }
        .case-link:hover .arrow-arc {
          transform: rotate(0deg);
        }
        
        /* Desktop Bento Layout (min-width: 961px) */
        @media (min-width: 961px) {
          .case-card.case-wide {
            grid-column: span 2;
            flex-direction: row;
          }
          .case-card.case-wide .case-image-wrap {
            width: 48%;
            aspect-ratio: auto;
            height: 100%;
          }
          .case-card.case-wide .case-content-wrap {
            width: 52%;
            justify-content: center;
          }
          .case-card.case-tall {
            grid-row: span 2;
          }
          .case-card.case-tall .case-image-wrap {
            flex-grow: 1;
            aspect-ratio: auto;
            height: 0;
            min-height: 260px;
          }
        }
        
        @media (max-width: 960px) {
          .case-grid {
            grid-template-columns: repeat(2, 1fr) !important;
          }
          .case-card.case-wide {
            grid-column: span 1 !important;
            flex-direction: column !important;
          }
          .case-card.case-wide .case-image-wrap {
            width: 100% !important;
            aspect-ratio: 4/3 !important;
            height: auto !important;
          }
          .case-card.case-wide .case-content-wrap {
            width: 100% !important;
          }
          .case-card.case-tall {
            grid-row: span 1 !important;
          }
          .case-card.case-tall .case-image-wrap {
            flex-grow: 0 !important;
            height: auto !important;
            aspect-ratio: 4/3 !important;
          }
        }
        
        @media (max-width: 600px) {
          .case-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
};

Object.assign(window, { Treatments, SmileGallery, BeforeAfter });
