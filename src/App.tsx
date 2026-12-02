import React from "react";
import { MotionConfig, motion, useScroll, useSpring } from "framer-motion";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { MarqueeStrip } from "./components/MarqueeStrip";
import { About } from "./components/About";
import { Experience } from "./components/Experience";
import { InstagramJourney } from "./components/InstagramJourney";
import { CreativeGallery } from "./components/CreativeGallery";
import { Skills } from "./components/Skills";
import { Process } from "./components/Process";
import { Contact } from "./components/Contact";

export const App: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 26,
    restDelta: 0.001,
  });

  return (
    <MotionConfig reducedMotion="user">
      <div className="app-shell">
        <motion.div className="wf-scroll-progress" style={{ scaleX }} aria-hidden="true" />
        <Navbar />
        <main>
          <Hero />
          <MarqueeStrip />
          <Experience />
          <InstagramJourney />
          <CreativeGallery />
          <About />
          <Skills />
          <Process />
          <Contact />
        </main>
      </div>
    </MotionConfig>
  );
};

export default App;
