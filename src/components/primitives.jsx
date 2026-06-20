/* Shared primitives — SmileArc, Placeholder, scroll reveal hook */

const SmileArc = ({ size = 56, stroke = 3, color = 'currentColor', className = '', style = {}, animated = false }) => {
  // Brandmark ribbon smile curve
  return (
    <svg
      viewBox="0 0 100 60"
      width={size}
      height={size * 0.6}
      className={`smile-arc ${className}`}
      style={style}
      aria-hidden="true"
    >
      {/* Main U-shape arc */}
      <path
        d="M 14 20 A 36 36 0 0 0 86 20"
        fill="none"
        stroke={color}
        strokeWidth="8"
        strokeLinecap="butt"
      />
      {/* Left fold blocks */}
      <rect x="10" y="12" width="8.1" height="8.1" fill={color} />
      <rect x="18" y="12" width="8.1" height="8.1" fill={color} />
      <rect x="18" y="12" width="8.1" height="8.1" fill="black" opacity="0.2" />
      <rect x="26" y="12" width="8" height="8.1" fill={color} />

      {/* Right fold blocks */}
      <rect x="66" y="12" width="8" height="8.1" fill={color} />
      <rect x="74" y="12" width="8.1" height="8.1" fill={color} />
      <rect x="74" y="12" width="8.1" height="8.1" fill="black" opacity="0.2" />
      <rect x="82" y="12" width="8.1" height="8.1" fill={color} />
    </svg>
  );
};

// Placeholder image — striped SVG with mono label
const PH = ({ label, tone, style, className = '' }) => (
  <div
    className={`ph ${className}`}
    data-label={label}
    data-tone={tone}
    style={style}
  />
);

// IntersectionObserver-based reveal
const useReveal = () => {
  const ref = React.useRef(null);
  React.useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            el.classList.add('in');
            io.unobserve(el);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -60px 0px' }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return ref;
};

const Reveal = ({ children, delay = 0, as: As = 'div', className = '', style = {} }) => {
  const ref = useReveal();
  return (
    <As
      ref={ref}
      className={`reveal ${className}`}
      style={{ ...style, transitionDelay: `${delay}ms` }}
    >
      {children}
    </As>
  );
};

// Logo lockup
const Logo = ({ dark = false, height = '64px' }) => (
  <img
    src="assets/logo.png"
    alt="Advance Dental"
    style={{
      height: height,
      width: 'auto',
      display: 'inline-block',
      verticalAlign: 'middle',
      filter: dark ? 'invert(1) hue-rotate(180deg)' : 'none',
      mixBlendMode: dark ? 'screen' : 'multiply'
    }}
  />
);

Object.assign(window, { SmileArc, PH, Reveal, useReveal, Logo });
