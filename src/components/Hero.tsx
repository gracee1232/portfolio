import React from "react";
import { motion } from "framer-motion";
import { ArrowDownRight } from "lucide-react";
import { portfolioData } from "../data/portfolioData";
import { EditableMediaFrame } from "./EditableMediaFrame";

const ease = [0.22, 1, 0.36, 1] as const;

export const Hero: React.FC = () => {
  const { hero, brand } = portfolioData;

  return (
    <section id="top" className="hero-section">
      <div className="container">
        <div className="hero-layout">
          <div className="hero-typography">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease }}
              className="hero-identity-block"
            >
              <span className="hero-name">{brand.wordmark}</span>
              <ul className="hero-roles-list" aria-label="Roles">
                {hero.roles.map((role) => (
                  <li key={role}>{role}</li>
                ))}
              </ul>
            </motion.div>

            <h1 className="hero-headline">
              <span className="line-mask">
                <motion.span
                  initial={{ y: "100%", opacity: 0 }}
                  animate={{ y: "0%", opacity: 1 }}
                  transition={{ duration: 0.85, delay: 0.12, ease }}
                  className="line-inner"
                >
                  {hero.headlineLine1}
                </motion.span>
              </span>
              <span className="line-mask">
                <motion.span
                  initial={{ y: "100%", opacity: 0 }}
                  animate={{ y: "0%", opacity: 1 }}
                  transition={{ duration: 0.85, delay: 0.22, ease }}
                  className="line-inner hero-headline--italic"
                >
                  {hero.headlineLine2}
                </motion.span>
              </span>
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.32, ease }}
              className="hero-description"
            >
              {hero.intro}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.4, ease }}
              className="hero-actions"
            >
              <a href="#selected-work" className="btn-editorial btn-editorial--primary">
                <span>{hero.primaryCta}</span>
                <ArrowDownRight size={15} strokeWidth={1.5} />
              </a>
              <a href="#contact" className="btn-editorial btn-editorial--secondary">
                {hero.secondaryCta}
              </a>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.2, ease }}
            className="hero-portrait-col"
          >
            <div className="hero-portrait-stage">
              <div className="hero-portrait-frame">
                <EditableMediaFrame
                  src={hero.portraitSrc}
                  label={hero.portraitTitle}
                  aspectLabel={hero.portraitAspectLabel}
                  instruction={hero.portraitInstruction}
                  aspectRatio="4/5"
                  accept="image/*"
                />
              </div>
              <span className="hero-vertical-location" aria-label="Location">
                {brand.location.toUpperCase()}
              </span>
            </div>

            <div className="hero-portrait-caption">
              <span>PORTFOLIO EDITION</span>
              <span>{hero.pageNumber}</span>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.55 }}
          className="scroll-indicator"
        >
          <span className="scroll-indicator__line" aria-hidden="true" />
          <a href="#about" className="scroll-indicator__text">
            SCROLL TO EXPLORE
          </a>
        </motion.div>
      </div>
    </section>
  );
};
