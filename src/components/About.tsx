import React from "react";
import { motion } from "framer-motion";
import { portfolioData } from "../data/portfolioData";
import { EditableMediaFrame } from "./EditableMediaFrame";

const ease = [0.22, 1, 0.36, 1] as const;

export const About: React.FC = () => {
  const { about } = portfolioData;

  return (
    <section id="about" className="wf-section wf-border-top">
      <div className="wf-container">
        <div className="wf-about-grid">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.65, ease }}
            className="wf-frame-card"
          >
            <div className="wf-frame-card__bar">
              <span className="wf-mono-xs">i&rsquo;m gracee</span>
              <span className="wf-handwritten-sm">OK</span>
            </div>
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
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.65, delay: 0.08, ease }}
            className="wf-about-copy"
          >
            <span className="wf-mono-label">ABOUT ME</span>
            <h2 className="wf-h2">{about.heading}</h2>

            <div className="wf-about-paragraphs">
              {about.paragraphs.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>

            <div className="wf-about-meta">
              <div>
                <span className="wf-mono-muted">LOCATION</span>
                <p>{about.location}</p>
              </div>
              <div>
                <span className="wf-mono-muted">FOCUS</span>
                <p>{about.focus}</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
