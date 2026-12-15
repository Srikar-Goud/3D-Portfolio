import React, { useState, useRef, useEffect } from 'react';
import { createRoot } from 'react-dom/client';
import {
  ArrowUpRight,
  ArrowUp,
  ArrowDown,
  FileText,
  Github,
  Linkedin,
  Mail,
  Globe2,
  Menu,
  X,
  ChevronLeft,
  ChevronRight,
  Layers,
  Code2,
  BrainCircuit,
  FolderOpen,
  Plus,
  Minus,
  Expand,
} from 'lucide-react';
import '@fontsource-variable/geist';
import '@fontsource/instrument-serif/latin-400.css';
import '@fontsource/instrument-serif/latin-400-italic.css';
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
      className={open ? 'expanded' : ''}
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
          <img alt="" src="/mark.svg" width="32" height="32" />
          Srikar Goud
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
const timeFormat = new Intl.DateTimeFormat('en-US', {
  timeZone: 'Asia/Kolkata',
  hour: '2-digit',
  minute: '2-digit',
});
function LocalTime() {
  const [time, setTime] = useState(() => timeFormat.format(new Date()));
  useEffect(() => {
    const timer = setInterval(
      () => setTime(timeFormat.format(new Date())),
      10000,
    );
    return () => clearInterval(timer);
  }, []);
  return <span>{time} IST</span>;
}
function Hero() {
  return (
    <section id="top" className="hero wrap">
      <div className="intro">
        <div className="status">
          <Globe2 size={15} /> Hyderabad, India <span>/</span> <LocalTime />
        </div>
        <h1>
          Nemuri
          <br />
          Srikar <em>Goud</em>
        </h1>
        <p>
          I’m a <strong>full-stack engineer</strong> with a focus on{' '}
          <strong>UI/UX</strong> and <strong>AI</strong>. I build web apps for
          real-time chat, online shopping and résumé feedback.
        </p>
        <div className="actions">
          <a className="primary" href="#work">
            View work <ArrowDown size={17} />
          </a>
          <a href={resume} target="_blank" rel="noreferrer">
            <FileText size={18} /> Résumé <ArrowUpRight size={15} />
          </a>
          <Socials />
        </div>
      </div>
      <a
        href="#playground"
        className="machine"
        aria-label="Open the interactive playground"
        data-follow="Playground ↘"
      >
        <img
          src="/charminar.webp"
          alt="A smiling computer crowned with Hyderabad’s Charminar"
          fetchPriority="high"
        />
      </a>
    </section>
  );
}
function Heading({ number, label, children }) {
  return (
    <div className="heading">
      <small>
        {number} / {label}
      </small>
      <h2>{children}</h2>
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
      <Heading number="02" label="About">
        From circuits to software
      </Heading>
      <p>
        I'm Srikar, a 2026 Electronics and Communication Engineering graduate
        from Hyderabad. I like working across the whole product, from sketching
        a checkout flow to building the API behind it.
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
      <Heading number="03" label="Background">
        Experience & education
      </Heading>
      {experience.map((item) => (
        <article className="row" key={item.company}>
          <small>{item.period}</small>
          <div>
            <h3>{item.role}</h3>
            <strong>{item.company}</strong>
            <p>{item.description}</p>
            <Tags items={item.stack} />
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
      <Heading number="04" label="Credentials">
        Certifications
      </Heading>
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
  const [item, preview] = useState(null);
  return (
    <>
      <Header />
      <Motion />
      <main>
        <Hero />
        <section className="wrap block" id="work">
          <div className="work-title">
            <h2>
              <FolderOpen /> Selected work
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
          <Heading number="05" label="Playground">
            After hours
          </Heading>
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
            <small>06 / Contact</small>
            <h2>
              Let’s work <em>together.</em>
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
