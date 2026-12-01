import React from "react";
import { motion } from "framer-motion";
import { portfolioData } from "../data/portfolioData";

const ease = [0.22, 1, 0.36, 1] as const;

export const Skills: React.FC = () => {
  const { skills } = portfolioData;

  return (
    <section id="skills" className="section section-divider">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.75, ease }}
          className="skills-layout"
        >
          <div className="skills-intro-col">
            <span className="section-kicker">05 — CAPABILITIES</span>
            <h2 className="section-heading">{skills.heading}</h2>
          </div>

          <div className="skills-list-col">
            {skills.items.map((skill, idx) => (
              <motion.div
                key={skill.number}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.65, delay: idx * 0.05, ease }}
                className="skill-row"
              >
                <span className="skill-row__num">{skill.number}</span>
                <div className="skill-row__body">
                  <h3 className="skill-row__name">{skill.name}</h3>
                  <p className="skill-row__note">{skill.note}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};
