/* ============================================
   MAIN APP COMPONENT — "Field Notes"
   A cinematic one-pager: photo hero, featured
   Nibbit carousel, Moollion ride, projects, work log, photos.
   ============================================ */

import './styles/layout/App.css';
import { useCallback, useState } from 'react';

import { Header, Footer } from './components/layout';
import {
  HeroSection,
  NibbitSection,
  MoollionSection,
  ProjectsSection,
  ExperienceSection,
  PhotoSection,
} from './components/features';
import { ResumeModal } from './components/shared/ResumeModal';
import { useScrollProgress } from './hooks/useScrollProgress';

function App() {
  const [resumeOpen, setResumeOpen] = useState(false);
  const openResume = useCallback(() => setResumeOpen(true), []);
  const closeResume = useCallback(() => setResumeOpen(false), []);
  useScrollProgress();

  return (
    <div className="App">
      <div className="fn-progress" aria-hidden="true" />
      <Header onResume={openResume} />

      <main>
        <HeroSection onResume={openResume} />
        <NibbitSection />
        <MoollionSection />
        <ProjectsSection />
        <ExperienceSection />
        <PhotoSection />
      </main>

      <Footer onResume={openResume} />
      {resumeOpen && <ResumeModal onClose={closeResume} />}
    </div>
  );
}

export default App;
