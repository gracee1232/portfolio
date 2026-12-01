import React from "react";
import { motion } from "framer-motion";
import { portfolioData } from "../data/portfolioData";
import { EditableMediaFrame } from "./EditableMediaFrame";

const ease = [0.22, 1, 0.36, 1] as const;

export const About: React.FC = () => {
  const { about } = portfolioData;

  return (
    <section id="about" className="section section-divider">
      <div className="container">
        <div className="about-grid">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.75, ease }}
            className="about-media-col"
          >
            <EditableMediaFrame
              src={about.profilePhotoSrc}
              label={about.profilePhotoTitle}
              aspectLabel={about.profileAspectLabel}
              instruction={about.profilePhotoInstruction}
              aspectRatio="3/4"
              accept="image/*"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.75, delay: 0.1, ease }}
            className="about-copy-col"
          >
            <span className="section-kicker">01 — ABOUT</span>
            <h2 className="section-heading">{about.heading}</h2>

            <div className="about-paragraphs">
              {about.paragraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            <div className="about-meta">
              <div className="about-meta__item">
                <span className="meta-label">LOCATION</span>
                <span className="meta-value">{about.location}</span>
              </div>
              <div className="about-meta__item">
                <span className="meta-label">PROFESSIONAL FOCUS</span>
                <span className="meta-value">{about.focus}</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
