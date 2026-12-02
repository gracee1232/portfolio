import React from "react";
import { motion } from "framer-motion";
import { portfolioData } from "../data/portfolioData";
import { EditableMediaFrame } from "./EditableMediaFrame";

const ease = [0.22, 1, 0.36, 1] as const;

export const CreativeGallery: React.FC = () => {
  const { gallery } = portfolioData;

  return (
    <section id="selected-work" className="wf-section wf-border-top">
      <div className="wf-container">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.65, ease }}
          className="wf-section__head"
        >
          <div>
            <span className="wf-mono-label">PLAYGROUND / 001 &mdash; 006</span>
            <h2 className="wf-h2">
              Things I pointed
              <br />
              my camera at
            </h2>
          </div>
          <p className="wf-handwritten wf-section__note">
            I really love capturing moments
          </p>
        </motion.div>

        <div className="wf-playground-grid">
          {gallery.items.map((item, idx) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: idx * 0.05, ease }}
              className={`wf-playground-item wf-playground-item--${item.sizeClass}`}
            >
              <div className="wf-playground-item__bar">
                <span className="wf-mono-xs">00{idx + 1}</span>
                <span className="wf-mono-muted">{item.category}</span>
              </div>

              <EditableMediaFrame
                src={item.mediaSrc}
                mediaType={item.mediaType}
                label={item.placeholderTitle}
                aspectLabel={item.aspectLabel}
                instruction={item.placeholderInstruction}
                aspectRatio={item.proportion}
              />

              <div className="wf-playground-item__foot">
                <span className="wf-playground-item__title">{item.title}</span>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};
