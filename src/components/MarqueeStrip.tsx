import React from "react";

const items = [
  "SOCIAL MEDIA EXECUTIVE",
  "VIDEO SHOOTING",
  "CONTENT CAPTURE",
  "130K+ IG VIEWS",
  "04 PAID SHOOTS",
  "@GRACIIECORE",
  "INDORE, INDIA",
  "VISUAL STORYTELLING",
];

export const MarqueeStrip: React.FC = () => {
  return (
    <div className="wf-marquee" aria-hidden="true">
      <div className="wf-marquee__track">
        {[...items, ...items, ...items].map((text, idx) => (
          <span key={idx} className="wf-marquee__item">
            <span className="wf-marquee__dot" />
            <span>{text}</span>
          </span>
        ))}
      </div>
    </div>
  );
};
