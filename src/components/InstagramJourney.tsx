import React from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { portfolioData } from "../data/portfolioData";
import { EditableMediaFrame } from "./EditableMediaFrame";

const ease = [0.22, 1, 0.36, 1] as const;

export const InstagramJourney: React.FC = () => {
  const { instagram, brand } = portfolioData;

  return (
    <section id="instagram" className="wf-section wf-section--stone wf-border-top">
      <div className="wf-container">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.65, ease }}
          className="wf-ig-top"
        >
          <div>
            <span className="wf-mono-label">INSTAGRAM JOURNEY &middot; {brand.instagramHandle}</span>
            <div className="wf-ig-big-num">{instagram.bigNumber}</div>
            <div className="wf-ig-badges">
              <span className="wf-pill-highlight">{instagram.label}</span>
              <span className="wf-pill-mono">{instagram.timeframe}</span>
            </div>
          </div>

          <div className="wf-ig-copy">
            <p className="wf-handwritten wf-ig-hand">a fun experiment that took off</p>
            <p className="wf-ig-desc">{instagram.supportingText}</p>
            <a
              href={brand.instagramProfileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="wf-btn wf-btn--primary"
            >
              <span>visit {brand.instagramHandle}</span>
              <ArrowUpRight size={15} strokeWidth={1.75} />
            </a>
          </div>
        </motion.div>

        <div className="wf-ig-screenshots">
          {instagram.screenshots.map((shot) => (
            <div key={shot.id} className="wf-frame-card">
              <div className="wf-frame-card__bar">
                <span className="wf-mono-xs">{shot.title}</span>
              </div>
              <EditableMediaFrame
                src={shot.src}
                label={shot.title}
                aspectLabel={shot.aspectLabel}
                instruction={shot.instruction}
                aspectRatio="9/18"
                accept="image/*"
                objectFit="contain"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
