import React from 'react';
import './ProjectsSection.css';
import { PROJECTS } from '../../../constants/content';
import { Reveal } from '../../shared/Reveal';

export const ProjectsSection = () => (
  <section id="work" className="projects fn-wrap">
    <Reveal className="projects-head">
      <h2 className="fn-h2">
        More things I've <em>made</em>
      </h2>
      <span className="fn-mono projects-count">02 — 03</span>
    </Reveal>

    <ul className="projects-list">
      {PROJECTS.map((p, i) => (
        <Reveal as="li" key={p.title} delay={i * 90}>
          <a className="project-row" href={p.link} target="_blank" rel="noreferrer">
            <span className="fn-mono project-num">{String(i + 2).padStart(2, '0')}</span>
            <span className="project-title">
              {p.italic && <em>{p.italic}</em>}
              {p.rest}
              {p.accent && <span className="project-accent">{p.accent}</span>}
            </span>
            <span className="project-desc">{p.description}</span>
            <span className="project-arrow" aria-hidden="true">→</span>
          </a>
        </Reveal>
      ))}
    </ul>
  </section>
);
