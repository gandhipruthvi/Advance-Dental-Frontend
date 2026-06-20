/* Nav + Hero + Value Strip */

const CalendarIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ transform: 'translateY(-1px)' }}>
    <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
    <line x1="16" y1="2" x2="16" y2="6"></line>
    <line x1="8" y1="2" x2="8" y2="6"></line>
    <line x1="3" y1="10" x2="21" y2="10"></line>
  </svg>
);

const Nav = () => {
  const [scrolled, setScrolled] = React.useState(false);
  const [mobileOpen, setMobileOpen] = React.useState(false);

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const links = ['Treatments', 'Smile Gallery', 'About Dr. Bhavin', 'Technology', 'Stories', 'Contact'];
  const hrefs = ['#treatments', '#gallery', '#doctor', '#technology', '#stories', '#contact'];

  return (
    <header className={scrolled ? 'scrolled' : ''} style={{
      position: 'fixed',
      top: scrolled ? 16 : 28,
      left: '50%',
      transform: 'translateX(-50%)',
      width: 'calc(100% - 8vw)',
      maxWidth: 1200,
      zIndex: 100,
      padding: scrolled ? '8px 24px' : '12px 32px',
      background: scrolled ? 'rgba(255, 255, 255, 0.88)' : 'rgba(255, 255, 255, 0.94)',
      backdropFilter: 'blur(16px)',
      WebkitBackdropFilter: 'blur(16px)',
      border: '1px solid rgba(17, 17, 21, 0.08)',
      borderRadius: 999,
      boxShadow: scrolled 
        ? '0 16px 36px -12px rgba(17, 17, 21, 0.12)' 
        : '0 8px 24px -8px rgba(17, 17, 21, 0.04)',
      transition: 'all 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
    }}>
      <a href="#top" style={{ zIndex: 101, display: 'flex', alignItems: 'center' }}>
        <Logo height="54px" />
      </a>

      <nav className="nav-center" style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
        {links.map((l, i) => (
          <a key={l} href={hrefs[i]} className="nav-link">{l}</a>
        ))}
      </nav>

      <div style={{ display: 'flex', alignItems: 'center', gap: 12, zIndex: 101 }}>
        <a href="#contact" className="btn-black nav-cta" style={{ borderRadius: 999, padding: '10px 20px', fontSize: 12.5 }}>
          <CalendarIcon />
          <span>Book Online</span>
        </a>
        <button className="hamburger" aria-label="Menu" onClick={() => setMobileOpen(true)}>
          <span /><span /><span />
        </button>
      </div>

      {mobileOpen && (
        <div className="mobile-menu" onClick={() => setMobileOpen(false)}>
          <button className="close" aria-label="Close" onClick={() => setMobileOpen(false)}>×</button>
          <SmileArc size={180} stroke={1.5} color="var(--green)" style={{ position: 'absolute', top: '12%', right: '8%', opacity: .15 }} />
          <div className="mobile-links">
            {links.map((l, i) => (
              <a key={l} href={hrefs[i]} className="serif" style={{ fontSize: 36 }}>{l}</a>
            ))}
            <a href="#contact" className="btn-black" style={{ marginTop: 20, alignSelf: 'flex-start' }}>
              <CalendarIcon />
              Book Online
            </a>
          </div>
        </div>
      )}

      <style>{`
        .nav-link {
          font-size: 13px;
          font-weight: 600;
          color: var(--charcoal);
          padding: 8px 14px;
          transition: all 0.25s ease;
          position: relative;
          text-decoration: none;
        }
        .nav-link:hover {
          color: var(--green-deep);
        }
        .nav-link::after {
          content: '';
          position: absolute;
          bottom: 2px;
          left: 50%;
          width: 0;
          height: 2px;
          background: var(--green-deep);
          transform: translateX(-50%);
          transition: width 0.25s ease;
          border-radius: 99px;
        }
        .nav-link:hover::after {
          width: 14px;
        }
        
        .hamburger {
          display: none;
          flex-direction: column;
          gap: 5px;
          padding: 8px;
          border: none;
          background: transparent;
          cursor: pointer;
        }
        .hamburger span {
          width: 20px;
          height: 2px;
          background: var(--charcoal);
          transition: all 0.2s ease;
        }
        
        .mobile-menu {
          position: fixed; inset: 0; background: var(--ivory); z-index: 200;
          display: flex; align-items: center; padding: 0 8vw;
          animation: fadeIn .3s ease;
        }
        .mobile-menu .close {
          position: absolute; top: 24px; right: 6vw; font-size: 36px; line-height: 1;
        }
        .mobile-links { display: flex; flex-direction: column; gap: 18px; }
        
        @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
        
        @media (max-width: 980px) {
          .nav-center { display: none !important; }
          .nav-cta { display: none !important; }
          .hamburger { display: flex !important; }
        }
      `}</style>
    </header>
  );
};

const HERO_CARDS = [
  { id: 0, title: 'Smile Makeover', image: 'assets/hero_portrait.png', tag: 'Biomimetic Veneers' },
  { id: 1, title: 'Dental Implants', image: 'assets/dental_implant.png', tag: '3D Planned Implants' },
  { id: 2, title: 'Clear Aligners', image: 'assets/aligners.png', tag: 'Invisible Orthodontics' }
];

const Hero = ({ headline, sub }) => {
  const [activeIndex, setActiveIndex] = React.useState(0);
  const [exitingIndex, setExitingIndex] = React.useState(null);

  React.useEffect(() => {
    const timer = setInterval(() => {
      // 1. Start exit swipe animation
      setExitingIndex(activeIndex);
      
      // 2. Rotate state after swipe finishes (350ms)
      setTimeout(() => {
        setActiveIndex((prev) => (prev + 1) % 3);
        setExitingIndex(null);
      }, 350);
    }, 3000);
    
    return () => clearInterval(timer);
  }, [activeIndex]);

  const getPosition = (cardIndex) => {
    return (cardIndex - activeIndex + 3) % 3;
  };

  const getCardStyle = (cardIndex) => {
    const isExiting = exitingIndex === cardIndex;
    const pos = getPosition(cardIndex);

    if (isExiting) {
      // Swiping out to the right and fading
      return {
        transform: 'translate3d(180px, -24px, 0) rotate(12deg) scale(0.96)',
        zIndex: 12,
        opacity: 0,
        pointerEvents: 'none',
        transition: 'transform 0.35s cubic-bezier(0.4, 0, 0.2, 1), opacity 0.35s ease'
      };
    }

    if (pos === 0) {
      // Front card
      return {
        transform: 'translate3d(0, 0, 0) rotate(-1.5deg) scale(1)',
        zIndex: 10,
        opacity: 1,
        transition: 'transform 0.45s cubic-bezier(0.34, 1.25, 0.64, 1), opacity 0.45s ease'
      };
    } else if (pos === 1) {
      // Middle card
      return {
        transform: 'translate3d(-16px, 16px, 0) rotate(-4.5deg) scale(0.96)',
        zIndex: 9,
        opacity: 0.95,
        transition: 'transform 0.45s cubic-bezier(0.34, 1.25, 0.64, 1), opacity 0.45s ease'
      };
    } else {
      // Back card
      return {
        transform: 'translate3d(-32px, 32px, 0) rotate(-7.5deg) scale(0.92)',
        zIndex: 8,
        opacity: 0.85,
        transition: 'transform 0.45s cubic-bezier(0.34, 1.25, 0.64, 1), opacity 0.45s ease'
      };
    }
  };

  // Split customized headline dynamically for background display
  const splitHeadline = (text) => {
    const cleanText = text.replace(/[.,\/#!$%\^&\*;:{}=\-_\x60~()]/g, ""); // strip punctuation
    const words = cleanText.split(' ');
    if (words.length >= 2) {
      const mid = Math.ceil(words.length / 2);
      const left = words.slice(0, mid).join(' ');
      const right = words.slice(mid).join(' ');
      return { left, right };
    }
    return { left: text, right: 'STUDIO' };
  };

  const { left, right } = splitHeadline(headline);

  return (
    <section id="top" style={{
      paddingTop: 140, paddingBottom: 40, minHeight: '100vh',
      display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
      background: 'linear-gradient(180deg, var(--white) 0%, var(--ivory) 100%)',
      borderBottom: '1px solid var(--divider)', overflow: 'hidden', position: 'relative'
    }}>
      {/* Absolute Background Split Titles */}
      <div className="background-title-container" style={{
        position: 'absolute', top: '36%', left: '6vw', right: 0, transform: 'translateY(-50%)',
        display: 'flex', flexDirection: 'column', alignItems: 'flex-start', justifyContent: 'center',
        pointerEvents: 'none', zIndex: 1, gap: 4
      }}>
        <span style={{
          fontSize: 'clamp(48px, 9vw, 125px)', fontFamily: 'var(--font-title)',
          fontWeight: 500, color: 'rgba(0,195,137,0.06)', letterSpacing: '0.02em',
          textTransform: 'uppercase', lineHeight: 0.9, textAlign: 'left'
        }}>{left}</span>
        <span style={{
          fontSize: 'clamp(48px, 9vw, 125px)', fontFamily: 'var(--font-title)',
          fontWeight: 500, color: 'rgba(0,195,137,0.06)', letterSpacing: '0.02em',
          textTransform: 'uppercase', lineHeight: 0.9, textAlign: 'left'
        }}>{right}</span>
      </div>

      {/* Main Content Grid */}
      <div className="hero-grid-content" style={{
        display: 'grid', gridTemplateColumns: '1.1fr auto 1.1fr', gap: 40,
        alignItems: 'center', flex: 1, width: '100%', position: 'relative', zIndex: 2,
        marginTop: 20, marginBottom: 20
      }}>
        {/* Left Content Column */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16, maxWidth: 300 }}>
          <Reveal>
            <div style={{
              width: 32, height: 32, borderRadius: '50%', background: 'var(--green)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              boxShadow: '0 4px 10px rgba(0,195,137,0.2)'
            }}>
              <SmileArc size={16} stroke={2.5} color="#fff" />
            </div>
          </Reveal>
          <Reveal delay={80}>
            <p style={{ fontSize: 13, lineHeight: 1.6, color: 'var(--muted)' }}>
              Ahmedabad's aesthetic smile studio. Crafting confidence one tooth at a time with biomimetic precision and editorial artistry.
            </p>
          </Reveal>
        </div>

        {/* Center Floating Card Stack Column */}
        <div style={{ position: 'relative', width: 320, height: 350, display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto' }}>
          {HERO_CARDS.map((card) => {
            const style = getCardStyle(card.id);
            return (
              <div
                key={card.id}
                style={{
                  position: 'absolute', width: 280, height: 320, borderRadius: 24,
                  background: 'var(--white)', border: '1px solid var(--divider)',
                  padding: 10, boxShadow: '0 20px 40px rgba(17,17,21,0.06)',
                  display: 'flex', flexDirection: 'column', transformOrigin: 'center bottom',
                  backfaceVisibility: 'hidden', ...style
                }}
              >
                {/* Image wrapper */}
                <div style={{ flex: 1, position: 'relative', overflow: 'hidden', borderRadius: 16 }}>
                  <img
                    src={card.image}
                    alt={card.title}
                    style={{
                      width: '100%', height: '100%', objectFit: 'cover',
                      background: 'var(--ivory)'
                    }}
                  />
                </div>
                
                {/* Content Overlay Tag */}
                <div style={{
                  position: 'absolute', bottom: 20, left: 20, right: 20,
                  background: 'rgba(255,255,255,.94)', backdropFilter: 'blur(8px)',
                  WebkitBackdropFilter: 'blur(8px)',
                  padding: '10px 14px', borderRadius: 12,
                  border: '1px solid var(--divider)', display: 'flex',
                  flexDirection: 'column', gap: 2, pointerEvents: 'none'
                }}>
                  <div style={{ fontSize: 15, fontWeight: 600, fontFamily: 'var(--font-title)', color: 'var(--charcoal)', lineHeight: 1.2 }}>{card.title}</div>
                  <div className="mono" style={{ fontSize: 9, color: 'var(--muted)', letterSpacing: '0.02em' }}>{card.tag}</div>
                </div>
              </div>
            );
          })}
          

        </div>

        {/* Right Content Column */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16, maxWidth: 300, justifySelf: 'end', alignItems: 'flex-start' }}>
          {/* Overlapping Initians Avatars */}
          <Reveal delay={160}>
            <div style={{ display: 'flex', alignItems: 'center' }}>
              {['AD', 'SM', 'KP'].map((initials, idx) => (
                <div key={idx} style={{
                  width: 32, height: 32, borderRadius: '50%',
                  background: idx % 2 === 0 ? 'var(--white)' : 'var(--sand)',
                  border: '1.5px solid var(--divider)',
                  marginLeft: idx > 0 ? -12 : 0, display: 'flex',
                  alignItems: 'center', justifyContent: 'center',
                  fontSize: 10, fontWeight: 700, color: 'var(--charcoal)',
                  fontFamily: 'var(--font-body)', position: 'relative', zIndex: 3 - idx
                }}>
                  {initials}
                </div>
              ))}
              <div style={{
                width: 32, height: 32, borderRadius: '50%',
                background: 'var(--green)', color: '#fff',
                border: '1.5px solid var(--green)', marginLeft: -12,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 12, fontWeight: 700, zIndex: 0
              }}>
                +
              </div>
            </div>
          </Reveal>
          <Reveal delay={240}>
            <p style={{ fontSize: 13, lineHeight: 1.6, color: 'var(--muted)' }}>
              Transforming 200+ smiles with biomimetic precision every single year. Trusted, verified aesthetics.
            </p>
          </Reveal>
        </div>
      </div>

      {/* Bottom Wavy Double-Card Panel */}
      <Reveal delay={320}>
        <div className="hero-bottom-panel" style={{
          display: 'flex', justifyContent: 'space-between', alignItems: 'center',
          padding: '28px 40px', width: '100%', position: 'relative', minHeight: '180px',
          borderRadius: 24, zIndex: 2
        }}>
          {/* Custom Wavy Background SVG */}
          <div className="wavy-bg-container" style={{ position: 'absolute', inset: 0, zIndex: 1, pointerEvents: 'none' }}>
            <svg viewBox="0 0 1000 200" preserveAspectRatio="none" style={{ width: '100%', height: '100%', display: 'block' }}>
              <defs>
                <linearGradient id="peachGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="rgba(228, 226, 221, 0.3)" />
                  <stop offset="100%" stopColor="rgba(228, 226, 221, 0.45)" />
                </linearGradient>
              </defs>
              <path
                d="M 0 40 C 0 18, 18 0, 40 0 L 440 0 C 460 0, 465 52, 500 52 C 535 52, 540 0, 560 0 L 960 0 C 982 0, 1000 18, 1000 40 L 1000 160 C 1000 182, 982 200, 960 200 L 40 200 C 18 200, 0 182, 0 160 Z"
                fill="url(#peachGrad)"
                stroke="var(--divider)"
                strokeWidth="1.5"
                vectorEffect="non-scaling-stroke"
              />
            </svg>
          </div>

          {/* Center Elements */}
          <div className="center-elements" style={{ position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 3 }}>
            {/* Central Brandmark Button */}
            <div style={{
              position: 'absolute', top: '-22px', left: '50%', transform: 'translateX(-50%)',
              width: 44, height: 44, borderRadius: '50%',
              background: 'var(--green)', display: 'flex', alignItems: 'center', justifyContent: 'center',
              boxShadow: '0 8px 20px rgba(0,195,137,0.3)', pointerEvents: 'auto',
              transition: 'transform 0.25s cubic-bezier(0.2, 0.8, 0.2, 1)'
            }} className="dip-center-btn">
              <SmileArc size={22} stroke={3.5} color="#fff" />
            </div>

            {/* Vertical Line */}
            <div style={{
              position: 'absolute', top: '22px', bottom: '65px', left: '50%',
              width: '1px', background: 'var(--divider)'
            }} />

            {/* Scroll indicator mouse & text */}
            <div style={{
              position: 'absolute', bottom: '16px', left: '50%', transform: 'translateX(-50%)',
              display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6
            }}>
              <div style={{
                width: 14, height: 22, borderRadius: 10, border: '1.5px solid var(--muted)',
                display: 'flex', justifyContent: 'center', padding: '3px 0'
              }}>
                <div style={{
                  width: 3, height: 5, borderRadius: 999, background: 'var(--green)',
                  animation: 'scrollDot 1.8s ease-in-out infinite'
                }} />
              </div>
              <span className="mono" style={{ fontSize: 8, color: 'var(--muted)', letterSpacing: '0.02em', fontWeight: 600 }}>
                Scroll for info
              </span>
            </div>
          </div>

          {/* Left Card: Meet our Team */}
          <div style={{
            background: 'var(--white)', borderRadius: 18, border: '1px solid var(--divider)',
            padding: '16px 20px', display: 'flex', alignItems: 'center', gap: 16, position: 'relative',
            width: '43.5%', zIndex: 5
          }} className="panel-card">
            <img src="assets/dr_bhavin.png" style={{ width: 64, height: 64, borderRadius: 12, objectFit: 'cover', objectPosition: 'center 15%', flexShrink: 0, border: '1px solid var(--divider)' }} alt="Dr. Bhavin" />
            <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
              <span className="mono" style={{ fontSize: 9, letterSpacing: '0.05em', color: 'var(--muted)', fontWeight: 700 }}>MEET OUR TEAM</span>
              <span style={{ fontSize: 16, fontWeight: 600, fontFamily: 'var(--font-title)', color: 'var(--charcoal)' }}>Dr. Bhavin Aagja</span>
              <span className="mono" style={{ fontSize: 10, color: 'var(--muted)' }}>Founder & Lead Dentist</span>
            </div>
            <div style={{
              width: 24, height: 24, borderRadius: '50%', border: '1px solid var(--divider)',
              display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
              position: 'absolute', bottom: 16, right: 16, background: 'var(--white)'
            }}>
              <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="var(--charcoal)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" style={{ transform: 'rotate(-45deg)' }}>
                <line x1="5" y1="12" x2="19" y2="12"></line>
                <polyline points="12 5 19 12 12 19"></polyline>
              </svg>
            </div>
          </div>

          {/* Right Card: About the Studio */}
          <div style={{
            background: 'var(--white)', borderRadius: 18, border: '1px solid var(--divider)',
            padding: '16px 20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 16,
            width: '43.5%', zIndex: 5, position: 'relative'
          }} className="panel-card">
            <div style={{ display: 'flex', flexDirection: 'column', gap: 2, maxWidth: '60%' }}>
              <span className="mono" style={{ fontSize: 9, letterSpacing: '0.05em', color: 'var(--muted)', fontWeight: 700 }}>ABOUT</span>
              <span style={{ fontSize: 14, fontWeight: 600, fontFamily: 'var(--font-title)', color: 'var(--charcoal)', lineHeight: 1.35 }}>
                We believe dentistry isn't a procedure — it's portraiture.
              </span>
            </div>
            
            {/* Top-Right Mini Icons */}
            <div style={{ position: 'absolute', top: 12, right: 12, display: 'flex', gap: 6 }}>
              <div style={{
                width: 22, height: 22, borderRadius: '50%', background: 'var(--green-deep)',
                display: 'flex', alignItems: 'center', justifyContent: 'center'
              }}>
                <SmileArc size={12} stroke={2.5} color="#fff" />
              </div>
              <div style={{
                width: 22, height: 22, borderRadius: '50%', border: '1px solid var(--divider)',
                display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--white)'
              }}>
                <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="var(--charcoal)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" style={{ transform: 'rotate(-45deg)' }}>
                  <line x1="5" y1="12" x2="19" y2="12"></line>
                  <polyline points="12 5 19 12 12 19"></polyline>
                </svg>
              </div>
            </div>

            <img src="assets/checkup.png" style={{ width: 96, height: 60, borderRadius: 10, objectFit: 'cover', border: '1px solid var(--divider)', flexShrink: 0 }} alt="Checkup" />
          </div>
        </div>
      </Reveal>

      <style>{`

        .dip-center-btn:hover {
          transform: translateX(-50%) scale(1.1) !important;
          background: var(--green-deep) !important;
        }
        @keyframes scrollDot {
          0% { transform: translateY(0px); opacity: 0; }
          20% { opacity: 1; }
          80% { transform: translateY(8px); opacity: 0; }
          100% { transform: translateY(8px); opacity: 0; }
        }
        .panel-card {
          transition: all 0.3s cubic-bezier(0.2, 0.8, 0.2, 1);
          cursor: pointer;
        }
        .panel-card:hover {
          transform: translateY(-2px);
          box-shadow: 0 12px 24px rgba(17,17,21,0.03);
          border-color: rgba(17,17,21,0.15);
        }
        @media (max-width: 900px) {
          .background-title-container { display: none !important; }
          .wavy-bg-container { display: none !important; }
          .center-elements { display: none !important; }
          .hero-grid-content {
            grid-template-columns: 1fr !important; gap: 32px !important;
            text-align: center; justify-items: center;
          }
          .hero-grid-content > div {
            align-items: center !important;
            text-align: center !important;
            justify-self: center !important;
          }
          .hero-bottom-panel {
            flex-direction: column !important;
            gap: 16px !important;
            padding: 16px !important;
            border-radius: 18px !important;
            background: rgba(228, 226, 221, 0.35) !important;
            border: 1px solid var(--divider) !important;
          }
          .panel-card {
            width: 100% !important;
          }
        }
      `}</style>
    </section>
  );
};

const ValueStrip = () => {
  const [hoveredIndex, setHoveredIndex] = React.useState(null);

  const features = [
    {
      title: 'Biomimetic\nRestorations',
      desc: 'Advanced restorations designed to copy the natural physical properties of enamel.',
      tags: ['Biomimetic', 'Precision'],
      link: '#technology',
      icon: (isHovered) => (
        <svg width="64" height="64" viewBox="0 0 64 64" fill="none" style={{ color: isHovered ? 'var(--white)' : 'var(--charcoal)', transition: 'color 0.4s ease' }}>
          <g style={{ transform: isHovered ? 'scale(1.1) rotate(5deg)' : 'scale(1) rotate(0)', transformOrigin: '32px 32px', transition: 'all 0.5s cubic-bezier(0.2, 0.8, 0.2, 1)' }}>
            <path d="M18 16C18 11 24 9 32 12C40 9 46 11 46 16C46 24 50 28 48 38C46 44 38 48 35 43C33 40 31 40 29 43C26 48 18 44 16 38C14 28 18 24 18 16Z" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M17 28C22 31 28 25 32 27C36 29 42 31 47 28" stroke="currentColor" strokeWidth="2" strokeDasharray="3 3" />
            <path d="M42 16L44 12M46 14L42 14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </g>
        </svg>
      )
    },
    {
      title: 'Digital\nSmile Design',
      desc: 'Preview your customized smile in 3D using facial scanners before starting treatment.',
      tags: ['Digital Art', 'CAD/CAM'],
      link: '#gallery',
      icon: (isHovered) => (
        <svg width="64" height="64" viewBox="0 0 64 64" fill="none" style={{ color: isHovered ? 'var(--white)' : 'var(--charcoal)', transition: 'color 0.4s ease' }}>
          <g style={{ transform: isHovered ? 'scale(1.1)' : 'scale(1)', transformOrigin: '32px 32px', transition: 'all 0.5s cubic-bezier(0.2, 0.8, 0.2, 1)' }}>
            <path d="M16 24V16H24" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
            <path d="M48 24V16H40" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
            <path d="M16 40V48H24" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
            <path d="M48 40V48H40" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
            <path d="M22 30C26 38 38 38 42 30" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
            <path d="M20 30H24M40 30H44" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
            <line x1="18" y1="34" x2="46" y2="34" stroke="currentColor" strokeWidth="1.5" opacity="0.6" strokeDasharray="2 2" />
          </g>
        </svg>
      )
    },
    {
      title: 'Painless\nImplantology',
      desc: 'Digitally guided implants ensuring surgical precision and rapid healing with minimal pain.',
      tags: ['Guided Surgery', 'Implants'],
      link: '#treatments',
      icon: (isHovered) => (
        <svg width="64" height="64" viewBox="0 0 64 64" fill="none" style={{ color: isHovered ? 'var(--white)' : 'var(--charcoal)', transition: 'color 0.4s ease' }}>
          <g style={{ transform: isHovered ? 'translateY(2px)' : 'none', transition: 'transform 0.5s ease' }}>
            <path d="M22 18C22 14 26 12 32 14C38 12 42 14 42 18C42 23 39 25 32 25C25 25 22 23 22 18Z" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round" fill="none" />
            <path d="M28 25H36V29H28V25Z" fill="currentColor" opacity="0.8" />
            <line x1="32" y1="29" x2="32" y2="47" stroke="currentColor" strokeWidth="3" />
            <path d="M27 33L37 35M27 38L37 40M27 43L37 45" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
            <circle cx="32" cy="18" r="8" stroke="currentColor" strokeWidth="1.5" strokeDasharray="3 2" opacity="0.5" />
          </g>
        </svg>
      )
    },
    {
      title: 'Aesthetic\nStudio',
      desc: 'A calming environment that redefines dental care, blending hospitality and clinical excellence.',
      tags: ['Modern Studio', 'Comfort'],
      link: '#doctor',
      icon: (isHovered) => (
        <svg width="64" height="64" viewBox="0 0 64 64" fill="none" style={{ color: isHovered ? 'var(--white)' : 'var(--charcoal)', transition: 'color 0.4s ease' }}>
          <g style={{ transform: isHovered ? 'scale(1.08) rotate(8deg)' : 'scale(1) rotate(0)', transformOrigin: '32px 32px', transition: 'all 0.5s cubic-bezier(0.2, 0.8, 0.2, 1)' }}>
            <path d="M24 40L14 50" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
            <ellipse cx="38" cy="26" rx="14" ry="14" stroke="currentColor" strokeWidth="2.5" />
            <path d="M32 26C34 30 42 30 44 26" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            <path d="M44 14L47 11M49 13L46 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" opacity="0.8" />
          </g>
        </svg>
      )
    }
  ];

  const [coords, setCoords] = React.useState({});

  const handleMouseMove = (e, idx) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setCoords((prev) => ({
      ...prev,
      [idx]: {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top
      }
    }));
  };

  return (
    <section className="features-accordion-section" style={{
      padding: '80px 6vw',
      background: 'var(--white)',
      borderBottom: '1px solid var(--divider)',
      display: 'flex',
      flexDirection: 'column',
      gap: 36
    }}>
      <div className="section-header" style={{ display: 'flex', flexDirection: 'column', gap: 16, alignItems: 'flex-start' }}>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: 10, background: 'rgba(0, 195, 137, 0.06)', padding: '6px 14px', borderRadius: 99, border: '1px solid rgba(0, 195, 137, 0.15)' }}>
          <SmileArc size={20} color="var(--green-deep)" />
          <span className="mono" style={{ fontSize: 9.5, fontWeight: 700, letterSpacing: '0.08em', color: 'var(--green-deep)' }}>
            01 · THE ADVANCE DIFFERENCE
          </span>
        </div>
        <h2 style={{ fontSize: 'clamp(26px, 3.5vw, 38px)', fontFamily: 'var(--font-title)', fontWeight: 500, color: 'var(--charcoal)', lineHeight: 1.2 }}>
          Precision meets portraiture.
        </h2>
      </div>

      <div 
        className="features-accordion-container" 
        onMouseLeave={() => { setHoveredIndex(null); setCoords({}); }}
        style={{
          display: 'flex',
          gap: 16,
          width: '100%',
          height: '380px',
          minHeight: '340px'
        }}
      >
        {features.map((item, index) => {
          const isHovered = hoveredIndex === index;
          const cardX = coords[index]?.x || 0;
          const cardY = coords[index]?.y || 0;
          return (
            <div
              key={index}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseMove={(e) => handleMouseMove(e, index)}
              className={`feature-accordion-card ${isHovered ? 'active' : ''}`}
              style={{
                flex: isHovered ? 2.2 : 1,
                position: 'relative',
                borderRadius: 20,
                overflow: 'hidden',
                cursor: 'pointer',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                padding: '28px',
                transition: 'all 0.6s cubic-bezier(0.25, 1, 0.3, 1)',
                background: isHovered 
                  ? `radial-gradient(circle 160px at ${cardX}px ${cardY}px, rgba(255, 255, 255, 0.08), transparent), var(--charcoal)`
                  : 'linear-gradient(135deg, var(--white) 0%, var(--ivory) 100%)',
                border: isHovered ? '1px solid var(--charcoal)' : '1px solid var(--divider)',
                boxShadow: isHovered ? '0 24px 48px rgba(17,17,21,0.08)' : '0 4px 12px rgba(17,17,21,0.01)'
              }}
            >
              {/* Technical Spec Corner Brackets */}
              <div style={{ position: 'absolute', top: 12, left: 12, width: 6, height: 6, borderTop: '1.5px solid currentColor', borderLeft: '1.5px solid currentColor', opacity: isHovered ? 0.25 : 0.6, color: isHovered ? 'rgba(255,255,255,0.3)' : 'var(--divider)', transition: 'all 0.4s ease' }} />
              <div style={{ position: 'absolute', top: 12, right: 12, width: 6, height: 6, borderTop: '1.5px solid currentColor', borderRight: '1.5px solid currentColor', opacity: isHovered ? 0.25 : 0.6, color: isHovered ? 'rgba(255,255,255,0.3)' : 'var(--divider)', transition: 'all 0.4s ease' }} />
              <div style={{ position: 'absolute', bottom: 12, left: 12, width: 6, height: 6, borderBottom: '1.5px solid currentColor', borderLeft: '1.5px solid currentColor', opacity: isHovered ? 0.25 : 0.6, color: isHovered ? 'rgba(255,255,255,0.3)' : 'var(--divider)', transition: 'all 0.4s ease' }} />
              <div style={{ position: 'absolute', bottom: 12, right: 12, width: 6, height: 6, borderBottom: '1.5px solid currentColor', borderRight: '1.5px solid currentColor', opacity: isHovered ? 0.25 : 0.6, color: isHovered ? 'rgba(255,255,255,0.3)' : 'var(--divider)', transition: 'all 0.4s ease' }} />

              {/* Blueprint Grid Overlay */}
              <div style={{
                position: 'absolute',
                inset: 0,
                backgroundImage: isHovered 
                  ? 'radial-gradient(rgba(255,255,255,0.12) 1px, transparent 1px)' 
                  : 'radial-gradient(var(--divider) 1px, transparent 1px)',
                backgroundSize: '16px 16px',
                opacity: isHovered ? 0.08 : 0.04,
                pointerEvents: 'none',
                zIndex: 1
              }} />

              {/* Faint Center Blueprint Crosshair Target */}
              <div style={{
                position: 'absolute',
                top: '50%',
                left: '50%',
                transform: 'translate(-50%, -50%)',
                color: isHovered ? 'rgba(255,255,255,0.06)' : 'var(--divider)',
                fontSize: 10,
                fontFamily: 'var(--font-mono)',
                pointerEvents: 'none',
                userSelect: 'none',
                transition: 'color 0.4s ease',
                zIndex: 1
              }}>
                +
              </div>

              {/* Smile Arc Watermark */}
              <div style={{
                position: 'absolute',
                bottom: '-25px',
                right: '-25px',
                opacity: isHovered ? 0.08 : 0.25,
                color: isHovered ? 'rgba(255,255,255,0.8)' : 'var(--green-deep)',
                transform: isHovered ? 'rotate(-10deg) scale(1.15)' : 'rotate(-25deg) scale(1)',
                transition: 'all 0.8s cubic-bezier(0.25, 1, 0.3, 1)',
                pointerEvents: 'none',
                zIndex: 0
              }}>
                <SmileArc size={130} stroke={1.5} color="currentColor" />
              </div>

              {/* Top Row: Badges */}
              <div style={{
                display: 'flex',
                justifyContent: 'flex-start',
                alignItems: 'center',
                width: '100%',
                zIndex: 2,
                position: 'relative'
              }}>
                <div style={{
                  display: 'flex',
                  gap: 6,
                  flexWrap: 'wrap'
                }}>
                  {item.tags.map((tag, tIdx) => (
                    <span
                      key={tIdx}
                      className="mono"
                      style={{
                        fontSize: 8,
                        fontWeight: 700,
                        letterSpacing: '0.04em',
                        color: isHovered ? 'rgba(255,255,255,0.7)' : 'var(--muted)',
                        border: isHovered ? '1px solid rgba(255,255,255,0.15)' : '1px solid var(--divider)',
                        borderRadius: 99,
                        padding: '4px 10px',
                        background: isHovered ? 'rgba(255,255,255,0.05)' : 'transparent',
                        whiteSpace: 'nowrap'
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Middle Row: Floating SVG Tool Representation */}
              <div style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'flex-start',
                padding: '16px 0',
                zIndex: 2,
                position: 'relative',
                animation: isHovered ? 'none' : 'floatTool 3s ease-in-out infinite',
                animationDelay: `${index * 0.45}s`
              }}>
                {item.icon(isHovered)}
              </div>

              {/* Bottom Row: Title and Description */}
              <div style={{
                display: 'flex',
                flexDirection: 'column',
                gap: 10,
                width: '100%',
                zIndex: 2,
                position: 'relative'
              }}>
                <div style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  width: '100%',
                  gap: 16
                }}>
                  <h3
                    className="serif"
                    style={{
                      fontSize: 'clamp(18px, 2vw, 24px)',
                      lineHeight: 1.25,
                      color: isHovered ? 'var(--white)' : 'var(--charcoal)',
                      margin: 0,
                      fontWeight: 400,
                      whiteSpace: 'pre-line'
                    }}
                  >
                    {item.title}
                  </h3>
                  <div style={{
                    opacity: isHovered ? 1 : 0,
                    transform: isHovered ? 'translateX(0) scale(1)' : 'translateX(8px) scale(0.9)',
                    transition: 'all 0.4s cubic-bezier(0.25, 1, 0.3, 1)',
                    color: 'var(--green)',
                    flexShrink: 0,
                    display: 'flex',
                    alignItems: 'center'
                  }}>
                    <SmileArc size={42} stroke={2.5} color="currentColor" />
                  </div>
                </div>

                {/* Description - expands dynamically */}
                <div
                  style={{
                    maxHeight: isHovered ? '80px' : '0px',
                    opacity: isHovered ? 1 : 0,
                    overflow: 'hidden',
                    transition: 'all 0.5s cubic-bezier(0.25, 1, 0.3, 1)',
                    pointerEvents: isHovered ? 'auto' : 'none'
                  }}
                >
                  <p
                    style={{
                      fontSize: 12.5,
                      lineHeight: 1.5,
                      color: 'rgba(255,255,255,0.7)',
                      margin: 0
                    }}
                  >
                    {item.desc}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <style>{`
        @keyframes floatTool {
          0% { transform: translateY(0px); }
          50% { transform: translateY(-6px); }
          100% { transform: translateY(0px); }
        }
        @keyframes rapidWiggle {
          0% { transform: translate(0, 0) rotate(0deg); }
          25% { transform: translate(-0.5px, 0.5px) rotate(-1.5deg); }
          50% { transform: translate(0px, -0.5px) rotate(0deg); }
          75% { transform: translate(0.5px, 0px) rotate(1.5deg); }
          100% { transform: translate(0, 0) rotate(0deg); }
        }
        @keyframes pulseWave {
          0% { opacity: 0.3; transform: scale(0.9); }
          50% { opacity: 1; transform: scale(1.05); }
          100% { opacity: 0.3; transform: scale(0.9); }
        }
        @keyframes flashSparkle {
          0% { opacity: 0.1; transform: scale(0.8); }
          50% { opacity: 1; transform: scale(1.2); }
          100% { opacity: 0.1; transform: scale(0.8); }
        }
        @media (max-width: 900px) {
          .features-accordion-container {
            flex-direction: column !important;
            height: auto !important;
            min-height: auto !important;
            gap: 12px !important;
          }
          .feature-accordion-card {
            flex: 1 1 auto !important;
            height: 180px !important;
            padding: 20px !important;
          }
          .feature-accordion-card.active {
            height: 240px !important;
          }
        }
      `}</style>
    </section>
  );
};

Object.assign(window, { Nav, Hero, ValueStrip });
