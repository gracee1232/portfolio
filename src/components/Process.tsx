import React from "react";
import { motion } from "framer-motion";
import { portfolioData } from "../data/portfolioData";

const ease = [0.22, 1, 0.36, 1] as const;

export const Process: React.FC = () => {
  const { process } = portfolioData;

  return (
    <section id="process" className="section section-divider">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.75, ease }}
          className="process-header"
        >
          <span className="section-kicker">06 — CREATIVE PROCESS</span>
          <h2 className="section-heading">{process.heading}</h2>
        </motion.div>

        <div className="process-timeline-wrap">
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.9, ease }}
            className="process-connector-line"
            aria-hidden="true"
          />

          <ol className="process-timeline">
            {process.steps.map((step, idx) => (
              <motion.li
                key={step.number}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.7, delay: idx * 0.08, ease }}
                className="process-node"
              >
                <div className="process-node__top">
                  <span className="process-node__dot" aria-hidden="true" />
                  <span className="process-node__num">{step.number}</span>
                </div>
                <h3 className="process-node__title">{step.title}</h3>
                <p className="process-node__desc">{step.description}</p>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
};
