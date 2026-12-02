import React from 'react';
import './ProjectsSection.css';
import { setLinkedHover } from '../../../utils/flyNav';

/* Hovering or focusing a project row that has a figure in the 3D
   world (Nibbit's rabbit, uotani's koi pond) wakes that figure up. */
const linkHandlers = (id) =>
  id
    ? {
        onMouseEnter: (e) => setLinkedHover(id, e.currentTarget),
        onMouseLeave: () => setLinkedHover(null),
        onFocus: (e) => setLinkedHover(id, e.currentTarget),
        onBlur: (e) => {
          if (!e.currentTarget.contains(e.relatedTarget)) setLinkedHover(null);
        },
      }
    : {};

const projectsData = [
  {
    num: '01',
    title: 'Nibbit',
    description: 'Three tiny coding challenges a day. Download on iOS.',
    link: 'https://nibbit-landing.web.app',
    appStore: 'https://apps.apple.com/app/id6800445613',
    world: 'nibbit', // its rabbit stands in the 3D world beside this section
  },
  {
    num: '02',
    title: 'Sho AI',
    description: 'AI chatbot that answers questions about me.',
    link: 'https://sho-ai.vercel.app/',
  },
  {
    num: '03',
    title: 'uotani (魚谷)',
    description: 'Fishing web game featuring Japan',
    link: 'https://uotani.vercel.app/',
    world: 'uotani', // its koi pond lies in the 3D world beside this section
  },
];

const AppleGlyph = () => (
  <svg className="p-store-glyph" viewBox="0 0 24 24" aria-hidden="true">
    <path
      fill="currentColor"
      d="M16.37 12.6c-.02-2.3 1.88-3.4 1.97-3.46-1.07-1.57-2.74-1.78-3.33-1.8-1.42-.14-2.77.83-3.49.83-.72 0-1.83-.81-3.01-.79-1.55.02-2.98.9-3.78 2.28-1.61 2.8-.41 6.94 1.16 9.21.77 1.11 1.68 2.36 2.88 2.31 1.16-.05 1.6-.75 3-.75 1.4 0 1.79.75 3.01.73 1.25-.02 2.04-1.13 2.8-2.25.88-1.29 1.24-2.54 1.26-2.6-.03-.01-2.42-.93-2.47-3.71zM14.06 5.85c.64-.77 1.07-1.85.95-2.92-.92.04-2.03.61-2.69 1.38-.59.68-1.1 1.77-.97 2.82 1.03.08 2.07-.52 2.71-1.28z"
    />
  </svg>
);

const Arrow = () => (
  <svg className="p-arrow" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M7 17L17 7M17 7H7M17 7V17" />
  </svg>
);

/* Each band is a div with one link stretched over it (the project's
   site) so a second link — the App Store pill — can sit inside the
   same row without nesting anchors. */
export const ProjectsSection = () => (
  <div id="projects-main">
    <div className="projects-header">
      <h1>Projects</h1>
    </div>

    <div className="projects-bands">
      {projectsData.map((project) => (
        <div
          key={project.num}
          className={`p-band${project.appStore ? ' p-band--app' : ''}`}
          {...linkHandlers(project.world)}
        >
          <a
            className="p-band-link"
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${project.title} — visit site`}
          />
          <div className="p-band-flood" />
          <span className="p-num">{project.num}</span>
          <span className="p-title">{project.title}</span>
          <span className="p-desc">{project.description}</span>
          {project.appStore && (
            <a
              className="p-store"
              href={project.appStore}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Download ${project.title} on the App Store`}
            >
              <AppleGlyph />
              <span className="p-store-text">
                <span className="p-store-small">Download on the</span>
                <span className="p-store-big">App Store</span>
              </span>
            </a>
          )}
          <Arrow />
        </div>
      ))}
    </div>
  </div>
);
