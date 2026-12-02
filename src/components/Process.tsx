import React from "react";
import { motion } from "framer-motion";
import { portfolioData } from "../data/portfolioData";

const ease = [0.22, 1, 0.36, 1] as const;

export const Process: React.FC = () => {
  const { process } = portfolioData;

  return (
    <section id="process" className="wf-section wf-border-top">
      <div className="wf-container">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.65, ease }}
          className="wf-section__head"
        >
          <div>
            <span className="wf-mono-label">WORKFLOW</span>
            <h2 className="wf-h2">{process.heading}</h2>
          </div>
          <span className="wf-handwritten wf-section__note">step by step</span>
        </motion.div>

        <ol className="wf-process-row">
          {process.steps.map((step, idx) => (
            <motion.li
              key={step.number}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.55, delay: idx * 0.06, ease }}
              className="wf-process-step"
            >
              <span className="wf-mono-xs">{step.number}</span>
              <h3 className="wf-process-step__title">{step.title}</h3>
              <p className="wf-process-step__desc">{step.description}</p>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
};
