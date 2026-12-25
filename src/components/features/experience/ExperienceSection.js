import React from 'react';
import './ExperienceSection.css';
import { EXPERIENCE } from '../../../constants/content';
import { Reveal } from '../../shared/Reveal';

export const ExperienceSection = () => (
  <section id="log" className="log fn-wrap">
    <Reveal as="h2" className="fn-h2 log-title">
      Work <em>log</em>
    </Reveal>
    <ol className="log-list">
      {EXPERIENCE.map((job, i) => (
        <Reveal as="li" key={`${job.org}-${job.role}`} delay={i * 70} className="log-row">
          <span className={`log-dates${job.current ? ' is-current' : ''}`}>{job.dates}</span>
          <span className="log-role">
            {job.role} · {job.org}
          </span>
          {job.logo && (
            <a className="log-logo" href={job.link} target="_blank" rel="noopener noreferrer">
              <img src={job.logo} alt={job.org} />
            </a>
          )}
        </Reveal>
      ))}
    </ol>
  </section>
);
