import React, { useState, useRef, useEffect, useLayoutEffect } from 'react';
import { createRoot } from 'react-dom/client';
import {
  ArrowUpRight,
  ArrowUp,
  ArrowDown,
  FileText,
  Github,
  Linkedin,
  Mail,
  Menu,
  X,
  ChevronLeft,
  ChevronRight,
  Layers,
  Code2,
  BrainCircuit,
  Plus,
  Minus,
  Expand,
} from 'lucide-react';
import '@fontsource-variable/geist';
import { openHero } from './openHero';
import { LocalTime, Watch } from './Watch';
import { Part } from './Movement';
import WatchStudio, { savedFace } from './WatchStudio';
import '@fontsource/ibm-plex-mono/latin-400.css';
import {
  projects,
  skills,
  experience,
  education,
  codingPlatforms,
  certificates,
} from './data';
import { Sunset, Motion } from './Motion';
import Archive from './Archive';

import './styles.css';
import './effects.css';
import './scroll.css';
import './watch-studio.css';
import './assembly.css';

const resume = '/Nemuri-Srikar-Goud-Resume.pdf';
const email = 'nemurisrikargoud@gmail.com';
const links = {
  work: 'Work',
  about: 'About',
  experience: 'Experience',
  playground: 'Playground',
};
function Header() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('top');
  const button = useRef(null);
  useEffect(() => {
    const sections = [...document.querySelectorAll('main > section, #archive')];
    let positions = [];
    function measure() {
      positions = sections.map((section) => ({
        id: section.id,
        top: section.getBoundingClientRect().top + scrollY,
      }));
      update();
    }
    function update() {
      setActive(
        positions
          .filter((s) => s.top <= scrollY + window.innerHeight * 0.32)
          .at(-1)?.id || 'top',
      );
    }
    const observer = new ResizeObserver(measure);
    sections.forEach((s) => observer.observe(s));
    measure();
    window.addEventListener('scroll', update);
    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', update);
    };
  }, []);
  return (
    <header
      className={
        (open ? 'expanded ' : '') + (active === 'top' ? 'start' : 'scrolled')
      }
      onKeyDown={(e) => {
        if (e.key === 'Escape') {
          setOpen(false);
          button.current.focus();
        }
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false);
      }}
    >
      <div
        className="bar wrap"
        onClick={(e) => {
          if (e.target.closest('a')) setOpen(false);
        }}
      >
        <a className="logo" href="#top">
          NSG<span>.</span>
        </a>
        <a className="btn talk" href="#contact">
          Get in touch <ArrowUpRight size={17} />
        </a>
        <button
          className="toggle"
          ref={button}
          aria-label="Toggle navigation"
          aria-expanded={open}
          aria-controls="navigation"
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
        <nav id="navigation">
          {Object.entries(links).map(([id, label]) => (
            <a
              key={id}
              href={'#' + id}
              aria-current={
                (active === 'archive'
                  ? 'work'
                  : active === 'credentials'
                    ? 'experience'
                    : active) === id
                  ? 'location'
                  : undefined
              }
            >
              {label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
function Socials() {
  return (
    <div className="social">
      <a href="https://github.com/Srikar-Goud" aria-label="GitHub">
        <Github />
      </a>
      <a
        href="https://linkedin.com/in/nemuri-srikar-goud-5403b632a"
        aria-label="LinkedIn"
      >
        <Linkedin />
      </a>
      <a href={'mailto:' + email} aria-label="Email">
        <Mail />
      </a>
    </div>
  );
}
function Hero({ face, setFace }) {
  useLayoutEffect(openHero, []);
  return (
    <section id="top">
      <div className="stage">
        <div className="studio" aria-hidden="true" />
        <div className="frame">
          <div className="corner nw">
            <strong>Nemuri Srikar Goud</strong>
            <span>Full-stack Engineer</span>
          </div>
          <div className="corner ne">
            <LocalTime />
            <span>Hyderabad, India</span>
          </div>
          <div className="corner sw">
            <strong>UI/UX Development</strong>
            <span>AI Engineering</span>
          </div>
          <a className="corner se" href="#work">
            <strong>
              Scroll to explore <ArrowDown size={16} />
            </strong>
            <span>Selected work</span>
          </a>
        </div>
        <h1 aria-label="Srikar">
          <span>SRI</span>
          <span>KAR</span>
        </h1>
        <WatchStudio face={face} setFace={setFace} />
        <div className="part-names" aria-hidden="true">
          <span>Movement</span>
          <span>Dial</span>
          <span>Bezel</span>
        </div>
        <div className="dock">
          <a href="#work">
            View work <ArrowDown size={15} />
          </a>
          <a href={resume} target="_blank" rel="noreferrer">
            <FileText size={15} />
            Résumé
          </a>
          <a href="#contact">
            Let’s talk <ArrowUpRight size={16} />
          </a>
        </div>
      </div>
    </section>
  );
}
function Heading({ children, part }) {
  return (
    <div className="heading">
      <h2>{children}</h2>
      <Part name={part} />
    </div>
  );
}
function Tags({ items }) {
  return (
    <div className="tags">
      {items.map((t) => (
        <span key={t}>{t}</span>
      ))}
    </div>
  );
}
function About() {
  return (
    <section id="about" className="wrap block">
      <div className="silk" aria-hidden="true" />
      <Heading part="gear">About me</Heading>
      <p>
        I’m Srikar, a full-stack developer based in Hyderabad. I build
        interfaces and the services behind them. In{' '}
        <a href="https://github.com/Srikar-Goud/MindSync">MindSync</a>, I keep
        multiplayer rounds moving when someone goes offline. In{' '}
        <a href="https://github.com/Srikar-Goud/OpsMind">OpsMind</a>, I help
        engineers trace AI recommendations back to past incidents.
      </p>
      <div className="grid" id="skills">
        {[
          [
            Code2,
            'Full-stack engineering',
            'I build REST APIs, connect databases and handle real-time updates with Socket.IO.',
          ],
          [
            Layers,
            'UI/UX development',
            'I turn complex tasks like tracking an order into clear, responsive screens.',
          ],
          [
            BrainCircuit,
            'AI engineering',
            'I use Gemini to answer customer questions with live store data and build tools for résumé feedback.',
          ],
        ].map(([Icon, title, copy]) => (
          <article key={title}>
            <div className="tile">
              <Icon />
            </div>
            <h3>{title}</h3>
            <p>{copy}</p>
          </article>
        ))}
      </div>
      <Tags items={skills} />
    </section>
  );
}
function Project({ project, preview }) {
  const { title, images, stack, href, github, description, subtitle, number } =
    project;
  const [index, setIndex] = useState(0);
  const [page, setPage] = useState(null);
  function turn(direction) {
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches)
      setPage({ index, direction });
    setIndex((index + direction + images.length) % images.length);
  }
  return (
    <article className="project">
      <div className="gallery">
        <button
          className="shot"
          data-follow="Enlarge"
          aria-label={'Enlarge ' + title + ' screenshot'}
          onClick={() => preview({ title, image: images[index] })}
        >
          <img
            src={images[index]}
            alt={title + ' screenshot ' + (index + 1)}
            loading="lazy"
          />
          {page && (
            <img
              key={index}
              className={page.direction === 1 ? 'leaf' : 'leaf reverse'}
              src={images[page.index]}
              alt=""
              onAnimationEnd={() => setPage(null)}
            />
          )}
          <Expand size={18} />
        </button>
        <div className="controls">
          <button aria-label="Previous screenshot" onClick={() => turn(-1)}>
            <ChevronLeft />
          </button>
          <span aria-live="polite">
            {index + 1} / {images.length}
          </span>
          <button aria-label="Next screenshot" onClick={() => turn(1)}>
            <ChevronRight />
          </button>
        </div>
      </div>
      <div>
        <small>
          {number} / {subtitle}
        </small>
        <h3>{title}</h3>
        <p>{description}</p>
        <p className="decision">{project.decision}</p>
        {project.tutorial && (
          <a
            className="reference"
            href={project.tutorial}
            target="_blank"
            rel="noreferrer"
          >
            Original tutorial <ArrowUpRight size={15} />
          </a>
        )}
        <Tags items={stack} />
        <div className="actions">
          <a href={href} target="_blank" rel="noreferrer">
            Live project <ArrowUpRight size={18} />
          </a>
          <a href={github} target="_blank" rel="noreferrer">
            <Github size={17} /> Source code
          </a>
        </div>
      </div>
    </article>
  );
}
function Background() {
  return (
    <section id="experience" className="wrap block">
      <Heading part="hands">Experience & education</Heading>
      {experience.map((item) => (
        <article className="row" key={item.company}>
          <small>{item.period}</small>
          <div>
            <h3>{item.role}</h3>
            <strong>{item.company}</strong>
            <p>{item.description}</p>
            {item.stack && <Tags items={item.stack} />}
            {item.href && (
              <a
                className="reference"
                href={item.href}
                target="_blank"
                rel="noreferrer"
              >
                {item.link}
                <ArrowUpRight size={15} />
              </a>
            )}
          </div>
        </article>
      ))}
      <article id="education" className="row">
        <small>{education.period}</small>
        <div>
          <h3>{education.degree}</h3>
          <strong>{education.institution}</strong>
          <p>{education.grade}</p>
        </div>
      </article>
      <div className="profiles">
        <small>Coding profiles</small>
        {codingPlatforms.map(({ href, name }) => (
          <a key={name} href={href}>
            {name}
            <ArrowUpRight size={16} />
          </a>
        ))}
      </div>
    </section>
  );
}
function Credentials({ preview }) {
  const [all, setAll] = useState(false);
  return (
    <section id="credentials" className="wrap block">
      <Heading part="bezel">Certifications</Heading>
      <div className="grid">
        {certificates.slice(0, all ? certificates.length : 3).map((c) => (
          <button
            key={c.title}
            className="cert"
            data-follow="View"
            onClick={() => preview(c)}
          >
            <img loading="lazy" src={c.image} alt="" />
            <strong>
              {c.title} <ArrowUpRight size={18} />
            </strong>
            <p>{c.issuer}</p>
          </button>
        ))}
      </div>
      <button
        className="btn more"
        aria-expanded={all}
        onClick={() => setAll(!all)}
      >
        {all ? (
          <>
            Show fewer <Minus />
          </>
        ) : (
          <>
            All {certificates.length} credentials <Plus />
          </>
        )}
      </button>
    </section>
  );
}
function Preview({ item, close }) {
  const dialog = useRef(null);
  useEffect(() => {
    dialog.current.showModal();
  }, []);
  return (
    <dialog
      ref={dialog}
      aria-label={item.title}
      onClose={close}
      onClick={(e) => {
        if (e.target === dialog.current) dialog.current.close();
      }}
    >
      <div>
        <button
          className="close"
          aria-label="Close preview"
          onClick={() => dialog.current.close()}
        >
          <X />
        </button>
        <img src={item.image} alt={item.title} />
        <strong>{item.title}</strong>
        {item.pdf && (
          <p>
            {item.date} ·{' '}
            <a href={item.pdf} target="_blank" rel="noreferrer">
              Open PDF <ArrowUpRight size={16} />
            </a>
          </p>
        )}
      </div>
    </dialog>
  );
}
function App() {
  const [face, setFace] = useState(savedFace);
  const [item, preview] = useState(null);
  return (
    <>
      <Header />
      <Motion />
      <main>
        <Hero face={face} setFace={setFace} />
        <section className="wrap block" id="work">
          <div className="work-title">
            <h2>
              <Part name="movement" />
              Selected work
            </h2>
            <a href="#archive">
              Project index <ArrowDown size={15} />
            </a>
          </div>
          <div className="work-grid">
            {projects.map((p) => (
              <Project project={p} preview={preview} key={p.number} />
            ))}
          </div>
          <Archive />
        </section>
        <About />
        <Background />
        <Credentials preview={preview} />
        <section className="wrap block" id="playground">
          <Heading part="dial">After hours</Heading>
          <div className="scene">
            <Sunset />
            <div className="caption">
              <small>01 / Sunset</small>
              <p>Break the glass, trace the water and scroll into night.</p>
            </div>
          </div>
        </section>
        <section id="contact">
          <div className="wrap block">
            <Watch
              face={face}
              href="#top"
              aria-label="Back to top"
              data-follow="Back to top"
            />
            <h2>
              Let’s <em>talk.</em>
            </h2>
            <a className="email" href={'mailto:' + email}>
              {email} <ArrowUpRight />
            </a>
            <footer>
              <span>© {new Date().getFullYear()} Nemuri Srikar Goud</span>
              <Socials />
              <a href="#top">
                Back to top <ArrowUp size={17} />
              </a>
            </footer>
          </div>
        </section>
      </main>
      {item && <Preview item={item} close={() => preview(null)} />}
    </>
  );
}
createRoot(document.getElementById('root')).render(<App />);
