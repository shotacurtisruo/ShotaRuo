/* ============================================
   SITE CONTENT
   Everything the page says lives here, so copy
   changes don't mean touching components.
   ============================================ */

export const SOCIAL_LINKS = {
  github: 'https://github.com/shotacurtisruo',
  linkedin: 'https://www.linkedin.com/in/shota-ruo-1869b7244/',
  instagram: 'https://www.instagram.com/shota_ruo/',
};

export const NAV_LINKS = [
  { id: 'nibbit', label: 'Nibbit' },
  { id: 'moollion', label: 'Moollion' },
  { id: 'work', label: 'Work' },
  { id: 'log', label: 'Log' },
];

export const REAZON = {
  name: 'Reazon Holdings, Inc.',
  link: 'https://reazon.jp/',
  logo: '/images/reazon.svg',
};

export const TICKER = [
  'Incoming Software Engineer at Reazon Holdings',
  'Founding Engineer at Buzzit',
  'Nibbit on the App Store',
  'UC Davis alum, Statistical Data Science',
  'Moollion, the daily Davis trivia game',
  'Flutter · React · Firebase · Python',
];

export const NIBBIT = {
  link: 'https://nibbit-landing.web.app',
  appStore: 'https://apps.apple.com/app/id6800445613',
  mascot: '/images/nibbit/mascot.png',
  screens: [
    { src: '/images/nibbit/1-today.webp', alt: "Nibbit's Today screen listing the day's puzzles", caption: 'A fresh set of puzzles every day' },
    { src: '/images/nibbit/2-run.webp', alt: 'A Nibbit puzzle board with Python code guiding the bunny', caption: 'Write real Python to move the bunny' },
    { src: '/images/nibbit/3-solved.webp', alt: 'Nibbit solved screen with three stars', caption: 'Fewer runs, more stars' },
    { src: '/images/nibbit/4-levelup.webp', alt: 'Nibbit level up screen', caption: 'Level up and unlock new looks' },
    { src: '/images/nibbit/5-friends.webp', alt: 'Nibbit friends leaderboard', caption: 'Race your friends on every board' },
  ],
};

/* The game itself is published into public/moollion from its own project. */
export const MOOLLION = {
  link: '/moollion/',
};

export const PROJECTS = [
  { title: 'Sho AI', italic: 'Sho', rest: ' AI', description: 'A chatbot that answers questions about me.', link: 'https://sho-ai.vercel.app/' },
  { title: 'What’s Yo ETA', rest: 'What’s Yo ETA', description: 'A Claude Code plugin that shows what your agents are doing and when they’ll be done.', link: 'https://github.com/shotacurtisruo/whats-yo-eta' },
];

export const EXPERIENCE = [
  { dates: 'Incoming', role: 'Software Engineer', org: REAZON.name, logo: REAZON.logo, link: REAZON.link, current: true },
  { dates: '2025 → now', role: 'Founding Engineer', org: 'Buzzit', current: true },
  { dates: '2025 → Dec 2026', role: 'Computer Technician', org: 'UC Davis School of Education' },
  { dates: '2025 → 2026', role: 'Project Lead, SWE Intern', org: 'Narb' },
  { dates: '2025', role: 'Front-end Intern', org: 'Pal AI' },
  { dates: '2023', role: 'Software Developer', org: '#include' },
];

export const PHOTOS = [
  { src: '/images/photos/IMG_1073.webp', label: 'Brothers', alt: 'Three brothers at graduation' },
  { src: '/images/photos/IMG_1590_Original.webp', label: 'Japan', alt: 'Shrine steps in Japan' },
  { src: '/images/photos/lakeside.webp', label: 'Lakeside', alt: 'A swan on a lake below big summer clouds, with swan boats docked behind' },
  { src: '/images/photos/castle.webp', label: 'Castle', alt: 'A Japanese castle with green roofs on a tall stone base' },
  { src: '/images/photos/ricefields.webp', label: 'Rice fields', alt: 'Golden rice fields and a village below forested hills' },
  { src: '/images/photos/IMG_3746.webp', label: 'Elsie', alt: 'Elsie the dog in a car seat' },
  { src: '/images/photos/trail.webp', label: 'Trail', alt: 'Elsie smiling on a dirt trail in green hills' },
  { src: '/images/photos/IMG_3731.webp', label: 'Hoops', alt: 'Basketball hoop at sunset' },
  { src: '/images/photos/IMG_2842.webp', label: 'Lake', alt: 'Snowy lake from above' },
  { src: '/images/photos/IMG_3812.webp', label: 'Team', alt: 'Basketball team in a gym' },
];
