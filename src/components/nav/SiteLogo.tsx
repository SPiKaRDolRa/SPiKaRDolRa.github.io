// The SPiKaR lockup in the header: the Spike S tile, the SPiKaR wordmark and DEVELOP underneath.
// Shapes are the same as the brand files (spikar-lockup.svg). Colours come from CSS variables, so it
// follows light/dark mode; the diamond on the i is the LIVE light and pulses once the header is compact.
// It stays 36px tall in every header state.
// Styles: "Site header" in globals.css (.site-logo, .logo-*).

const MARK = "25,5.6 11,5.6 8,8.6 8,14.9 11,17.9 19.4,17.9 19.4,22.2 11.2,22.2 7,26.4 21,26.4 24,23.4 24,16.7 21,13.7 12.6,13.7 12.6,9.8 20.8,9.8";

const WORDMARK =
  "M11.6 0 L3 0 L0.6 2.4 L0.6 9 L3 11.4 L7.2 11.4 L7.2 16.6 L3.4 16.6 L0 20 L8.6 20 L11 17.6 L11 10.4 L8.6 8 L4.4 8 L4.4 3.4 L8.2 3.4Z" +
  "M13.5 0 L22.1 0 L24.5 2.4 L24.5 10.4 L22.1 12.8 L17.3 12.8 L17.3 20 L13.5 20ZM17.3 3.4 L20.7 3.4 L20.7 9.4 L17.3 9.4Z" +
  "M30.16 6 L30.16 20 L26.36 20 L26.36 9.8Z" +
  "M33.05 0 L36.85 0 L36.85 6.8 L40.25 0 L44.05 0 L39.35 9.4 L44.65 20 L40.85 20 L37.45 13.2 L36.85 14.4 L36.85 20 L33.05 20Z" +
  "M45.61 0 L54.21 0 L56.61 2.4 L56.61 20 L48.01 20 L45.61 17.6 L45.61 10.4 L48.01 8 L52.81 8 L52.81 3.4 L49.01 3.4ZM49.41 11.4 L52.81 11.4 L52.81 16.6 L49.41 16.6Z" +
  "M59.67 0 L68.27 0 L70.67 2.4 L70.67 10.4 L68.27 12.8 L71.87 20 L68.07 20 L64.47 12.8 L63.47 12.8 L63.47 20 L59.67 20ZM63.47 3.4 L66.87 3.4 L66.87 9.4 L63.47 9.4Z";

const I_DOT = "M28.26 0 L30.46 2.2 L28.26 4.4 L26.06 2.2Z";

const DEVELOP =
  "M0 25 L4 25 L5 26 L5 31 L4 32 L0 32ZM1.3 26.2 L3.7 26.2 L3.7 30.8 L1.3 30.8Z" +
  "M12.372 25 L16.572 25 L16.572 26.2 L13.672 26.2 L13.672 27.9 L16.072 27.9 L16.072 29.1 L13.672 29.1 L13.672 30.8 L16.572 30.8 L16.572 32 L12.372 32Z" +
  "M22.754 25 L24.254 25 L25.454 29 L26.654 25 L28.154 25 L26.054 32 L24.854 32Z" +
  "M34.907 25 L39.107 25 L39.107 26.2 L36.207 26.2 L36.207 27.9 L38.607 27.9 L38.607 29.1 L36.207 29.1 L36.207 30.8 L39.107 30.8 L39.107 32 L34.907 32Z" +
  "M46.051 25 L47.351 25 L47.351 30.8 L49.951 30.8 L49.951 32 L46.051 32Z" +
  "M57.495 25 L60.695 25 L61.695 26 L61.695 31 L60.695 32 L57.495 32 L56.495 31 L56.495 26ZM57.795 26.2 L60.395 26.2 L60.395 30.8 L57.795 30.8Z" +
  "M69.067 25 L72.667 25 L73.667 26 L73.667 28.6 L72.667 29.6 L70.367 29.6 L70.367 32 L69.067 32ZM70.367 26.2 L72.367 26.2 L72.367 28.4 L70.367 28.4Z";

export function SiteLogo() {
  return (
    <svg aria-hidden viewBox="0 0 111.667 32" className="site-logo">
      <rect width="32" height="32" rx="7" className="logo-tile" />
      <polygon points={MARK} className="logo-s" />
      <g transform="translate(38 0) scale(1.025)">
        <path d={WORDMARK} fillRule="evenodd" className="logo-ink" />
        <path d={I_DOT} className="logo-dot-ring" />
        <path d={I_DOT} className="logo-dot" />
      </g>
      <path transform="translate(38 0)" d={DEVELOP} fillRule="evenodd" className="logo-ink" />
    </svg>
  );
}
