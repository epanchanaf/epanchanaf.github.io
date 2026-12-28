'use client';

import { useEffect, useRef, useState } from 'react';
import { email, events, learningPath, networks, projects } from './content';
import Icon from './icons';
import Portrait from './portrait';
import ProjectArt from './project-art';
import mark from './icon.svg';

const sections = {
  inicio: 'Inicio',
  proyectos: 'Proyectos',
  comunidad: 'Charlas',
  especialidades: 'Sobre mí',
};

function Header() {
  const [dark, setDark] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('inicio');
  const toggle = useRef(null);

  useEffect(() => {
    setDark(document.documentElement.dataset.theme === 'dark');
    const targets = [...Object.keys(sections), 'contacto'].map(id => document.getElementById(id));
    function updateSection() {
      const current = targets.filter(target => target.getBoundingClientRect().top <= 120).pop();
      const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
      setActive(atEnd ? 'contacto' : current?.id || 'inicio');
    }
    updateSection();
    window.addEventListener('scroll', updateSection, { passive: true });
    return () => window.removeEventListener('scroll', updateSection);
  }, []);

  function toggleTheme() {
    const value = dark ? 'light' : 'dark';
    document.documentElement.dataset.theme = value;
    setDark(!dark);
    try { localStorage.setItem('theme', value); } catch {}
  }

  return (
    <header onKeyDown={event => {
      if (event.key === 'Escape' && open) {
        setOpen(false);
        toggle.current.focus();
      }
    }} onBlur={event => {
      if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
    }}>
      <div className="bar">
        <a className="brand" href="#inicio" onClick={() => setOpen(false)}>
          <img src={mark.src} alt="" width="42" height="35" />
          Edgardo Panchana
        </a>
        <button ref={toggle} className="round menu" aria-controls="navigation" aria-expanded={open}
          aria-label={open ? 'Cerrar menú' : 'Abrir menú'} onClick={() => setOpen(!open)}>
          <Icon name={open ? 'close' : 'menu'} size={25} />
        </button>
        <nav aria-label="Principal" id="navigation" className={open ? 'open' : ''}>
          {Object.entries(sections).map(([id, label]) => (
            <a key={id} href={`#${id}`} aria-current={id === active ? 'location' : undefined}
              onClick={() => setOpen(false)}>{label}</a>
          ))}
          <a className="mobile-contact" href="#contacto" onClick={() => setOpen(false)}>Contacto</a>
        </nav>
        <button className="round theme" onClick={toggleTheme} aria-label={dark ? 'Activar modo claro' : 'Activar modo oscuro'}>
          <Icon name={dark ? 'sun' : 'moon'} />
        </button>
        <a className="button contact-link" href="#contacto"><Icon name="mail" size={20} />Contacto</a>
      </div>
    </header>
  );
}

function SocialLinks() {
  return Object.entries(networks).map(([name, url]) => (
    <a className="round social" key={name} href={url} aria-label={name} title={name}>
      <Icon name={name} />
    </a>
  ));
}

function Projects() {
  const [expanded, setExpanded] = useState(false);
  return (
    <section className="shell block-section" id="proyectos" aria-labelledby="projects-title">
      <div className="heading">
        <h2 id="projects-title">Proyectos destacados</h2>
        <button className="text-button" aria-expanded={expanded} aria-controls="project-list"
          onClick={() => setExpanded(!expanded)}>
          {expanded ? 'Ver menos' : 'Ver todos'} <Icon name={expanded ? 'up' : 'down'} size={19} />
        </button>
      </div>
      <div className="projects" id="project-list">
        {projects.slice(0, expanded ? projects.length : 3).map(project => (
          <article key={project.name}>
            <ProjectArt art={project.art} />
            <h3><a href={project.url}>{project.name}<Icon name="external" /></a></h3>
            <p>{project.description}</p>
            <ul>{project.tools.map(tool => <li key={tool}>{tool}</li>)}</ul>
          </article>
        ))}
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <a className="skip" href="#contenido">Saltar al contenido</a>
      <Header />
      <main id="contenido">
        <section id="inicio" className="hero shell" aria-labelledby="name">
          <div className="intro">
            <p className="hello">Hola, soy</p>
            <h1 id="name">Edgardo <span>Panchana.</span></h1>
            <p className="focus-title">Mi camino en Google Cloud AI</p>
            <p className="bio">Estoy aprendiendo a crear aplicaciones de IA en la nube. Comparto mis avances con ejemplos y ejercicios prácticos.</p>
            <div className="actions">
              <a className="button primary" href={learningPath}>Ver mi ruta <Icon name="external" size={20} /></a>
              <SocialLinks />
            </div>
          </div>
          <Portrait />
        </section>
        <Projects />
        <section className="shell block-section" id="comunidad" aria-labelledby="talks-title">
          <h2 id="talks-title">Charlas y comunidad</h2>
          <p className="lead">En talleres y conferencias en Latinoamérica comparto cómo integrar IA en aplicaciones, desde agentes que generan interfaces hasta modelos que funcionan sin conexión. También lidero el Kotlin User Group Ecuador.</p>
          <ul className="events">
            {events.map(event => (
              <li key={event.name}>
                <span className="date">{event.date}</span>
                <div>
                  <h3>{event.url ? <a href={event.url}>{event.name}<Icon name="external" size={18} /></a> : event.name}</h3>
                  <span>{event.place}</span>
                </div>
                <p>{event.topic}</p>
              </li>
            ))}
          </ul>
          <a className="button contact-link" href={`mailto:${email}?subject=Invitaci%C3%B3n%20a%20conferencia`}>
            Invitarme a una charla <Icon name="mail" size={20} />
          </a>
        </section>
        <section className="shell block-section about" id="especialidades" aria-labelledby="about-title">
          <img src="/profile.jpeg" alt="Edgardo frente al público durante una charla en DevFest" width="1182" height="665" loading="lazy" />
          <div>
            <h2 id="about-title">Sobre mí</h2>
            <p>En mi recorrido por Google Cloud AI, me interesa entender qué partes de una aplicación conviene ejecutar en la nube y cuáles pueden quedarse en el dispositivo.</p>
            <p>En VoiceFlow Diary uso Gemini a través de Firebase AI Logic para consultar fotos y notas de voz. En Control de viaje exploro cómo registrar gastos con Gemini Nano sin enviar los recibos a un servidor.</p>
            <p>Mi experiencia como desarrollador Android con Kotlin y Jetpack Compose me ayuda a conectar ambos enfoques. Cofundé SDK del Ecuador y el Club de IA en Manta.</p>
          </div>
        </section>
        <section className="shell contact" id="contacto" aria-labelledby="contact-title">
          <h2 id="contact-title">¿Hablamos?</h2>
          <p>Escríbeme para conversar sobre un proyecto, una consultoría o una charla.</p>
          <a className="button primary" href={`mailto:${email}`}><Icon name="mail" size={20} />{email}</a>
        </section>
      </main>
      <footer className="shell">
        <span>© {new Date().getFullYear()} Edgardo Panchana</span>
        <div className="actions"><SocialLinks /></div>
        <a className="text-button" href="#inicio">Volver arriba <Icon name="up" size={18} /></a>
      </footer>
    </>
  );
}
