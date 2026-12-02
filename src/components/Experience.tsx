import React from "react";
import { motion } from "framer-motion";
import { portfolioData } from "../data/portfolioData";
import { EditableMediaFrame } from "./EditableMediaFrame";

const ease = [0.22, 1, 0.36, 1] as const;

export const Experience: React.FC = () => {
  const { experience } = portfolioData;

  return (
    <section id="experience" className="wf-section wf-border-top">
      <div className="wf-container">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.65, ease }}
          className="wf-section__head"
        >
          <div>
            <span className="wf-mono-label">Selected work &mdash; 4 paid shoots</span>
            <h2 className="wf-h2">Experience in the frame</h2>
          </div>
          <p className="wf-handwritten wf-section__note">
            a little showcase of my shoots
          </p>
        </motion.div>

        <div className="wf-projects-grid">
          {experience.projects.map((project, idx) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.65, delay: idx * 0.06, ease }}
              className="wf-project-card"
            >
              <div className="wf-project-card__top">
                <span className="wf-mono-xs">00{idx + 1}</span>
                <span className="wf-pill-mono">{project.category}</span>
              </div>

              <EditableMediaFrame
                src={project.mediaSrc}
                mediaType={project.mediaType}
                label={project.placeholderTitle}
                aspectLabel={project.aspectLabel}
                instruction={project.placeholderInstruction}
                aspectRatio={project.aspect}
              />

              <div className="wf-project-card__body">
                <h3 className="wf-project-card__title">{project.title}</h3>
                <p className="wf-project-card__desc">{project.description}</p>

                <div className="wf-project-card__credits">
                  <div>
                    <span className="wf-mono-muted">CONTRIBUTION</span>
                    <span>{project.contribution}</span>
                  </div>
                  <div>
                    <span className="wf-mono-muted">EDITING</span>
                    <span>{project.editing}</span>
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};
