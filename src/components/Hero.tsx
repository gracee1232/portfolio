import React from "react";
import { motion } from "framer-motion";
import { ArrowDownRight } from "lucide-react";
import { portfolioData } from "../data/portfolioData";
import { IdCard } from "./IdCard";

const ease = [0.22, 1, 0.36, 1] as const;

export const Hero: React.FC = () => {
  const { hero, brand } = portfolioData;

  return (
    <section id="top" className="wf-hero">
      <div className="wf-container">
        <div className="wf-hero__grid">
          <div className="wf-hero__left">
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease }}
              className="wf-handwritten wf-hero__greeting"
            >
              hello!!! have a nice day
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.08, ease }}
              className="wf-hero__title"
            >
              I&rsquo;m Gracee
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.16, ease }}
              className="wf-hero__subtitle"
            >
              A <span className="wf-highlight">Social Media Executive</span> &amp;{" "}
              Content Creator in {brand.location} who captures brand moments and
              makes visual storytelling simple.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.24, ease }}
              className="wf-hero__tags"
            >
              {hero.roles.map((role, idx) => (
                <motion.span
                  key={role}
                  initial={{ opacity: 0, scale: 0.94 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4, delay: 0.26 + idx * 0.06, ease }}
                  whileHover={{ y: -2 }}
                  className="wf-pill-mono"
                >
                  {role}
                </motion.span>
              ))}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.34, ease }}
              className="wf-hero__actions"
            >
              <a href="#experience" className="wf-btn wf-btn--primary">
                <span>explore my work</span>
                <ArrowDownRight size={15} strokeWidth={1.75} />
              </a>
              <a href="#contact" className="wf-btn wf-btn--outline">
                let&rsquo;s connect
              </a>
            </motion.div>
          </div>

          <div className="wf-hero__right">
            <IdCard />
          </div>
        </div>
      </div>
    </section>
  );
};
