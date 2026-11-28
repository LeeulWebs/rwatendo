type LogoProps = {
  className?: string;
  height?: number;
  /** "light" = navy text for light backgrounds (default).
   *  "dark"  = white text for dark backgrounds. */
  variant?: "light" | "dark";
};

/**
 * Rwatendo Works and Services Ltd — brand logo.
 * Inline SVG so it is crisp at any size and has a transparent background.
 * Layout: house icon (left) + "RWATENDO" (large) + "WORKS AND SERVICES LTD" (small, below).
 */
export function Logo({ className, height = 46, variant = "light" }: LogoProps) {
  const wordColor = variant === "dark" ? "#ffffff" : "#1b2a5e";
  const subColor = variant === "dark" ? "#f5c400" : "#c99a00";
  const houseFill = variant === "dark" ? "#f5c400" : "#1b2a5e";
  const dividerColor = variant === "dark" ? "#f5c400" : "#1b2a5e";
  const windowFill = variant === "dark" ? "#1b2a5e" : "#ffffff";

  return (
    <svg
      viewBox="0 0 320 76"
      height={height}
      width="auto"
      className={className}
      role="img"
      aria-label="Rwatendo Works and Services Ltd"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* ---- House icon (left) ---- */}
      <g>
        {/* House silhouette: peaked roof + body */}
        <path
          d="M8 37 L32 11 L56 37 L52 37 L52 60 L12 60 L12 37 Z"
          fill={houseFill}
        />
        {/* Window frame */}
        <rect x="23" y="42" width="18" height="13" fill={windowFill} />
        {/* Window cross dividers */}
        <line
          x1="32"
          y1="42"
          x2="32"
          y2="55"
          stroke={dividerColor}
          strokeWidth="1.4"
        />
        <line
          x1="23"
          y1="48.5"
          x2="41"
          y2="48.5"
          stroke={dividerColor}
          strokeWidth="1.4"
        />
        {/* Gold swoosh beneath the house */}
        <path
          d="M5 67 Q32 73 59 65"
          stroke="#f5c400"
          strokeWidth="3.5"
          fill="none"
          strokeLinecap="round"
        />
      </g>

      {/* ---- Wordmark ---- */}
      <text
        x="70"
        y="40"
        fontFamily="'Geist', 'Arial', Helvetica, sans-serif"
        fontSize="29"
        fontWeight="800"
        fill={wordColor}
        letterSpacing="0.5"
      >
        RWATENDO
      </text>

      {/* ---- Subtitle ---- */}
      <text
        x="71"
        y="57"
        fontFamily="'Geist', 'Arial', Helvetica, sans-serif"
        fontSize="9.5"
        fontWeight="700"
        fill={subColor}
        letterSpacing="2.2"
      >
        WORKS AND SERVICES LTD
      </text>
    </svg>
  );
}
