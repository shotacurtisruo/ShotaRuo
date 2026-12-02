/* ============================================
   MAIN APP COMPONENT
   ============================================ */

import './styles/layout/App.css';

// Layout Components
import { Header } from './components/layout/Header';
import { Footer } from './components/layout/Footer';

// Feature Components
import { HeroSection } from './components/features/hero/HeroSection';
import { ExperienceSection } from './components/features/experience/ExperienceSection';
import { ProjectsSection } from './components/features/projects/ProjectsSection';
import { PhotoSection } from './components/features/photos/PhotoSection';
import { Flythrough } from './components/features/flythrough/Flythrough';

/* Order and labels for the flythrough's legend and call-outs.
   Ids must match the section elements below. */
const SECTIONS = [
  { id: 'animation', label: 'Home' },
  { id: 'experience', label: 'Experience' },
  { id: 'myprojects', label: 'Projects' },
  { id: 'photos', label: 'Photos' },
  { id: 'contact', label: 'Contact' },
];

/**
 * Main App Component
 *
 * Structure:
 * - Header: floating nav, stays flat above everything
 * - Flythrough: every section sits on one page that tilts back
 *   into a 3D world as you scroll (Hero → Experience → Projects
 *   → Photos → Footer)
 */
function App() {
  return (
    <div className="App">
      <Header />

      <Flythrough sections={SECTIONS}>
        <section id="animation">
          <HeroSection />
        </section>

        <section id="experience">
          <ExperienceSection />
        </section>

        <section id="myprojects">
          <ProjectsSection />
        </section>

        <PhotoSection />

        <div id="contact">
          <Footer />
        </div>
      </Flythrough>
    </div>
  );
}

export default App;
