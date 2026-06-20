/* FAQ + Instagram + Booking + Footer */

const FAQS = [
  { q: 'How much does a smile makeover cost?', a: 'Veneer treatments at the studio start at ₹18,000 per tooth for premium porcelain. Full smile makeovers (8–10 teeth) typically range from ₹1.4L – ₹2.8L depending on materials and complexity. Every plan is quoted in writing before treatment begins.' },
  { q: 'Will it hurt?', a: 'Almost certainly not. We use wand-delivered anesthesia, laser dentistry where possible, and pace longer treatments across multiple comfortable visits. Most patients are surprised by how little they feel.' },
  { q: 'How long does treatment take?', a: 'Whitening can be a single afternoon. Veneers usually take 2 visits over 7–14 days. Implants require 3–4 months for full osseointegration. Full mouth rehabs are paced across 4–6 months.' },
  { q: 'Do you offer EMI or financing?', a: 'Yes. Zero-interest EMI plans across major Indian banks for treatments over ₹25,000, and tailored financing for full mouth work. We do not chase you for payment — treatment begins when you are comfortable.' },
  { q: 'Is there a warranty on veneers and implants?', a: 'Yes. Five years on porcelain veneers, ten years on dental implants, and a lifetime guarantee on all biomimetic restorations placed by Dr. Bhavin personally.' },
  { q: 'Do you take dental insurance?', a: 'We work with all major Indian insurers and assist with documentation and pre-authorization. Cosmetic procedures (veneers, whitening) are typically not covered, but restorative work usually is.' },
];

const FAQ = () => {
  const [open, setOpen] = React.useState(0);
  return (
    <section style={{ background: 'var(--ivory)', borderBottom: '1px solid var(--divider)', position: 'relative', overflow: 'hidden' }}>
      
      {/* Large background brandmark curve, clearly visible */}
      <div style={{
        position: 'absolute',
        bottom: '-22%',
        left: '-8%',
        width: '45%',
        opacity: 0.15,
        pointerEvents: 'none',
        zIndex: 0,
        color: 'var(--green-deep)'
      }}>
        <SmileArc size="100%" stroke={1.8} color="currentColor" />
      </div>

      <div className="faq-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1.6fr', gap: 80, position: 'relative', zIndex: 1 }}>
        <div>
          <Reveal>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 10, background: 'rgba(0, 195, 137, 0.06)', padding: '6px 14px', borderRadius: 99, border: '1px solid rgba(0, 195, 137, 0.15)', marginBottom: 24 }}>
              <SmileArc size={20} color="var(--green-deep)" />
              <span className="mono" style={{ fontSize: 9.5, fontWeight: 700, letterSpacing: '0.08em', color: 'var(--green-deep)', textTransform: 'uppercase' }}>
                08 · FAQ
              </span>
            </div>
          </Reveal>
          <Reveal delay={80}>
            <h2 style={{ marginTop: 18 }}>
              Straight <em style={{ fontStyle: 'italic', color: 'var(--green-deep)' }}>answers.</em>
            </h2>
          </Reveal>
          <Reveal delay={140}>
            <p style={{ color: 'var(--muted)', marginTop: 18, fontSize: 15, maxWidth: 340, lineHeight: 1.6 }}>
              The questions every patient asks before they walk in. Honestly answered, no fine print.
            </p>
          </Reveal>
          <Reveal delay={200}>
            <div style={{ marginTop: 36, display: 'inline-flex', alignItems: 'center', gap: 14, background: 'rgba(0, 195, 137, 0.08)', padding: '12px 20px', borderRadius: 16, border: '1px solid rgba(0, 195, 137, 0.2)' }}>
              <div style={{
                width: 38, height: 38, borderRadius: '50%',
                background: 'var(--green-deep)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                color: 'var(--white)',
                boxShadow: '0 4px 10px rgba(0,195,137,0.2)'
              }}>
                <SmileArc size={22} stroke={2.5} color="#fff" />
              </div>
              <div style={{ display: 'flex', flexDirection: 'column' }}>
                <span className="mono" style={{ fontSize: 9.5, fontWeight: 700, color: 'var(--charcoal)', letterSpacing: '0.04em' }}>ADVANCE SIGNATURE</span>
                <span style={{ fontSize: 11, color: 'var(--muted)', marginTop: 1 }}>Verified Quality Dentistry</span>
              </div>
            </div>
          </Reveal>
        </div>

        <div>
          {FAQS.map((f, i) => (
            <Reveal key={i} delay={i * 50}>
              <div className="faq-row" data-open={open === i}>
                <button onClick={() => setOpen(open === i ? -1 : i)}>
                  <span style={{ fontSize: 20, fontWeight: 700, fontFamily: 'var(--font-title)', letterSpacing: '-0.01em' }}>{f.q}</span>
                  <span className="faq-icon">
                    <SmileArc size={28} stroke={2.5} color={open === i ? 'var(--green-deep)' : 'var(--charcoal)'} style={{ transition: 'transform .4s ease', transform: open === i ? 'rotate(0deg)' : 'rotate(180deg)' }} />
                  </span>
                </button>
                <div className="faq-body">
                  <p style={{ color: 'var(--muted)', maxWidth: 600, fontSize: 15, lineHeight: 1.6 }}>{f.a}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>

      <style>{`
        .faq-row { border-top: 1px solid var(--divider); }
        .faq-row:last-child { border-bottom: 1px solid var(--divider); }
        .faq-row button {
          width: 100%; display: flex; justify-content: space-between; align-items: center;
          padding: 26px 0; text-align: left; gap: 24px;
        }
        .faq-body {
          overflow: hidden; max-height: 0;
          transition: max-height .5s cubic-bezier(0.16, 1, 0.3, 1), padding .3s ease;
        }
        .faq-row[data-open="true"] .faq-body {
          max-height: 200px; padding-bottom: 26px;
        }
        @media (max-width: 760px) {
          .faq-grid { grid-template-columns: 1fr !important; gap: 40px !important; }
        }
      `}</style>
    </section>
  );
};

const Instagram = () => {
  const posts = [
    { likes: '2.4k', caption: 'Aanya, day 14. Porcelain veneers, refined.', image: 'assets/hero_portrait.png' },
    { likes: '1.8k', caption: 'Behind the bench: layering #A2.', image: 'assets/perfect_veneers.png' },
    { likes: '3.1k', caption: 'Before / After: Karthik’s implant journey.', image: 'assets/dental_implant.png' },
    { likes: '1.2k', caption: 'Studio in soft morning light.', image: 'assets/studio_interior.png' },
    { likes: '2.9k', caption: 'Dr. Bhavin’s sketchbook.', image: 'assets/checkup.png' },
    { likes: '4.2k', caption: 'Meera’s last aligner tray.', image: 'assets/aligners.png' },
  ];
  return (
    <section style={{ background: 'var(--white)', paddingTop: 100, paddingBottom: 100, borderBottom: '1px solid var(--divider)' }}>
      <Reveal>
        <div style={{ textAlign: 'center', maxWidth: 600, margin: '0 auto 48px' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 10, background: 'rgba(0, 195, 137, 0.06)', padding: '6px 14px', borderRadius: 99, border: '1px solid rgba(0, 195, 137, 0.15)', marginBottom: 24 }}>
            <SmileArc size={20} color="var(--green-deep)" />
            <span className="mono" style={{ fontSize: 9.5, fontWeight: 700, letterSpacing: '0.08em', color: 'var(--green-deep)', textTransform: 'uppercase' }}>
              09 · @advancedental_ahmedabad
            </span>
          </div>
          <h2 style={{ marginTop: 18 }}>
            Live from the <em style={{ fontStyle: 'italic', color: 'var(--green-deep)' }}>studio.</em>
          </h2>
        </div>
      </Reveal>

      <Reveal delay={120}>
        <div className="ig-strip">
          {posts.map((p, i) => (
            <div key={i} className="ig-cell">
              <img src={p.image} alt="Instagram post" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }} />
              <div className="ig-overlay">
                <div style={{ color: '#fff', fontSize: 12, fontWeight: 600 }}>♥ {p.likes}</div>
                <div style={{ color: 'rgba(255,255,255,.85)', fontSize: 11, marginTop: 6, lineHeight: 1.4 }}>{p.caption}</div>
              </div>
            </div>
          ))}
        </div>
      </Reveal>

      <Reveal delay={200}>
        <div style={{ textAlign: 'center', marginTop: 36 }}>
          <a href="#" className="btn-ghost">
            Follow the studio
            <SmileArc size={16} stroke={2.5} color="var(--charcoal)" />
          </a>
        </div>
      </Reveal>

      <style>{`
        .ig-strip {
          display: grid; grid-template-columns: repeat(6, 1fr); gap: 8px;
        }
        .ig-cell {
          position: relative; aspect-ratio: 1; overflow: hidden; cursor: pointer;
          border-radius: 8px;
          border: 1px solid var(--divider);
        }
        .ig-overlay {
          position: absolute; inset: 0; padding: 16px;
          background: linear-gradient(180deg, rgba(17,17,21,0) 30%, rgba(17,17,21,.78));
          display: flex; flex-direction: column; justify-content: flex-end;
          opacity: 0; transition: opacity .3s ease;
        }
        .ig-cell:hover .ig-overlay { opacity: 1; }
        @media (max-width: 760px) {
          .ig-strip { grid-template-columns: repeat(3, 1fr); }
        }
      `}</style>
    </section>
  );
};

const Booking = () => {
  const [submitted, setSubmitted] = React.useState(false);
  return (
    <section id="contact" style={{ background: 'var(--ivory)', borderBottom: '1px solid var(--divider)' }}>
      <Reveal>
        <div style={{ marginBottom: 60 }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 10, background: 'rgba(0, 195, 137, 0.06)', padding: '6px 14px', borderRadius: 99, border: '1px solid rgba(0, 195, 137, 0.15)', marginBottom: 24 }}>
            <SmileArc size={20} color="var(--green-deep)" />
            <span className="mono" style={{ fontSize: 9.5, fontWeight: 700, letterSpacing: '0.08em', color: 'var(--green-deep)', textTransform: 'uppercase' }}>
              10 · BEGIN
            </span>
          </div>
          <h2 style={{ marginTop: 18, maxWidth: 760 }}>
            Let's design your <em style={{ fontStyle: 'italic', color: 'var(--green-deep)' }}>smile.</em>
          </h2>
        </div>
      </Reveal>

      <div className="book-grid" style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: 64 }}>
        <Reveal>
          <form
            className="book-form"
            onSubmit={(e) => {
              e.preventDefault();
              setSubmitted(true);
              setTimeout(() => setSubmitted(false), 4000);
            }}
          >
            <div className="row">
              <label>
                <span>Your name</span>
                <input type="text" required placeholder="Anjali Mehta" />
              </label>
              <label>
                <span>Phone / WhatsApp</span>
                <input type="tel" required placeholder="+91 98XXX XXXXX" />
              </label>
            </div>
            <div className="row">
              <label>
                <span>Preferred treatment</span>
                <select defaultValue="">
                  <option value="" disabled>Choose one…</option>
                  <option>Smile Consultation (general)</option>
                  <option>Veneers & Smile Makeover</option>
                  <option>Dental Implants</option>
                  <option>Invisible Aligners</option>
                  <option>Teeth Whitening</option>
                  <option>Full Mouth Rehabilitation</option>
                  <option>Pediatric</option>
                </select>
              </label>
              <label>
                <span>Preferred date</span>
                <input type="date" />
              </label>
            </div>
            <label>
              <span>Anything we should know? (optional)</span>
              <textarea rows="3" placeholder="Tell us a little about what you're hoping for." />
            </label>

            <button type="submit" className="btn-primary" style={{ marginTop: 16, alignSelf: 'flex-start' }}>
              {submitted ? 'Booked — we will call you within an hour' : 'Request consultation'}
              <SmileArc size={16} stroke={2.5} color="#fff" />
            </button>

            <p className="mono" style={{ fontSize: 10, letterSpacing: '0.14em', color: 'var(--muted)', marginTop: 14 }}>
              Free 30-minute consultation · No card required · Confidential
            </p>
          </form>
        </Reveal>

        <Reveal delay={120}>
          <aside className="studio-info">
            <h3 style={{ fontSize: 22, marginBottom: 18, fontWeight: 700, letterSpacing: '-0.01em' }}>The studio</h3>
            <p style={{ fontSize: 15, color: 'var(--muted)', lineHeight: 1.7, marginBottom: 24 }}>
              238 CBD Shopping Centre<br />
              Between Vaishnodevi Circle & Zundal Circle<br />
              SP Ring Road, Chandkheda<br />
              Ahmedabad 382424
            </p>

            <div className="info-row">
              <span className="mono">HOURS</span>
              <div>
                <div style={{ fontWeight: 600 }}>Mon – Sat · 10:00 – 20:00</div>
                <div className="muted">Sunday by appointment</div>
              </div>
            </div>
            <div className="info-row">
              <span className="mono">CALL</span>
              <a href="tel:+919898000000" style={{ color: 'var(--green-deep)', fontWeight: 600 }}>+91 98XXX XXXXX</a>
            </div>
            <div className="info-row">
              <span className="mono">EMAIL</span>
              <a href="mailto:hello@advancedental.studio" style={{ color: 'var(--green-deep)', fontWeight: 600 }}>hello@advancedental.studio</a>
            </div>

            <div style={{ marginTop: 28, position: 'relative', aspectRatio: '4/3', borderRadius: 8, overflow: 'hidden', border: '1px solid var(--divider)' }}>
              <img src="assets/studio_interior_v3.png" alt="Advance Dental Studio" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              <div style={{ position: 'absolute', left: '50%', top: '50%', transform: 'translate(-50%, -100%)' }}>
                <div style={{ width: 36, height: 36, borderRadius: '50% 50% 50% 0', background: 'var(--green)', transform: 'rotate(-45deg)', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 8px 20px -8px rgba(0,195,137,.6)' }}>
                  <span style={{ width: 10, height: 10, borderRadius: 999, background: '#fff', transform: 'rotate(45deg)' }} />
                </div>
              </div>
            </div>
          </aside>
        </Reveal>
      </div>

      <style>{`
        .book-form { display: flex; flex-direction: column; gap: 18px; }
        .book-form .row { display: grid; grid-template-columns: 1fr 1fr; gap: 18px; }
        .book-form label { display: flex; flex-direction: column; gap: 6px; }
        .book-form label > span {
          font-family: 'JetBrains Mono', monospace; font-size: 10px;
          letter-spacing: 0.14em; text-transform: uppercase; color: var(--muted);
          font-weight: 600;
        }
        .book-form input, .book-form select, .book-form textarea {
          padding: 14px 16px; border: 1.5px solid var(--divider); border-radius: 8px;
          background: var(--white); font: inherit; font-size: 15px; color: var(--charcoal);
          transition: border-color .2s ease;
        }
        .book-form input:focus, .book-form select:focus, .book-form textarea:focus {
          outline: none; border-color: var(--green);
        }
        .studio-info { background: var(--white); padding: 36px; border-radius: 8px; border: 1px solid var(--divider); }
        .info-row { display: flex; gap: 18px; padding: 14px 0; border-top: 1px solid var(--divider); align-items: flex-start; }
        .info-row .mono { font-size: 10px; letter-spacing: 0.14em; color: var(--muted); width: 56px; flex: none; padding-top: 4px; font-weight: 600; }
        .info-row > div, .info-row > a { flex: 1; font-size: 15px; }
        .info-row .muted { color: var(--muted); font-size: 13px; margin-top: 2px; }
        .map-ph {
          position: absolute; inset: 0;
          background:
            linear-gradient(135deg, transparent 48%, rgba(17,17,21,.04) 49%, rgba(17,17,21,.04) 51%, transparent 52%),
            linear-gradient(45deg, transparent 48%, rgba(17,17,21,.04) 49%, rgba(17,17,21,.04) 51%, transparent 52%),
            radial-gradient(circle at 30% 40%, rgba(0,195,137,.06), transparent 30%),
            var(--sand);
          background-size: 80px 80px, 80px 80px, 100% 100%, 100% 100%;
        }
        @media (max-width: 900px) {
          .book-grid { grid-template-columns: 1fr !important; gap: 40px !important; }
          .book-form .row { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
};

const Footer = () => {
  return (
    <footer style={{ background: 'var(--charcoal)', color: 'var(--ivory)', padding: '80px 6vw 32px', position: 'relative', overflow: 'hidden' }}>
      <svg viewBox="0 0 100 60" style={{
        position: 'absolute', bottom: '-12%', right: '-8%', width: '70%', opacity: .06, pointerEvents: 'none',
      }} aria-hidden="true">
        <path d="M 5 5 A 45 45 0 0 1 95 5" fill="none" stroke="var(--green)" strokeWidth="3" strokeLinecap="round" />
      </svg>

      <div className="footer-grid" style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr 1fr 1.2fr', gap: 60, position: 'relative' }}>
        <div>
          <Logo dark height="52px" />
          <p style={{ marginTop: 18, color: 'rgba(250,248,245,.6)', maxWidth: 280, fontSize: 14, lineHeight: 1.6 }}>
            Ahmedabad's aesthetic smile studio. Crafting confidence one tooth at a time, since 2014.
          </p>
          <div style={{ display: 'flex', gap: 10, marginTop: 24 }}>
            {['IG', 'YT', 'FB', 'WA'].map((s) => (
              <a key={s} href="#" style={{
                width: 36, height: 36, borderRadius: 999, border: '1.5px solid rgba(250,248,245,.18)',
                display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 11, fontWeight: 600, letterSpacing: '0.05em', transition: 'all 0.25s ease'
              }} className="footer-social">{s}</a>
            ))}
          </div>
        </div>

        <div>
          <div className="mono" style={{ fontSize: 10, letterSpacing: '0.16em', textTransform: 'uppercase', color: 'rgba(250,248,245,.5)', marginBottom: 18, fontWeight: 600 }}>Studio</div>
          <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 10 }}>
            {['About Dr. Bhavin', 'Technology', 'Studio tour', 'Press & features', 'Careers'].map((l) => (
              <li key={l}><a href="#" style={{ color: 'rgba(250,248,245,.85)', fontSize: 14, transition: 'color 0.2s ease' }} className="footer-link">{l}</a></li>
            ))}
          </ul>
        </div>

        <div>
          <div className="mono" style={{ fontSize: 10, letterSpacing: '0.16em', textTransform: 'uppercase', color: 'rgba(250,248,245,.5)', marginBottom: 18, fontWeight: 600 }}>Treatments</div>
          <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 10 }}>
            {['Veneers', 'Implants', 'Aligners', 'Whitening', 'Full mouth', 'Pediatric'].map((l) => (
              <li key={l}><a href="#" style={{ color: 'rgba(250,248,245,.85)', fontSize: 14, transition: 'color 0.2s ease' }} className="footer-link">{l}</a></li>
            ))}
          </ul>
        </div>

        <div>
          <div className="mono" style={{ fontSize: 10, letterSpacing: '0.16em', textTransform: 'uppercase', color: 'rgba(250,248,245,.5)', marginBottom: 18, fontWeight: 600 }}>Letters from the studio</div>
          <p style={{ fontSize: 14, color: 'rgba(250,248,245,.6)', marginBottom: 16, lineHeight: 1.5 }}>
            One thoughtful email a quarter. New cases, behind the bench, no spam.
          </p>
          <form className="newsletter" onSubmit={(e) => e.preventDefault()}>
            <input type="email" placeholder="you@email.com" />
            <button type="submit" aria-label="Subscribe">
              <SmileArc size={20} stroke={2.5} color="#fff" />
            </button>
          </form>
        </div>
      </div>

      <div style={{
        marginTop: 60, paddingTop: 24, borderTop: '1px solid rgba(250,248,245,.12)',
        display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12,
        fontSize: 12, color: 'rgba(250,248,245,.5)',
      }}>
        <div>© 2026 Advance Dental Studio · All rights reserved</div>
        <div style={{ display: 'flex', gap: 20 }}>
          <a href="#" className="footer-link">Privacy</a>
          <a href="#" className="footer-link">Terms</a>
          <a href="#" className="footer-link">Sitemap</a>
        </div>
        <div className="serif" style={{ fontStyle: 'italic' }}>Crafted with care in Ahmedabad.</div>
      </div>

      {/* Floating WhatsApp button */}
      <a href="https://wa.me/919898000000" target="_blank" rel="noopener noreferrer" className="wa-float" aria-label="Chat on WhatsApp">
        <span className="wa-pulse" />
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" viewBox="0 0 16 16" style={{ position: 'relative', zIndex: 1, color: '#fff' }}>
          <path d="M13.601 2.326A7.85 7.85 0 0 0 7.994 0C3.627 0 .068 3.558.064 7.926c0 1.399.366 2.76 1.057 3.965L0 16l4.204-1.102a7.9 7.9 0 0 0 3.79.965h.004c4.368 0 7.926-3.558 7.93-7.93A7.9 7.9 0 0 0 13.6 2.326zM7.994 14.521a6.6 6.6 0 0 1-3.356-.92l-.24-.144-2.494.654.666-2.433-.156-.251a6.56 6.56 0 0 1-1.007-3.505c0-3.626 2.957-6.584 6.591-6.584a6.56 6.56 0 0 1 4.66 1.931 6.56 6.56 0 0 1 1.928 4.66c-.004 3.639-2.961 6.592-6.592 6.592m3.615-4.934c-.197-.099-1.17-.578-1.353-.646-.182-.065-.315-.099-.445.099-.133.197-.513.646-.627.775-.114.133-.232.148-.43.05-.197-.1-.836-.308-1.592-.985-.59-.525-.985-1.175-1.103-1.372-.114-.198-.011-.304.088-.403.087-.088.197-.232.296-.346.1-.114.133-.198.198-.33.065-.134.034-.248-.015-.347-.05-.099-.445-1.076-.612-1.47-.16-.389-.323-.335-.445-.34-.114-.007-.247-.007-.38-.007a.73.73 0 0 0-.529.247c-.182.198-.691.677-.691 1.654s.71 1.916.81 2.049c.098.133 1.394 2.132 3.383 2.992.47.205.84.326 1.129.418.475.152.904.129 1.246.08.38-.058 1.171-.48 1.338-.943.164-.464.164-.86.114-.943-.049-.084-.182-.133-.38-.232"/>
        </svg>
      </a>

      {/* Mobile sticky bottom bar */}
      <div className="mobile-bar">
        <a href="tel:+919898000000">Call</a>
        <a href="https://wa.me/919898000000" target="_blank" rel="noopener noreferrer" style={{ background: 'rgba(255,255,255,.1)' }}>WhatsApp</a>
        <a href="#contact" style={{ background: 'var(--green)' }}>Book</a>
      </div>

      <style>{`
        .newsletter {
          display: flex; border: 1.5px solid rgba(250,248,245,.2); border-radius: 999px; padding: 4px;
          background: rgba(255,255,255,.04);
        }
        .newsletter input {
          flex: 1; background: transparent; border: none; outline: none;
          color: var(--ivory); padding: 8px 14px; font: inherit; font-size: 14px;
        }
        .newsletter input::placeholder { color: rgba(250,248,245,.4); }
        .newsletter button {
          width: 40px; height: 40px; border-radius: 999px; background: var(--green);
          display: inline-flex; align-items: center; justify-content: center;
          transition: background .2s ease;
        }
        .newsletter button:hover { background: var(--green-deep); }

        .footer-social:hover {
          border-color: rgba(250,248,245,0.6) !important;
          background: rgba(255,255,255,0.05);
        }
        .footer-link:hover {
          color: var(--white) !important;
        }

        .wa-float {
          position: fixed; bottom: 28px; right: 28px; z-index: 90;
          width: 56px; height: 56px; border-radius: 999px;
          background: var(--green-deep); display: inline-flex; align-items: center; justify-content: center;
          box-shadow: 0 16px 30px -10px rgba(0,195,137,.6);
          transition: all 0.3s cubic-bezier(0.2, 0.8, 0.2, 1);
        }
        .wa-float:hover {
          transform: translateY(-4px);
          box-shadow: 0 20px 35px -8px rgba(0,195,137,.8);
        }
        .wa-pulse {
          position: absolute; inset: 0; border-radius: 999px;
          background: var(--green); animation: waPulse 2.4s ease-out infinite;
        }
        @keyframes waPulse {
          0% { transform: scale(1); opacity: .6; }
          100% { transform: scale(1.8); opacity: 0; }
        }
        .mobile-bar {
          display: none;
          position: fixed; bottom: 0; left: 0; right: 0; z-index: 80;
          background: rgba(17,17,21,.96); backdrop-filter: blur(12px);
          padding: 10px; gap: 8px;
        }
        .mobile-bar a {
          flex: 1; padding: 12px; text-align: center; border-radius: 8px;
          background: rgba(255,255,255,.06); color: #fff; font-size: 13px; font-weight: 500;
        }
        @media (max-width: 720px) {
          .footer-grid { grid-template-columns: 1fr 1fr !important; gap: 36px !important; }
          .mobile-bar { display: flex; }
          .wa-float { bottom: 80px; }
          footer { padding-bottom: 90px !important; }
        }
        @media (max-width: 480px) {
          .footer-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </footer>
  );
};

Object.assign(window, { FAQ, Instagram, Booking, Footer });
