import React, { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Check, Copy } from "lucide-react";
import { portfolioData } from "../data/portfolioData";

const ease = [0.22, 1, 0.36, 1] as const;

export const Contact: React.FC = () => {
  const { brand } = portfolioData;
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(brand.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${brand.email}`;
    }
  };

  return (
    <>
      <section id="contact" className="wf-section wf-border-top">
        <div className="wf-container">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.65, ease }}
            className="wf-contact-grid"
          >
            <div className="wf-contact-left">
              <span className="wf-handwritten wf-contact-hand">Contact with me!</span>
              <h2 className="wf-contact-big">
                Let&rsquo;s
                <br />
                make something
              </h2>
              <div className="wf-contact-actions">
                <a href={`mailto:${brand.email}`} className="wf-btn wf-btn--primary">
                  <span>Send it</span>
                  <ArrowUpRight size={15} strokeWidth={1.75} />
                </a>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="wf-btn wf-btn--outline"
                >
                  {copied ? <Check size={14} /> : <Copy size={14} />}
                  <span>{copied ? "copied!" : brand.email}</span>
                </button>
              </div>
            </div>

            <div className="wf-contact-right">
              <div className="wf-contact-row">
                <span className="wf-mono-muted">NAME</span>
                <span>{brand.name}</span>
              </div>
              <div className="wf-contact-row">
                <span className="wf-mono-muted">LOCATION</span>
                <span>{brand.location}</span>
              </div>
              <div className="wf-contact-row">
                <span className="wf-mono-muted">EMAIL</span>
                <a href={`mailto:${brand.email}`} className="wf-link-inline">
                  {brand.email}
                </a>
              </div>
              <div className="wf-contact-row">
                <span className="wf-mono-muted">INSTAGRAM</span>
                <a
                  href={brand.instagramProfileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="wf-link-inline"
                >
                  <span>{brand.instagramHandle}</span>
                  <ArrowUpRight size={14} />
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <footer className="wf-footer wf-border-top">
        <div className="wf-container wf-footer__inner">
          <div className="wf-footer__brand">
            <span className="wf-status-dot" aria-hidden="true" />
            <span>Gracee Patidar &copy; {brand.year}</span>
          </div>
          <div className="wf-footer__links">
            <a href="#about">about</a>
            <a href="#experience">works</a>
            <a href="#selected-work">playground</a>
            <a href="#contact">contact</a>
          </div>
        </div>
      </footer>
    </>
  );
};
