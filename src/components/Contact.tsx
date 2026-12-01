import React, { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Check, Copy } from "lucide-react";
import { portfolioData } from "../data/portfolioData";

const ease = [0.22, 1, 0.36, 1] as const;

export const Contact: React.FC = () => {
  const { brand, contact } = portfolioData;
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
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
      <section id="contact" className="section contact-section">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.8, ease }}
            className="contact-layout"
          >
            <div className="contact-headline-col">
              <span className="section-kicker">07 — CONTACT</span>
              <h2 className="contact-headline">
                <span>{contact.headlineLine1}</span>
                <br />
                <span className="contact-headline--italic">
                  {contact.headlineLine2}
                </span>
              </h2>

              <div className="contact-cta-row">
                <a
                  href={`mailto:${brand.email}`}
                  className="btn-editorial btn-editorial--primary"
                >
                  <span>{contact.ctaLabel}</span>
                  <ArrowUpRight size={16} strokeWidth={1.5} />
                </a>
              </div>
            </div>

            <div className="contact-details-col">
              <div className="contact-detail-row">
                <span className="meta-label">NAME</span>
                <span className="contact-detail-val">{brand.name}</span>
              </div>

              <div className="contact-detail-row">
                <span className="meta-label">LOCATION</span>
                <span className="contact-detail-val">{brand.location}</span>
              </div>

              <div className="contact-detail-row">
                <span className="meta-label">EMAIL</span>
                <div className="contact-email-wrap">
                  <a href={`mailto:${brand.email}`} className="contact-email-link">
                    {brand.email}
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="copy-email-btn"
                    aria-label="Copy email address"
                  >
                    {copied ? (
                      <>
                        <Check size={13} strokeWidth={1.75} />
                        <span>COPIED</span>
                      </>
                    ) : (
                      <>
                        <Copy size={13} strokeWidth={1.6} />
                        <span>COPY</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              <div className="contact-detail-row">
                <span className="meta-label">INSTAGRAM</span>
                <a
                  href={brand.instagramProfileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="editorial-link"
                >
                  <span>{brand.instagramHandlePlaceholder}</span>
                  <ArrowUpRight size={15} strokeWidth={1.5} />
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <footer className="site-footer">
        <div className="container footer-inner">
          <span>
            {brand.wordmark} &copy; {brand.year}
          </span>
          <span>SOCIAL MEDIA &middot; CONTENT &middot; CREATIVITY</span>
        </div>
      </footer>
    </>
  );
};
