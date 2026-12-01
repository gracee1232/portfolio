import React from "react";
import { MotionConfig } from "framer-motion";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { About } from "./components/About";
import { Experience } from "./components/Experience";
import { InstagramJourney } from "./components/InstagramJourney";
import { CreativeGallery } from "./components/CreativeGallery";
import { Skills } from "./components/Skills";
import { Process } from "./components/Process";
import { Contact } from "./components/Contact";

export const App: React.FC = () => {
  return (
    <MotionConfig reducedMotion="user">
      <div className="app-shell">
        <Navbar />
        <main>
          <Hero />
          <About />
          <Experience />
          <InstagramJourney />
          <CreativeGallery />
          <Skills />
          <Process />
          <Contact />
        </main>
      </div>
    </MotionConfig>
  );
};

export default App;
