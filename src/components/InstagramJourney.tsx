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
    <div className="wf-reel-card">
      <div className="wf-reel-card__bar">
        <span className="wf-mono-xs">REEL {reel.number}</span>
        {reel.videoSrc ? (
          <span className="wf-pill-highlight">LIVE</span>
        ) : (
          <button
            type="button"
            onClick={() => setIsPlaying((prev) => !prev)}
            className="wf-reel-toggle"
          >
            {isPlaying ? "COVER" : "PLAY"}
          </button>
        )}
      </div>

      <div className="wf-reel-box">
        {reel.videoSrc ? (
          <video
            src={reel.videoSrc}
            autoPlay
            muted
            loop
            playsInline
            controls
            preload="metadata"
            className="wf-reel-video"
          />
        ) : isPlaying && embedUrl ? (
          <div className="wf-reel-embed">
            <iframe
              src={embedUrl}
              title={reel.title}
              className="wf-reel-iframe"
              allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
              allowFullScreen
            />
            <button
              type="button"
              onClick={() => setIsPlaying(false)}
              className="wf-reel-close"
              aria-label={`Close ${reel.title}`}
            >
              <X size={14} strokeWidth={1.75} />
            </button>
          </div>
        ) : (
          <div className="wf-reel-cover">
            <EditableMediaFrame
              src={reel.coverSrc}
              label={reel.placeholderTitle}
              aspectLabel="4:5 REEL"
              instruction={reel.placeholderInstruction}
              aspectRatio="4/5"
              accept="image/*"
            />
            <button
              type="button"
              onClick={() => setIsPlaying(true)}
              className="wf-reel-play-btn"
              aria-label={`Play ${reel.title}`}
            >
              <Play size={13} strokeWidth={1.75} fill="currentColor" />
              <span>PLAY REEL</span>
            </button>
          </div>
        )}
      </div>

      <div className="wf-reel-card__foot">
        <a
          href={reel.url}
          target="_blank"
          rel="noopener noreferrer"
          className="wf-link-inline"
        >
          <span>open on instagram</span>
          <ArrowUpRight size={13} strokeWidth={1.75} />
        </a>
      </div>
    </div>
  );
};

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
            <span className="wf-mono-label">INSTAGRAM JOURNEY · {brand.instagramHandle}</span>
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

        <div className="wf-ig-reels-wrap">
          <div className="wf-ig-reels-head">
            <span className="wf-mono-label">LIVE REEL PLAYER · 001 — 004</span>
            <span className="wf-handwritten-sm">click play to watch inline</span>
          </div>
          <div className="wf-ig-reels-grid">
            {instagram.reels.map((reel) => (
              <ReelPlayerCard key={reel.id} reel={reel} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
