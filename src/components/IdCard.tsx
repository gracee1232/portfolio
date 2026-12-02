import React from "react";
import { motion } from "framer-motion";
import { portfolioData } from "../data/portfolioData";
import { EditableMediaFrame } from "./EditableMediaFrame";

export const IdCard: React.FC = () => {
  const { hero, brand } = portfolioData;

  return (
    <div className="wf-id-stage">
      {/* Handwritten drag prompt */}
      <motion.span
        initial={{ opacity: 0, rotate: -6 }}
        animate={{ opacity: 1, rotate: -4 }}
        transition={{ duration: 0.6, delay: 0.5 }}
        className="wf-handwritten wf-id-drag-hint"
      >
        drag &amp; tilt me!
      </motion.span>

      {/* Lanyard strap + metal clip */}
      <div className="wf-lanyard" aria-hidden="true">
        <div className="wf-lanyard__strap" />
        <div className="wf-lanyard__clip" />
      </div>

      {/* Draggable + 3D Tiltable ID Card */}
      <motion.div
        drag
        dragConstraints={{ top: -35, bottom: 35, left: -35, right: 35 }}
        dragElastic={0.22}
        dragSnapToOrigin
        initial={{ opacity: 0, y: 24, rotate: -2 }}
        animate={{ opacity: 1, y: 0, rotate: 1.5 }}
        whileHover={{ rotate: 0, scale: 1.015, y: -4 }}
        whileDrag={{ scale: 1.03, rotate: -2.5, cursor: "grabbing" }}
        transition={{ type: "spring", stiffness: 260, damping: 20 }}
        className="wf-id-card"
      >
        <div className="wf-id-card__slot" aria-hidden="true" />

        <div className="wf-id-card__header">
          <div className="wf-id-card__brand">
            <span className="wf-status-dot" aria-hidden="true" />
            <span className="wf-mono-xs">CREATOR PASS</span>
          </div>
          <span className="wf-mono-xs">ID // 001</span>
        </div>

        <div className="wf-id-card__photo">
          <EditableMediaFrame
            src={hero.portraitSrc}
            label={hero.portraitTitle}
            aspectLabel={hero.portraitAspectLabel}
            instruction={hero.portraitInstruction}
            aspectRatio="4/5"
            accept="image/*"
          />
        </div>

        <div className="wf-id-card__info">
          <div className="wf-id-card__name-row">
            <h2 className="wf-id-card__name">{brand.name}</h2>
            <span className="wf-pill-highlight">OK</span>
          </div>
          <p className="wf-id-card__role">
            Social Media Executive &bull; Content Creator
          </p>

          <div className="wf-id-card__stats">
            <div>
              <span className="wf-mono-muted">SHOOTS</span>
              <span className="wf-mono-xs">04 PAID</span>
            </div>
            <div>
              <span className="wf-mono-muted">IG VIEWS</span>
              <span className="wf-mono-xs">130K+ / 30D</span>
            </div>
            <div>
              <span className="wf-mono-muted">BASE</span>
              <span className="wf-mono-xs">INDORE, IN</span>
            </div>
          </div>
        </div>

        <div className="wf-id-card__barcode" aria-hidden="true">
          <span />
          <span />
          <span />
          <span />
          <span />
          <span />
          <span />
          <span />
          <span />
          <span />
          <span />
          <span />
          <span />
          <span />
        </div>
      </motion.div>
    </div>
  );
};
