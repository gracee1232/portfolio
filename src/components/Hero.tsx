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
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease }}
          className="eyebrow"
        >
          {hero.eyebrow}
        </motion.p>

        <div className="hero-layout">
          <div className="hero-typography">
            <div className="hero-name-row">
              <motion.span
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.08, ease }}
                className="hero-name"
              >
                {brand.wordmark}
              </motion.span>
            </div>

            <h1 className="hero-headline">
              <span className="line-mask">
                <motion.span
                  initial={{ y: "100%", opacity: 0 }}
                  animate={{ y: "0%", opacity: 1 }}
                  transition={{ duration: 0.85, delay: 0.14, ease }}
                  className="line-inner"
                >
                  {hero.headlineLine1}
                </motion.span>
              </span>
              <span className="line-mask">
                <motion.span
                  initial={{ y: "100%", opacity: 0 }}
                  animate={{ y: "0%", opacity: 1 }}
                  transition={{ duration: 0.85, delay: 0.24, ease }}
                  className="line-inner hero-headline--italic"
                >
                  {hero.headlineLine2}
                </motion.span>
              </span>
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.34, ease }}
              className="hero-description"
            >
              {hero.description}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.42, ease }}
              className="hero-actions"
            >
              <a href="#selected-work" className="btn-editorial btn-editorial--primary">
                <span>{hero.primaryCta}</span>
                <ArrowDownRight size={16} strokeWidth={1.5} />
              </a>
              <a href="#contact" className="btn-editorial btn-editorial--secondary">
                {hero.secondaryCta}
              </a>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.25, ease }}
            className="hero-portrait-col"
          >
            <div className="hero-portrait-wrapper">
              <EditableMediaFrame
                src={hero.portraitSrc}
                label={hero.portraitLabel}
                instruction={hero.portraitInstruction}
                aspectRatio="4/5"
                accept="image/*"
              />
              <div className="hero-portrait-caption">
                <span>PORTRAIT / 00</span>
                <span>{brand.location.toUpperCase()}</span>
              </div>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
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
