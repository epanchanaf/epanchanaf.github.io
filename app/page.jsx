'use client';
import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

const stack = ['Kotlin', 'Jetpack Compose', 'Flutter', 'On-Device AI', 'Gemini Nano', 'Gemma 4', 'Supabase', 'TypeScript'];
const specialties = [
  ['01', 'Mobile Architecture', 'Aplicaciones Android nativas y multiplataforma, diseñadas para crecer.', 'Kotlin · Jetpack Compose · Clean Architecture · Room · Flutter'],
  ['02', 'On-Device AI', 'Inferencia local y experiencias privadas, rápidas y capaces de funcionar sin conexión.', 'Gemini Nano · AICore · ML Kit GenAI · Gemma 4 · LiteRT-LM · A2UI'],
  ['03', 'Backend & Cloud', 'Arquitecturas robustas que conectan productos y comunidades.', 'Node.js · NestJS · TypeScript · Supabase'],
];
const projects = [
  ['01', 'MeetupManager', 'Una plataforma integral para comunidades tecnológicas: agendas, speakers, viajes, voluntarios y registros.', 'Next.js / Supabase', 'https://communitiesmanager.com'],
  ['02', 'On-Device AI & A2UI Prototypes', 'Prototipos Android que ejecutan modelos generativos localmente y presentan interfaces dinámicas sin depender de la nube.', 'Android / Gemini Nano / A2UI'],
  ['03', 'AgromarketApp', 'Aplicación móvil para la gestión de reservas y entregas.', 'Flutter / Riverpod / Supabase'],
  ['04', 'SDK del Ecuador', 'Empresa de desarrollo de software fundada previamente y participante del programa Microsoft BizSpark.', 'Software / Microsoft BizSpark'],
];

function Reveal({ children, className = '' }) {
  const reduced = useReducedMotion();
  return <motion.div className={className} initial={reduced ? false : { opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.1 }} transition={{ duration: 0.5 }}>{children}</motion.div>;
}

export default function Home() {
  const [theme, setTheme] = useState('dark');
  useEffect(() => { setTheme(document.documentElement.dataset.theme || 'dark'); }, []);
  function toggleTheme() { const next = theme === 'dark' ? 'light' : 'dark'; setTheme(next); document.documentElement.dataset.theme = next; try { localStorage.setItem('theme', next); } catch {} }
  const base = process.env.NEXT_PUBLIC_BASE_PATH || '';
  return <>
    <a className="skip" href="#contenido">Saltar al contenido</a>
    <header className="header shell"><a className="logo" href="#inicio">EP<span>.</span></a><nav aria-label="Navegación principal"><a href="#especialidades">Especialidades</a><a href="#proyectos">Proyectos</a><a href="#comunidad">Comunidad</a><a href="#contacto">Contacto</a></nav><button className="theme" onClick={toggleTheme} aria-label={theme === 'dark' ? 'Activar modo claro' : 'Activar modo oscuro'}>{theme === 'dark' ? '☀' : '☾'} <span>{theme === 'dark' ? 'Claro' : 'Oscuro'}</span></button></header>
    <main id="contenido">
      <section id="inicio" className="hero shell"><div className="hero-copy"><div className="social-top"><a href="https://github.com/epanchanaf">GitHub</a><a href="https://linkedin.com/edgardopanchana">LinkedIn</a><a href="https://www.instagram.com/edgardopanchana">Instagram</a></div><p className="eyebrow"><span className="dot" /> Ecuador · Mobile & AI</p><h1>Ideas que viven <span>en tus manos.</span></h1><p className="name">Hola, soy Edgardo Panchana</p><p className="role">Mobile Software Architect, Backend Engineer & On-Device AI Specialist</p><p className="hero-description">Diseño y construyo experiencias móviles escalables e inteligentes, con IA directamente en el dispositivo y una visión offline-first.</p><div className="actions"><a className="btn primary" href="#proyectos">Ver proyectos</a><a className="btn secondary" href="#comunidad">Charlas y comunidad</a></div></div><div className="portrait-wrap"><img src={`${base}/profile.jpeg`} alt="Edgardo Panchana durante una presentación" width="1182" height="665" /><div className="portrait-caption"><span>EDGARDO PANCHANA</span><span>ECUADOR / LATAM</span></div></div><div className="tech-strip"><span>TECNOLOGÍAS</span><div>{stack.map(item => <span key={item}>{item}</span>)}</div></div></section>
      <section id="especialidades" className="section shell"><Reveal><p className="eyebrow accent">01 / ESPECIALIDADES</p><div className="section-heading"><h2>Del dispositivo<br /><span>a la nube.</span></h2><p>Ingeniería de producto con atención a la arquitectura, la privacidad y la experiencia de las personas.</p></div></Reveal><div className="bento">{specialties.map(([n,title,description,tools]) => <Reveal key={n} className="panel"><span className="panel-number">{n} /</span><h3>{title}</h3><p>{description}</p><div className="panel-tags">{tools}</div></Reveal>)}</div></section>
      <section id="proyectos" className="section shell"><Reveal><p className="eyebrow accent">02 / TRABAJO SELECCIONADO</p><div className="section-heading"><h2>Construir para<br /><span>hacer posible.</span></h2><p>Productos, prototipos e iniciativas que conectan tecnología con necesidades reales.</p></div></Reveal><div className="projects">{projects.map(([n,title,description,tools,url]) => <Reveal key={n} className="project"><div className="project-index">{n} <span>↗</span></div><h3>{title}</h3><p>{description}</p><div className="project-bottom"><span>{tools}</span>{url && <a href={url} target="_blank" rel="noreferrer">Visitar sitio ↗</a>}</div></Reveal>)}</div></section>
      <section id="comunidad" className="section community"><div className="shell community-inner"><Reveal><p className="eyebrow accent">03 / COMUNIDAD Y CHARLAS</p><h2>El conocimiento<br /><span>nos conecta.</span></h2><p className="community-copy">Líder y organizador de Kotlin User Group Ecuador, y conferencista internacional en Latinoamérica. Comparto experiencias sobre On-Device AI, Gemini Nano, Gemma 4 y Jetpack Compose.</p><a className="text-link" href="mailto:edgardo.panchana@icloud.com?subject=Invitaci%C3%B3n%20a%20conferencia">Invitar a una conferencia ↗</a></Reveal><div className="events"><p>ENCUENTROS EN LATINOAMÉRICA</p>{['DevFest Lima', 'DevFest Santo Domingo', 'DevFest Cartagena'].map((event,i) => <div className="event" key={event}><span>0{i+1}</span><strong>{event}</strong><span>↗</span></div>)}</div></div></section>
      <section id="contacto" className="section shell contact"><Reveal><p className="eyebrow accent">04 / CONECTEMOS</p><h2>¿Construimos algo<br /><span>extraordinario?</span></h2><p>Para invitaciones a conferencias, consultoría de arquitectura o una buena conversación sobre tecnología.</p><a className="contact-email" href="mailto:edgardo.panchana@icloud.com">edgardo.panchana@icloud.com ↗</a><div className="social-bottom"><a href="https://github.com/epanchanaf">GitHub ↗</a><a href="https://linkedin.com/edgardopanchana">LinkedIn ↗</a><a href="https://www.instagram.com/edgardopanchana">Instagram ↗</a></div></Reveal></section>
    </main><footer className="shell footer"><span>© {new Date().getFullYear()} Edgardo Panchana</span><span>Hecho en Ecuador · Para el mundo</span><a href="#inicio">Volver arriba ↑</a></footer>
  </>;
}
