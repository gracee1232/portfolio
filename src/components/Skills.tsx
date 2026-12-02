import React from "react";
import { motion } from "framer-motion";
import { portfolioData } from "../data/portfolioData";

const ease = [0.22, 1, 0.36, 1] as const;

export const Skills: React.FC = () => {
  const { skills } = portfolioData;

  return (
    <section id="skills" className="wf-section wf-border-top">
      <div className="wf-container">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.65, ease }}
          className="wf-section__head"
        >
          <div>
            <span className="wf-mono-label">CAPABILITIES</span>
            <h2 className="wf-h2">{skills.heading}</h2>
          </div>
          <span className="wf-handwritten wf-section__note">what i do best</span>
        </motion.div>

        <div className="wf-skills-grid">
          {skills.items.map((skill, idx) => (
            <motion.div
              key={skill.number}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.55, delay: idx * 0.04, ease }}
              className="wf-skill-box"
            >
              <span className="wf-mono-xs">{skill.number}</span>
              <h3 className="wf-skill-box__title">{skill.name}</h3>
              <p className="wf-skill-box__desc">{skill.note}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
