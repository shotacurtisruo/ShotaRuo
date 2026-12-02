/* ============================================
   EXPERIENCE — CAREER TREE
   ============================================
   One trunk grows from the roots (where it started, 2023)
   up to "now". Each organisation is a branch off the trunk,
   alternating sides; each role there is a leaf. Roles still
   in progress get a filled, accent-coloured leaf.
   Order is newest at the top, like reading a tree from the
   crown down to the roots.

   The tree grows as it scrolls into view: the trunk draws
   down from "now", each branch reaches out when the trunk
   gets to it, then its card and leaves open. Progress is read
   from the flythrough camera each frame (the 3D tilt moves it
   with transforms, which intersection observers and screen
   positions don't follow reliably). It only ever grows, and
   with reduced motion it starts fully grown.
   ============================================ */

import './ExperienceSection.css';
import React, { useEffect, useRef } from 'react';
import { isRevealed } from '../../../utils/flyNav';
import { useHoverLens } from '../flythrough/useHoverLens';

const experienceTree = [
  {
    org: 'Buzzit',
    logo: '/images/buzzit.jpeg',
    span: '2025 — now',
    roles: [
      {
        role: 'Founding Engineer',
        team: 'Full-stack',
        dates: 'May 2025 – Present',
        current: true,
        description:
          "Rebuilt Buzzit, a campus marketplace, on Flutter + Firebase for iOS, Android and web. Set up the app's foundations and CI, built auth and server-side safety rules, and led the web app end to end.",
      },
    ],
  },
  {
    org: 'UC Davis',
    logo: '/images/ucdavis.png',
    logoShape: 'wide',
    span: '2025 — now',
    roles: [
      {
        role: 'Computer Technician',
        team: 'SOEIT',
        dates: 'Jan 2025 – Present',
        current: true,
        description: 'Assisted in tier 1 tech support, hardware management and client support',
      },
      {
        role: 'Student Helper',
        team: 'CPE IT',
        dates: 'May 2025 – Present',
        current: true,
        description:
          'Staffing the help desk, providing tier 1 computer support, moving computers, performing computer updates, and finding solutions to novel problems',
      },
    ],
  },
  {
    org: 'Narb',
    logo: '/images/narblogo.png',
    span: '2025 — 2026',
    roles: [
      {
        role: 'Project Lead',
        dates: 'Aug 2025 – Jan 2026',
        description:
          'Responsible for overseeing the planning, execution, and continuous improvement of the company website',
      },
      {
        role: 'Software Engineering Intern',
        dates: 'Jun – Aug 2025',
        description: 'Working on new upcoming tech products',
      },
    ],
  },
  {
    org: 'Pal AI',
    logo: '/images/PalAI.jpeg',
    span: '2025',
    roles: [
      {
        role: 'Front-end Developer Intern',
        dates: 'Jun – Aug 2025',
        description: 'Working on a startup webapp',
      },
    ],
  },
  {
    org: '#include',
    logo: '/images/include.png',
    logoShape: 'wide',
    span: '2023',
    roles: [
      {
        role: 'Software Developer',
        dates: 'Jan – Jun 2023',
        description: 'Developed scalable web applications',
      },
    ],
  },
];

const Roots = () => (
  <svg className="tree-roots" viewBox="0 0 160 56" aria-hidden="true">
    <path d="M80 0 C80 18 62 26 34 34 C22 38 12 46 6 54" />
    <path d="M80 0 C80 20 98 26 126 34 C138 38 148 46 154 54" />
    <path d="M80 0 C80 24 70 34 58 44 C52 49 48 52 46 56" />
    <path d="M80 0 C80 24 90 34 102 44 C108 49 112 52 114 56" />
    <path d="M80 0 L80 50" />
  </svg>
);

const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const useGrowOnScroll = (treeRef) => {
  useEffect(() => {
    const tree = treeRef.current;
    if (!tree) return undefined;
    const branches = Array.from(tree.querySelectorAll('.branch'));

    if (prefersReducedMotion()) {
      tree.style.setProperty('--grow', '1');
      branches.forEach((b) => b.classList.add('is-grown'));
      return undefined;
    }

    tree.style.setProperty('--grow', '0');
    tree.classList.add('tree--animate');
    let grow = 0;
    let raf = 0;

    /* The trunk reaches just past the newest branch to appear (and
       all the way to the roots once the last one has), measured
       in the tree's own untransformed layout so the 3D tilt
       can't make it run ahead of the branches. */
    const trunkTo = (b) =>
      b === branches[branches.length - 1]
        ? 1
        : Math.min(1, (b.offsetTop + b.offsetHeight * 0.5) / tree.offsetHeight);

    /* Branches grow strictly in order. The next one grows when its
       card is on screen above the line, or once the flythrough
       camera has passed it (a backstop for fast scrolls and jumps:
       everything before a revealed branch grows with it). */
    let next = 0;
    const onScreen = (b) => {
      const vh = window.innerHeight;
      const r = b.getBoundingClientRect();
      return r.height > 0 && r.top < vh * 0.8 && r.bottom > 0;
    };

    const tick = () => {
      let target = next;
      for (let k = branches.length - 1; k >= next; k -= 1) {
        if (isRevealed(branches[k])) {
          target = k + 1;
          break;
        }
      }
      if (target === next && next < branches.length && onScreen(branches[next])) {
        target = next + 1;
      }
      for (; next < target; next += 1) {
        branches[next].classList.add('is-grown');
        grow = Math.max(grow, trunkTo(branches[next]));
      }
      tree.style.setProperty('--grow', grow.toFixed(4));
      if (next >= branches.length) return; // fully grown: stop
      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [treeRef]);
};

/* Logo, name and the roles as leaves: shared by the card on the
   tree and the flat copy the hover lens pops up. */
const BranchCardBody = ({ branch }) => (
  <>
    <div className="branch-node">
      <span className={`branch-logo branch-logo--${branch.logoShape || 'square'}`}>
        <img src={branch.logo} alt="" />
      </span>
      <span className="branch-heading">
        <h3 className="branch-org">{branch.org}</h3>
        <span className="branch-span">{branch.span}</span>
      </span>
    </div>

    <ul className="leaves">
      {branch.roles.map((r, j) => (
        <li
          key={r.role}
          className={`leaf${r.current ? ' leaf--current' : ''}`}
          style={{ '--i': j }}
        >
          <span className="leaf-mark" aria-hidden="true" />
          <h4 className="leaf-role">{r.role}</h4>
          <p className="leaf-meta">
            {r.team && <span>{r.team} · </span>}
            {r.dates}
          </p>
          <p className="leaf-desc">{r.description}</p>
        </li>
      ))}
    </ul>
  </>
);

export const ExperienceSection = () => {
  const treeRef = useRef(null);
  useGrowOnScroll(treeRef);
  const lens = useHoverLens({ width: 500, className: 'exp-lens' });

  return (
    <div id="main">
      <div className="experience-header">
        <h1>Experience</h1>
      </div>

      <div className="tree" ref={treeRef}>
        <div className="tree-trunk" aria-hidden="true" />

        <div className="tree-crown" aria-hidden="true">
          <span className="tree-crown-dot" />
          now
        </div>

        <ol className="tree-branches">
          {experienceTree.map((branch, i) => (
            <li
              key={branch.org}
              className={`branch ${i % 2 === 0 ? 'branch--left' : 'branch--right'}`}
            >
              <span className="branch-limb" aria-hidden="true" />

              <div className="branch-card" {...lens.bind(i)}>
                <BranchCardBody branch={branch} />
              </div>
            </li>
          ))}
        </ol>

        <div className="tree-base">
          <Roots />
          <span className="tree-base-label">est. 2023</span>
        </div>
      </div>

      {lens.render((i) => (
        // reuses the tree's styles, laid out as a right-hand branch
        <div className="tree exp-lens-tree">
          <div className="branch branch--right">
            <div className="branch-card">
              <BranchCardBody branch={experienceTree[i]} />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};
