import React, { useState } from "react";
import { motion } from "framer-motion";
import { portfolioData, type GalleryItem } from "../data/portfolioData";
import { EditableMediaFrame } from "./EditableMediaFrame";

const ease = [0.22, 1, 0.36, 1] as const;

const categories: Array<"All" | GalleryItem["category"]> = [
  "All",
  "Promotional Frames",
  "Instagram Reel Covers",
  "Behind the Scenes",
  "Business Content",
  "Personal Experiments",
  "Visual References",
];

export const CreativeGallery: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const { gallery } = portfolioData;

  const filteredItems =
    activeCategory === "All"
      ? gallery.items
      : gallery.items.filter((item) => item.category === activeCategory);

  return (
    <section id="selected-work" className="section section-divider">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.75, ease }}
          className="section-header-editorial"
        >
          <div>
            <span className="section-kicker">04 — CREATIVE PLAYGROUND</span>
            <h2 className="section-heading">{gallery.heading}</h2>
          </div>

          <div className="gallery-filter-bar" role="tablist" aria-label="Gallery categories">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={activeCategory === cat}
                onClick={() => setActiveCategory(cat)}
                className={`gallery-filter-btn ${
                  activeCategory === cat ? "is-active" : ""
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </motion.div>

        <div className="masonry-gallery">
          {filteredItems.map((item, idx) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.7, delay: idx * 0.05, ease }}
              className="masonry-item"
            >
              <div className="masonry-item__media">
                <EditableMediaFrame
                  src={item.mediaSrc}
                  mediaType={item.mediaType}
                  label={item.placeholderLabel}
                  instruction={item.placeholderHint}
                  aspectRatio={item.proportion}
                />
              </div>
              <div className="masonry-item__overlay">
                <span className="masonry-item__cat">{item.category}</span>
                <h3 className="masonry-item__title">{item.title}</h3>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};
