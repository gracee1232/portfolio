import React from "react";

const navLinks = [
  { label: "about", href: "#about" },
  { label: "works", href: "#experience" },
  { label: "instagram", href: "#instagram" },
  { label: "playground", href: "#selected-work" },
  { label: "contact", href: "#contact" },
];

export const Navbar: React.FC = () => {
  return (
    <>
      {/* Minimal top status bar */}
      <header className="wf-topbar">
        <div className="wf-container wf-topbar__inner">
          <a href="#top" className="wf-brand">
            <span className="wf-status-dot" aria-hidden="true" />
            <span>Gracee Patidar</span>
          </a>
          <span className="wf-mono-xs">INDORE, IN &bull; PORTFOLIO &rsquo;26</span>
        </div>
      </header>

      {/* Signature Framer Floating Bottom Pill Navbar */}
      <nav className="wf-floating-dock" aria-label="Primary Navigation">
        <a href="#top" className="wf-dock__brand">
          Gracee
        </a>
        <span className="wf-dock__sep" aria-hidden="true" />
        <div className="wf-dock__links">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} className="wf-dock__link">
              {link.label}
            </a>
          ))}
        </div>
      </nav>
    </>
  );
};
