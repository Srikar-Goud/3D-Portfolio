import React, { useRef, useState } from 'react';
import { ArrowUpRight, Github, Search } from 'lucide-react';
import { projects } from './data';

const repositories = [
  [
    'OpsMind',
    'AI-assisted incident investigation and resolution history',
    'Apps',
  ],
  [
    'MindSync',
    'A hidden-role game for 3–8 players',
    'Apps',
    'https://mindsync-handshake.netlify.app/',
  ],
  [
    'SocialPage',
    'A social feed built with React, Express and MongoDB',
    'Apps',
    'https://social-page-sigma.vercel.app',
  ],
  [
    'Real-Time-Live-poll',
    'Live voting and moderation in PHP and MySQL',
    'Apps',
  ],
  ['mern-thinkboard', 'A full-stack notes app', 'Apps'],
  [
    'RPG-Game',
    'A browser-based role-playing game',
    'Apps',
    'https://srikar-goud.github.io/RPG-Game/',
  ],
  ...projects.map((p) => [
    p.github.split('/').pop(),
    p.subtitle,
    'Apps',
    p.href,
  ]),
  [
    '3D-Portfolio',
    'The portfolio you’re exploring',
    'Web',
    'https://3-d-portfolio-one-theta.vercel.app/',
  ],
  ['Portfolio', 'My earlier HTML portfolio', 'Web'],
  [
    'Html-with-CSS-Projects',
    'HTML and CSS examples',
    'Web',
    'https://html-with-css-projects.vercel.app',
  ],
  ['superrdev-patch-exercise', 'Full-stack task tracker exercise', 'Practice'],
  ['LeetCode', 'Algorithm practice in Java', 'Practice'],
  ['GFG', 'GeeksforGeeks solutions', 'Practice'],
  ['Java-Codes', 'Java programming examples', 'Practice'],
  ['JavaScript', 'String processing exercises', 'Practice'],
  ['BlackBucks', 'Coding exercises', 'Practice'],
  ['ConverseAilabs', 'Empty repository', 'Empty'],
  ['Fairway_Forward', 'Empty repository', 'Empty'],
];
const shots = projects.map((p) => p.images[0]);
function PhotoTrail() {
  const position = useRef({ x: -200, y: 0, index: 0 });
  function move(e) {
    if (
      e.pointerType !== 'mouse' ||
      matchMedia('(prefers-reduced-motion: reduce)').matches
    )
      return;
    const last = position.current;
    if (Math.hypot(e.clientX - last.x, e.clientY - last.y) < 95) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const card = e.currentTarget.querySelectorAll('img')[last.index];
    const angle = last.index % 2 ? 12 : -12;
    card.getAnimations().forEach((a) => a.cancel());
    const origin =
      'translate(' +
      (e.clientX - rect.left - 95) +
      'px,' +
      (e.clientY - rect.top - 58) +
      'px) rotate(' +
      angle +
      'deg)';
    card.animate(
      [
        { transform: origin + ' scale(.6)', opacity: 0 },
        { transform: origin, opacity: 1, offset: 0.18 },
        { transform: origin, opacity: 1, offset: 0.55 },
        { transform: origin + ' translateY(50px)', opacity: 0 },
      ],
      750,
    );
    position.current = {
      x: e.clientX,
      y: e.clientY,
      index: (last.index + 1) % shots.length,
    };
  }
  return (
    <div className="trail" onPointerMove={move} data-follow="Explore">
      {shots.map((src) => (
        <img key={src} alt="" src={src} loading="lazy" />
      ))}
      <h3>
        Project index<sup>{repositories.length}</sup>
      </h3>
    </div>
  );
}

export default function Archive() {
  const [expanded, setExpanded] = useState(false);
  const [query, setQuery] = useState('');
  const [group, setGroup] = useState('All');
  const rows = repositories.filter(
    ([name, description, type]) =>
      (group === 'All' || group === type) &&
      (name + ' ' + description)
        .toLowerCase()
        .includes(query.trim().toLowerCase()),
  );
  return (
    <div id="archive">
      <PhotoTrail />
      <div className="filters">
        <label>
          <Search size={17} />
          <input
            type="search"
            aria-label="Search repositories"
            placeholder="Search repositories"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </label>
        <div>
          {['All', 'Apps', 'Web', 'Practice', 'Empty'].map((type) => (
            <button
              key={type}
              aria-pressed={type === group}
              onClick={() => setGroup(type)}
            >
              {type}
            </button>
          ))}
        </div>
      </div>
      {!rows.length && (
        <p role="status">No matches. Try another project name or category.</p>
      )}
      {rows
        .slice(0, expanded || query || group !== 'All' ? rows.length : 5)
        .map(([name, description, type, url]) => (
          <div className="repo" key={name}>
            <a
              href={'https://github.com/Srikar-Goud/' + name}
              target="_blank"
              rel="noreferrer"
            >
              <Github size={18} />
              {name}
              <ArrowUpRight size={15} />
            </a>
            <span>{description}</span>
            {url && (
              <a
                href={url}
                target="_blank"
                rel="noreferrer"
                aria-label={'Open ' + name}
              >
                Live <ArrowUpRight size={16} />
              </a>
            )}
          </div>
        ))}
      {!query && group === 'All' && (
        <button
          className="more"
          aria-expanded={expanded}
          onClick={() => setExpanded(!expanded)}
        >
          {expanded
            ? 'Show fewer'
            : 'Show all ' + repositories.length + ' repositories'}
        </button>
      )}
    </div>
  );
}
