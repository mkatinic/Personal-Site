import { useEffect, useRef, useState } from 'react';
import emailjs from '@emailjs/browser';
import headshot from './assets/images/profile.JPG';
import { profile, about, experience, education } from './content';

const EMAILJS = {
  service: 'service_6p2njn6',
  template: 'template_tguusq8',
  publicKey: 'alK4lBd-wRD4cW2dN',
};

const sections = [
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
];

const icons = {
  github:
    'M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.36-3.88-1.36-.52-1.33-1.28-1.69-1.28-1.69-1.05-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.78 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.42-2.7 5.39-5.26 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5Z',
  linkedin:
    'M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z',
  mail:
    'M3 5h18a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1Zm9 7.6L4.5 7H4v.9l8 6 8-6V7h-.5L12 12.6Z',
};

const Icon = ({ name }) => (
  <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true">
    <path d={icons[name]} />
  </svg>
);

// Fades its content in the first time it scrolls into view.
function Reveal({ as: Tag = 'div', className = '', delay = 0, children, ...rest }) {
  const ref = useRef(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node || typeof IntersectionObserver === 'undefined') {
      setShown(true);
      return undefined;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <Tag
      ref={ref}
      className={`reveal ${shown ? 'in' : ''} ${className}`.trim()}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
      {...rest}
    >
      {children}
    </Tag>
  );
}

// Returns the id of the section currently crossing the middle of the screen.
function useActiveSection() {
  const [active, setActive] = useState(null);

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return undefined;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: '-45% 0px -55% 0px' }
    );
    ['top', ...sections.map((s) => s.id)].forEach((id) => {
      const node = document.getElementById(id);
      if (node) observer.observe(node);
    });
    return () => observer.disconnect();
  }, []);

  return active;
}

function Header() {
  const active = useActiveSection();
  return (
    <header className="site-header">
      <div className="wrap header-inner">
        <a className="brand" href="#top" aria-label="Back to top">
          MK
        </a>
        <nav aria-label="Sections">
          {sections.map((s) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              className={active === s.id ? 'active' : undefined}
              aria-current={active === s.id ? 'true' : undefined}
            >
              {s.label}
            </a>
          ))}
        </nav>
      </div>
      <div className="scroll-progress" aria-hidden="true" />
    </header>
  );
}

function Hero() {
  return (
    <section className="hero wrap" id="top">
      <div className="hero-text">
        <p className="eyebrow">{profile.location}</p>
        <h1>
          Hi, I'm <span className="gradient-text">Markan.</span>
        </h1>
        <ul className="roles">
          {profile.roles.map((role) => (
            <li key={role}>{role}</li>
          ))}
        </ul>
        <div className="actions">
          <a className="button primary" href="#contact">
            Get in touch
          </a>
          <a className="button" href="#experience">
            View experience
          </a>
        </div>
        <div className="socials">
          <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub">
            <Icon name="github" />
          </a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
            <Icon name="linkedin" />
          </a>
          <a href={`mailto:${profile.email}`} aria-label="Email">
            <Icon name="mail" />
          </a>
        </div>
      </div>
      <div className="portrait">
        <img src={headshot} alt="Markan Katinic" width="340" height="340" />
      </div>
    </section>
  );
}

function About() {
  return (
    <section className="section wrap" id="about">
      <Reveal as="h2">About</Reveal>
      <div className="about-grid">
        <Reveal className="prose">
          {about.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </Reveal>
        <Reveal as="aside" className="card" delay={120}>
          <h3>Education</h3>
          <p className="card-title">{education.credential}</p>
          <p className="muted">
            {education.school} · {education.period}
          </p>
        </Reveal>
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section className="section wrap" id="experience">
      <Reveal as="h2">Experience</Reveal>
      <ol className="timeline">
        {experience.map((job) => {
          const current = Boolean(job.period && job.period.endsWith('Present'));
          return (
            <Reveal
              as="li"
              className={current ? 'timeline-item current' : 'timeline-item'}
              key={`${job.company}-${job.role}`}
            >
              <div className="card">
                <div className="timeline-head">
                  <div>
                    <h3>{job.role}</h3>
                    <p className="company">{job.company}</p>
                  </div>
                  {job.period && (
                    <span className={current ? 'period current' : 'period'}>{job.period}</span>
                  )}
                </div>
                {[].concat(job.summary).map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
                {job.link && (
                  <a className="card-link" href={job.link} target="_blank" rel="noreferrer">
                    {job.link.replace(/^https?:\/\//, '').replace(/\/$/, '')}
                    <span aria-hidden="true"> ↗</span>
                  </a>
                )}
              </div>
            </Reveal>
          );
        })}
      </ol>
    </section>
  );
}

function Contact() {
  const form = useRef();
  const [status, setStatus] = useState('idle'); // idle | sending | sent | error

  const sendEmail = (e) => {
    e.preventDefault();
    setStatus('sending');
    emailjs
      .sendForm(EMAILJS.service, EMAILJS.template, form.current, EMAILJS.publicKey)
      .then(
        () => {
          form.current.reset();
          setStatus('sent');
        },
        () => setStatus('error')
      );
  };

  return (
    <section className="section wrap" id="contact">
      <Reveal as="h2">Contact</Reveal>
      <div className="contact-grid">
        <Reveal className="prose">
          <p>
            Have a question or want to work together? Send me a message and I'll get back to you.
          </p>
          <ul className="contact-list">
            <li>
              <Icon name="mail" />
              <a href={`mailto:${profile.email}`}>{profile.email}</a>
            </li>
            <li>
              <Icon name="linkedin" />
              <a href={profile.linkedin} target="_blank" rel="noreferrer">
                LinkedIn
              </a>
            </li>
            <li>
              <Icon name="github" />
              <a href={profile.github} target="_blank" rel="noreferrer">
                GitHub
              </a>
            </li>
          </ul>
          <p className="muted">{profile.location}</p>
        </Reveal>

        <Reveal delay={120}>
          <form className="card contact-form" ref={form} onSubmit={sendEmail}>
            <div className="field-row">
              <label>
                Name
                <input type="text" name="name" autoComplete="name" required />
              </label>
              <label>
                Email
                <input type="email" name="email" autoComplete="email" required />
              </label>
            </div>
            <label>
              Subject
              <input type="text" name="subject" required />
            </label>
            <label>
              Message
              <textarea name="message" rows="5" required />
            </label>
            <div className="form-foot">
              <p className={`form-status ${status}`} role="status">
                {status === 'sent' && 'Message sent. Thank you!'}
                {status === 'error' &&
                  "Couldn't send the message. Please try again or email me directly."}
              </p>
              <button className="button primary" type="submit" disabled={status === 'sending'}>
                {status === 'sending' ? 'Sending…' : 'Send message'}
              </button>
            </div>
          </form>
        </Reveal>
      </div>
    </section>
  );
}

// Publishes two numbers to CSS as the page scrolls, both from 0 to 1:
//   --progress  how far down the whole page you are (drives the header line)
//   --hero      how far past the hero you have scrolled (drives its fade-out)
function useScrollVariables() {
  useEffect(() => {
    const root = document.documentElement;
    let frame = 0;

    const update = () => {
      frame = 0;
      const y = Math.max(0, window.scrollY);
      const max = root.scrollHeight - window.innerHeight;
      const hero = document.getElementById('top');
      const heroHeight = hero ? hero.offsetHeight : 1;
      root.style.setProperty('--progress', max > 0 ? Math.min(1, y / max).toFixed(4) : '0');
      root.style.setProperty('--hero', Math.min(1, y / heroHeight).toFixed(4));
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    return () => {
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);
}

function App() {
  useScrollVariables();
  return (
    <>
      <div className="backdrop" aria-hidden="true" />
      <Header />
      <main>
        <Hero />
        <About />
        <Experience />
        <Contact />
      </main>
      <footer className="site-footer wrap">
        © {new Date().getFullYear()} {profile.name}
      </footer>
    </>
  );
}

export default App;
