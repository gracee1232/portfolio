import React, { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Play, X } from "lucide-react";
import { portfolioData, type InstagramReel } from "../data/portfolioData";
import { EditableMediaFrame } from "./EditableMediaFrame";

const ease = [0.22, 1, 0.36, 1] as const;

function getInstagramEmbedUrl(url: string): string | null {
  const match = url.match(/instagram\.com\/(?:reel|p)\/([^/?#]+)/i);
  if (!match?.[1]) return null;
  return `https://www.instagram.com/reel/${match[1]}/embed/`;
}

const ReelPlayerCard: React.FC<{ reel: InstagramReel }> = ({ reel }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const embedUrl = getInstagramEmbedUrl(reel.url);

  return (
    <div className="ig-reel-column">
      <div className="reel-player-box">
        {isPlaying && embedUrl ? (
          <div className="reel-embed-wrap">
            <iframe
              src={embedUrl}
              title={reel.title}
              className="reel-embed-iframe"
              allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
              allowFullScreen
            />
            <button
              type="button"
              onClick={() => setIsPlaying(false)}
              className="reel-close-btn"
              aria-label={`Close ${reel.title} player`}
              title="Back to cover"
            >
              <X size={14} strokeWidth={1.75} />
            </button>
          </div>
        ) : (
          <div className="reel-cover-trigger">
            <EditableMediaFrame
              src={reel.coverSrc}
              label={reel.placeholderLabel}
              instruction="Add reel cover (4:5)"
              aspectRatio="4/5"
              accept="image/*"
              darkSurface
            />
            <button
              type="button"
              onClick={() => setIsPlaying(true)}
              className="reel-play-overlay"
              aria-label={`Play ${reel.title}`}
            >
              <span className="reel-play-circle">
                <Play size={18} strokeWidth={1.6} fill="currentColor" />
              </span>
              <span className="reel-play-label">PLAY REEL</span>
            </button>
          </div>
        )}
      </div>

      <div className="ig-reel-meta">
        <span className="ig-reel-num">{reel.number}</span>
        <div className="ig-reel-actions">
          <button
            type="button"
            onClick={() => setIsPlaying((prev) => !prev)}
            className="ig-reel-toggle-btn"
          >
            {isPlaying ? "SHOW COVER" : "PLAY INLINE"}
          </button>
          <a
            href={reel.url}
            target="_blank"
            rel="noopener noreferrer"
            className="ig-reel-link"
          >
            <span>INSTAGRAM</span>
            <ArrowUpRight size={14} strokeWidth={1.6} />
          </a>
        </div>
      </div>
    </div>
  );
};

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
            <span className="section-kicker">REEL ARCHIVE &amp; LIVE PLAYER</span>
            <p className="ig-reels-note">
              Click any reel cover to play it directly on the page or open on Instagram.
            </p>
          </div>

          <div className="ig-reels-grid">
            {instagram.reels.map((reel) => (
              <ReelPlayerCard key={reel.id} reel={reel} />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};
