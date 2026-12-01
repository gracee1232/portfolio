import React from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { portfolioData } from "../data/portfolioData";
import { EditableMediaFrame } from "./EditableMediaFrame";

const ease = [0.22, 1, 0.36, 1] as const;

export const InstagramJourney: React.FC = () => {
  const { instagram, brand } = portfolioData;

  return (
    <section id="instagram" className="section section-sage">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.75, ease }}
          className="ig-hero-row"
        >
          <div className="ig-stat-block">
            <span className="section-kicker">{instagram.eyebrow}</span>
            <div className="ig-oversized-number">{instagram.bigNumber}</div>
            <div className="ig-stat-labels">
              <span className="ig-stat-label">{instagram.label}</span>
              <span className="ig-stat-timeframe">{instagram.timeframe}</span>
            </div>
          </div>

          <div className="ig-narrative-block">
            <p className="ig-supporting-text">{instagram.supportingText}</p>
            <div className="ig-account-link-wrap">
              <a
                href={brand.instagramProfileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="editorial-link"
              >
                <span>INSTAGRAM ACCOUNT ({brand.instagramHandlePlaceholder})</span>
                <ArrowUpRight size={16} strokeWidth={1.5} />
              </a>
              <span className="ig-link-note">
                Update your profile URL in <code>src/data/portfolioData.ts</code>
              </span>
            </div>
          </div>
        </motion.div>

        {/* Insights Screenshot Placeholders */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.75, delay: 0.1, ease }}
          className="ig-screenshots-grid"
        >
          {instagram.screenshots.map((shot) => (
            <div key={shot.id} className="ig-screenshot-item">
              <EditableMediaFrame
                src={shot.src}
                label={shot.label}
                instruction={shot.hint}
                aspectRatio="9/14"
                accept="image/*"
                darkSurface
              />
            </div>
          ))}
        </motion.div>

        {/* 4 Live Instagram Reels Showcase */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.75, delay: 0.15, ease }}
          className="ig-reels-section"
        >
          <div className="ig-reels-header">
            <span className="section-kicker">REEL ARCHIVE &amp; POST PREVIEWS</span>
            <p className="ig-reels-note">
              Direct links to published Instagram Reels with editable cover placeholders.
            </p>
          </div>

          <div className="ig-reels-grid">
            {instagram.reels.map((reel) => (
              <div key={reel.id} className="ig-reel-column">
                <EditableMediaFrame
                  src={reel.coverSrc}
                  label={reel.placeholderLabel}
                  instruction="Add reel cover (4:5)"
                  aspectRatio="4/5"
                  accept="image/*"
                  darkSurface
                />
                <div className="ig-reel-meta">
                  <span className="ig-reel-num">{reel.number}</span>
                  <a
                    href={reel.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ig-reel-link"
                  >
                    <span>WATCH ON INSTAGRAM</span>
                    <ArrowUpRight size={14} strokeWidth={1.6} />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};
