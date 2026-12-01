import React from "react";
import { motion } from "framer-motion";
import { portfolioData } from "../data/portfolioData";
import { EditableMediaFrame } from "./EditableMediaFrame";

const ease = [0.22, 1, 0.36, 1] as const;

export const CreativeGallery: React.FC = () => {
  const { gallery } = portfolioData;

  return (
    <section id="selected-work" className="section section-divider">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.75, ease }}
          className="section-header-editorial"
        >
          <div>
            <span className="section-kicker">04 — CREATIVE GALLERY</span>
            <h2 className="section-heading">{gallery.heading}</h2>
          </div>
          <p className="section-supporting">
            A curated index of promotional frames, reel covers, and behind-the-scenes
            visual studies.
          </p>
        </motion.div>

        <div className="curated-gallery-grid">
          {gallery.items.map((item, idx) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.7, delay: idx * 0.04, ease }}
              className={`gallery-cell gallery-cell--${item.sizeClass}`}
            >
              <div className="gallery-cell__media">
                <EditableMediaFrame
                  src={item.mediaSrc}
                  mediaType={item.mediaType}
                  label={item.placeholderTitle}
                  aspectLabel={item.aspectLabel}
                  instruction={item.placeholderInstruction}
                  aspectRatio={item.proportion}
                />
              </div>

              <div className="gallery-cell__caption">
                <div className="gallery-cell__meta">
                  <span className="gallery-cell__index">{item.index}</span>
                  <span className="gallery-cell__cat">{item.category}</span>
                </div>
                <h3 className="gallery-cell__title">{item.title}</h3>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};
