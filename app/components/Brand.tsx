import Link from "next/link";

/**
 * Brand lockup — circular monogram + wordmark.
 * Colours are driven by CSS (currentColor + the .brand-mark rules in
 * design-system.css), so the mark follows the header / footer / section
 * context automatically.
 */
export function Brand({ onClick }: { onClick?: () => void }) {
  return (
    <Link
      className="brand"
      href="/"
      aria-label="Rothschild Brotherhood — home"
      onClick={onClick}
    >
      <svg className="brand-mark" viewBox="0 0 48 48" aria-hidden="true">
        <circle cx="24" cy="24" r="21.5" fill="none" stroke="currentColor" strokeWidth="1.4" />
        <circle cx="24" cy="24" r="17.6" fill="none" stroke="currentColor" strokeWidth="0.8" opacity="0.55" />
        <text x="24" y="29.6" textAnchor="middle" fontSize="16.5" fontWeight="600" letterSpacing="1.5">
          RB
        </text>
      </svg>
      <span className="brand-name">Rothschild Brotherhood</span>
    </Link>
  );
}
