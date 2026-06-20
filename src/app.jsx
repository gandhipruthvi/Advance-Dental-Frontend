/* Main app — composes all sections + Tweaks */

const HERO_HEADLINES = [
  { id: 'engineered', headline: 'Smiles, engineered.', sub: 'Ahmedabad\u2019s aesthetic smile studio \u2014 crafting confidence one tooth at a time.' },
  { id: 'exceptional', headline: 'Exceptional Dental Care', sub: 'With our team of experienced dentists and state-of-the-art technology, we deliver comprehensive treatments in a comfortable and welcoming environment.' },
  { id: 'artistry', headline: 'Where dentistry meets artistry.', sub: 'A studio where every smile is sketched, previewed, and built tooth by tooth.' },
  { id: 'reimagined', headline: 'Your smile, reimagined.', sub: 'Biomimetic precision. Editorial aesthetics. The most considered smiles in the city.' },
];

const ACCENT_OPTIONS = [
  { id: 'green', label: 'Studio green', green: '#00C389', deep: '#009E6E' },
  { id: 'emerald', label: 'Deep emerald', green: '#1F9C70', deep: '#157658' },
  { id: 'olive', label: 'Olive sage', green: '#8B9B5A', deep: '#6A7842' },
  { id: 'rose', label: 'Soft rose', green: '#C97B7B', deep: '#A35A5A' },
];

const BackToTop = () => {
  const [visible, setVisible] = React.useState(false);
  React.useEffect(() => {
    const toggle = () => setVisible(window.scrollY > 400);
    window.addEventListener('scroll', toggle);
    return () => window.removeEventListener('scroll', toggle);
  }, []);

  if (!visible) return null;

  return (
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      className="back-to-top"
      aria-label="Back to top"
    >
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" style={{ transform: 'rotate(-90deg)' }}>
        <line x1="5" y1="12" x2="19" y2="12"></line>
        <polyline points="12 5 19 12 12 19"></polyline>
      </svg>
      <style>{`
        .back-to-top {
          position: fixed;
          bottom: 96px;
          right: 34px;
          z-index: 90;
          width: 44px;
          height: 44px;
          border-radius: 50%;
          background: var(--white);
          border: 1px solid var(--divider);
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 8px 20px rgba(17,17,21,0.06);
          color: var(--charcoal);
          transition: all 0.3s cubic-bezier(0.2, 0.8, 0.2, 1);
        }
        .back-to-top:hover {
          transform: translateY(-4px);
          border-color: var(--charcoal);
          box-shadow: 0 12px 24px rgba(17,17,21,0.12);
        }
        @media (max-width: 720px) {
          .back-to-top {
            bottom: 148px;
            right: 34px;
          }
        }
      `}</style>
    </button>
  );
};

const App = () => {
  const [tw, setTweak] = useTweaks(/*EDITMODE-BEGIN*/{
    "heroOption": "engineered",
    "accent": "green",
    "bg": "ivory",
    "showInstagram": true,
    "showJourney": true
  }/*EDITMODE-END*/);

  const hero = HERO_HEADLINES.find((h) => h.id === tw.heroOption) || HERO_HEADLINES[0];
  const accent = ACCENT_OPTIONS.find((a) => a.id === tw.accent) || ACCENT_OPTIONS[0];

  React.useEffect(() => {
    document.documentElement.style.setProperty('--green', accent.green);
    document.documentElement.style.setProperty('--green-deep', accent.deep);
  }, [accent]);

  React.useEffect(() => {
    const bgMap = { ivory: '#FAF8F5', sand: '#EFEAE2', white: '#FFFFFF' };
    document.body.style.background = bgMap[tw.bg] || '#FAF8F5';
  }, [tw.bg]);

  return (
    <>
      <Nav />
      <main>
        <Hero headline={hero.headline} sub={hero.sub} />
        <ValueStrip />
        <Treatments />
        <SmileGallery />
        <Doctor />
        <Technology />
        <Testimonials />
        {tw.showJourney && <Journey />}
        <FAQ />
        {tw.showInstagram && <Instagram />}
        <Booking />
      </main>
      <Footer />
      <BackToTop />

      <TweaksPanel title="Tweaks">
        <TweakSection label="Hero copy">
          <TweakSelect
            label="Headline"
            value={tw.heroOption}
            options={HERO_HEADLINES.map((h) => ({ value: h.id, label: h.headline }))}
            onChange={(v) => setTweak('heroOption', v)}
          />
        </TweakSection>

        <TweakSection label="Brand accent">
          <TweakRadio
            label="Palette"
            value={tw.accent}
            options={ACCENT_OPTIONS.map((a) => ({ value: a.id, label: a.label }))}
            onChange={(v) => setTweak('accent', v)}
          />
        </TweakSection>

        <TweakSection label="Page background">
          <TweakRadio
            label="Base tone"
            value={tw.bg}
            options={[
              { value: 'ivory', label: 'Ivory' },
              { value: 'sand', label: 'Sand' },
              { value: 'white', label: 'White' },
            ]}
            onChange={(v) => setTweak('bg', v)}
          />
        </TweakSection>

        <TweakSection label="Sections">
          <TweakToggle
            label="Journey timeline"
            value={tw.showJourney}
            onChange={(v) => setTweak('showJourney', v)}
          />
          <TweakToggle
            label="Instagram feed"
            value={tw.showInstagram}
            onChange={(v) => setTweak('showInstagram', v)}
          />
        </TweakSection>
      </TweaksPanel>
    </>
  );
};

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);
