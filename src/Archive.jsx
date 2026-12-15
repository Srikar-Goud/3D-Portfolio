import React, { useRef, useState } from 'react';
import { ArrowUpRight, Github, Search } from 'lucide-react';
import { projects } from './data';

const featured = projects.map((p) => ({
  name: p.title,
  github: p.github,
  url: p.href,
  description: p.subtitle,
  decision: p.decision,
}));
const repositories = [
  featured[0],
  {
    name: 'MindSync',
    github: 'https://github.com/Srikar-Goud/MindSync',
    url: 'https://mindsync-handshake.netlify.app/',
    description: 'Multiplayer hidden-role game',
    decision:
      'One idle player could stall a round, so I gave each phase a server-side deadline and a default action for missing votes.',
  },
  {
    name: 'OpsMind',
    github: 'https://github.com/Srikar-Goud/OpsMind',
    description: 'AI incident investigation',
    decision:
      'To let engineers audit an AI suggestion later, I saved its supporting evidence alongside the recommendation.',
  },
  {
    name: 'Watch portfolio',
    github: 'https://github.com/Srikar-Goud/3D-Portfolio',
    description: 'Interactive portfolio',
    decision:
      'To keep keyboard and touch scrolling native, I tied the watch assembly to CSS scroll timelines and provided a static fallback.',
  },
  {
    name: 'LivePoll',
    github: 'https://github.com/Srikar-Goud/Real-Time-Live-poll',
    description: 'Live voting and moderation',
    decision:
      'To let someone correct a vote without counting it twice, I paired the moderator’s IP reset with a rollback of the old vote.',
  },
  featured[1],
  {
    name: 'TaskSocial',
    github: 'https://github.com/Srikar-Goud/SocialPage',
    url: 'https://social-page-sigma.vercel.app',
    description: 'TaskPlanet social feed assignment',
    decision:
      'The brief allowed only two MongoDB collections, so I embedded comments and likes in each post.',
  },
  ...featured.slice(2),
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
  const [query, setQuery] = useState('');
  const rows = repositories.filter(({ name, description, decision, github }) =>
    [name, description, decision, github.split('/').pop()]
      .join(' ')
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
            aria-label="Search projects"
            placeholder="Search projects"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </label>
        <span role="status">
          {rows.length} of {repositories.length} projects
        </span>
      </div>
      {!rows.length && <p>No matches. Try another name or keyword.</p>}
      {rows.map(({ name, description, decision, url, github }) => (
        <div className="repo" key={github}>
          <a href={github} target="_blank" rel="noreferrer">
            <Github size={18} />
            {name}
            <ArrowUpRight size={15} />
          </a>
          <span>
            <strong>{description}</strong>
            {decision}
          </span>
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
    </div>
  );
}
