import { MotionConfig } from "motion/react";
import { Education } from "./components/Education.tsx";
import { Footer } from "./components/Footer.tsx";
import { GridField } from "./components/GridField.tsx";
import { Hero } from "./components/Hero.tsx";
import { Nav } from "./components/Nav.tsx";
import { Places } from "./components/Places.tsx";
import { Projects } from "./components/Projects.tsx";
import { Skills } from "./components/Skills.tsx";
// import { Volunteering } from "./components/Volunteering.tsx";

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <GridField />
      <div id="top" className="relative z-10">
        <a className="skip-link" href="#content">
          Skip to content
        </a>
        <Nav />
        <main id="content">
          <Hero />
          <Projects />
          {/* <Volunteering /> */}
          <Education />
          <Skills />
          <Places />
        </main>
        <Footer />
      </div>
    </MotionConfig>
  );
}
