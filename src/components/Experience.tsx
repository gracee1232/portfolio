import React from "react";
import { motion } from "framer-motion";
import { portfolioData } from "../data/portfolioData";
import { EditableMediaFrame } from "./EditableMediaFrame";

const ease = [0.22, 1, 0.36, 1] as const;

export const Experience: React.FC = () => {
  const { experience } = portfolioData;

  return (
    <section id="experience" className="section section-divider">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.75, ease }}
          className="section-header-editorial"
        >
          <div>
            <span className="section-kicker">02 — SELECTED CASE STUDIES</span>
            <h2 className="section-heading">{experience.heading}</h2>
          </div>
          <p className="section-supporting">{experience.supportingText}</p>
        </motion.div>

        <div className="experience-editorial-list">
          {experience.projects.map((project, index) => {
            const isEven = index % 2 === 1;
            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.75, delay: 0.06, ease }}
                className={`experience-row ${isEven ? "experience-row--reverse" : ""}`}
              >
                <div className="experience-row__media">
                  <EditableMediaFrame
                    src={project.mediaSrc}
                    mediaType={project.mediaType}
                    label={project.placeholderTitle}
                    aspectLabel={project.aspectLabel}
                    instruction={project.placeholderInstruction}
                    aspectRatio={project.aspect}
                  />
                </div>

                <div className="experience-row__content">
                  <div className="experience-row__top">
                    <span className="project-index">{project.number}</span>
                    <span className="project-category">{project.category}</span>
                  </div>

                  <h3 className="project-headline">{project.title}</h3>

                  <p className="project-description">{project.description}</p>

                  <dl className="project-credits">
                    <div className="project-credit-row">
                      <dt>Contribution</dt>
                      <dd>{project.contribution}</dd>
                    </div>
                    <div className="project-credit-row">
                      <dt>Editing</dt>
                      <dd>{project.editing}</dd>
                    </div>
                  </dl>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
