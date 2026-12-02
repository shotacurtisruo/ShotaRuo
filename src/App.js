/* ============================================
   MAIN APP COMPONENT
   ============================================ */

import './styles/layout/App.css';
import { useEffect, useState } from 'react';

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

/* Phones and other touch screens get the plain scrolling page. The
   flythrough turns the whole page into one 3D layer, which costs more
   graphics memory than phone browsers allow (iOS Safari kills the tab),
   and its hover features don't exist on touch anyway. */
const FLAT_QUERY = '(max-width: 767px), (hover: none)';
const useFlatPage = () => {
  const get = () => typeof window !== 'undefined' && window.matchMedia(FLAT_QUERY).matches;
  const [flat, setFlat] = useState(get);
  useEffect(() => {
    const mq = window.matchMedia(FLAT_QUERY);
    const on = () => setFlat(mq.matches);
    mq.addEventListener?.('change', on);
    return () => mq.removeEventListener?.('change', on);
  }, []);
  return flat;
};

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
  const flat = useFlatPage();
  const Page = flat ? FlatPage : Flythrough;

  return (
    <div className="App">
      <Header />

      <Page sections={SECTIONS}>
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
      </Page>
    </div>
  );
}

/* The same sections as a normal page, clear of the fixed header */
const FlatPage = ({ children }) => <main className="page-flat">{children}</main>;

export default App;
