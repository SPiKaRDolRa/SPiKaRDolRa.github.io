import type { CSSProperties, ReactNode } from "react";

// Device frames drawn in CSS (styles in globals.css, "Device frames").
// Each frame is a size container and every measurement is in cqw, so bezels,
// corner radii and buttons scale together like a picture would.
// A frame needs a width from its parent (e.g. "w-[24%]"): a size container
// can't take its width from its content.

type FrameProps = {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
};

function StatusIcons() {
  return (
    <span className="flex items-center gap-[0.35em]">
      {/* signal */}
      <svg viewBox="0 0 18 12" className="h-[0.7em] w-auto" fill="currentColor" aria-hidden>
        <rect x="0" y="8" width="3" height="4" rx="1" />
        <rect x="5" y="5.5" width="3" height="6.5" rx="1" />
        <rect x="10" y="3" width="3" height="9" rx="1" />
        <rect x="15" y="0" width="3" height="12" rx="1" />
      </svg>
      {/* wifi */}
      <svg viewBox="0 0 16 12" className="h-[0.7em] w-auto" fill="currentColor" aria-hidden>
        <path d="M8 2.2c2.4 0 4.6.9 6.3 2.5l1.2-1.3A10.6 10.6 0 0 0 8 .4 10.6 10.6 0 0 0 .5 3.4l1.2 1.3A8.9 8.9 0 0 1 8 2.2Zm0 3.6c1.4 0 2.7.5 3.7 1.4l1.2-1.3A7.2 7.2 0 0 0 8 4a7.2 7.2 0 0 0-4.9 1.9l1.2 1.3c1-.9 2.3-1.4 3.7-1.4Zm0 3.5c-.6 0-1.1.2-1.5.6L8 11.6l1.5-1.7c-.4-.4-.9-.6-1.5-.6Z" />
      </svg>
      {/* battery */}
      <svg viewBox="0 0 27 13" className="h-[0.75em] w-auto" aria-hidden>
        <rect x="0.5" y="0.5" width="23" height="12" rx="3.5" fill="none" stroke="currentColor" opacity="0.4" />
        <rect x="2" y="2" width="17" height="9" rx="2" fill="currentColor" />
        <path d="M25 4.5v4c.8-.3 1.3-1.1 1.3-2s-.5-1.7-1.3-2Z" fill="currentColor" opacity="0.4" />
      </svg>
    </span>
  );
}

/**
 * A modern phone: titanium rim, thin black bezel, pill-shaped camera cut-out,
 * side buttons and a home indicator. `ui="light"` means the app behind the
 * status bar is light, so the clock and icons turn dark.
 */
export function Phone({ children, className = "", style, ui = "dark" }: FrameProps & { ui?: "dark" | "light" }) {
  return (
    <div className={`device ${className}`} style={style}>
      <span aria-hidden className="phone-btn left-[-0.9cqw] top-[17%] h-[4.5%]" />
      <span aria-hidden className="phone-btn left-[-0.9cqw] top-[26%] h-[8%]" />
      <span aria-hidden className="phone-btn left-[-0.9cqw] top-[36%] h-[8%]" />
      <span aria-hidden className="phone-btn right-[-0.9cqw] top-[28%] h-[12%]" />
      <div className="phone-body">
        <div className="phone-bezel">
          <div className={`phone-screen device-glass ${ui === "dark" ? "text-white" : "text-[#111]"}`}>
            {children}
            <div aria-hidden className="phone-status">
              <span>9:41</span>
              <StatusIcons />
            </div>
            <div aria-hidden className="phone-island" />
            <div aria-hidden className="phone-home" />
          </div>
        </div>
      </div>
    </div>
  );
}

/** A laptop seen from the front: thin bezel with a camera notch, aluminium base with a finger notch. */
export function Laptop({ children, className = "", style }: FrameProps) {
  return (
    <div className={`device ${className}`} style={style}>
      <div className="laptop-lid">
        <div className="laptop-screen device-glass">
          {children}
          <div aria-hidden className="laptop-notch" />
        </div>
      </div>
      <div aria-hidden className="laptop-base" />
      <div aria-hidden className="device-shadow" />
    </div>
  );
}

/** A desktop monitor: black glass bezel in an aluminium shell, on a tilted stand. */
export function Monitor({ children, className = "", style }: FrameProps) {
  return (
    <div className={`device ${className}`} style={style}>
      <div className="monitor-frame">
        <div className="monitor-bezel">
          <div className="monitor-screen device-glass">{children}</div>
        </div>
      </div>
      <div aria-hidden className="monitor-neck" />
      <div aria-hidden className="monitor-foot" />
      <div aria-hidden className="device-shadow" />
    </div>
  );
}
