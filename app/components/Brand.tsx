import Link from "next/link";

/**
 * Brand lockup — circular monogram + wordmark.
 * `tone="footer"` uses the light-on-navy variant from the mockups.
 * The monogram's <text> inherits the serif family via `.brand-mark text`
 * in globals.css (next/font self-hosts the family, so it can't be named
 * inline as in the mockup SVG).
 */
export function Brand({ tone = "header" }: { tone?: "header" | "footer" }) {
  const onDark = tone === "footer";
  return (
    <Link
      className="brand"
      href="/"
      aria-label="Rothschild Brotherhood — home"
    >
      <svg className="brand-mark" viewBox="0 0 48 48" aria-hidden="true">
        <circle
          cx="24"
          cy="24"
          r="21.5"
          fill="none"
          stroke={onDark ? "#C9A24B" : "#B8935A"}
          strokeWidth="1.4"
        />
        <circle
          cx="24"
          cy="24"
          r="17.6"
          fill="none"
          stroke={onDark ? "#C9A24B" : "#B8935A"}
          strokeWidth="0.8"
          opacity="0.55"
        />
        <text
          x="24"
          y="29.6"
          textAnchor="middle"
          fontSize="16.5"
          fontWeight="600"
          letterSpacing="1.5"
          fill={onDark ? "#F7F3E8" : "#0B1F3A"}
        >
          RB
        </text>
      </svg>
      <span className="brand-name">Rothschild Brotherhood</span>
    </Link>
  );
}
