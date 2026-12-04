// One button family for every call to action (styles in globals.css, "Buttons"):
//   primary   — solid pill with the arrow in a disc that lights up LIVE green on hover
//   secondary — outline pill
//   text      — inline link whose underline fills in on hover
// The label slides up to a copy of itself; the arrow slips out the way it points and a copy slides back in.

type Variant = "primary" | "secondary" | "text";
type Icon = "right" | "left" | "down" | "external";

const ARROWS: Record<Icon, string> = {
  right: "M5 12h14M13 6l6 6-6 6",
  left: "M19 12H5M11 6l-6 6 6 6",
  down: "M12 5v14M6 13l6 6 6-6",
  external: "M7 17 17 7M8.5 7H17v8.5",
};

function Arrow({ icon }: { icon: Icon }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.9} strokeLinecap="round" strokeLinejoin="round">
      <path d={ARROWS[icon]} />
    </svg>
  );
}

export function LinkButton({
  href,
  children,
  variant = "text",
  icon,
  external,
  download,
  className = "",
}: {
  href: string;
  children: string;
  variant?: Variant;
  /** Defaults to "down" for downloads, "external" for other sites, otherwise "right". */
  icon?: Icon;
  external?: boolean;
  download?: boolean;
  className?: string;
}) {
  const shown = icon ?? (download ? "down" : external ? "external" : "right");
  // A "back" arrow leads the label; every other arrow follows it.
  const arrow = (
    <span aria-hidden className="btn-icon">
      <Arrow icon={shown} />
      <Arrow icon={shown} />
    </span>
  );
  return (
    <a
      href={href}
      data-icon={shown}
      className={`btn btn-${variant} ${className}`}
      {...(external || download ? { target: "_blank", rel: external ? "noopener noreferrer" : "noopener" } : {})}
    >
      {shown === "left" && arrow}
      <span className="slide">
        <span>{children}</span>
        <span aria-hidden>{children}</span>
      </span>
      {shown !== "left" && arrow}
    </a>
  );
}
