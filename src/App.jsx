import { useState } from 'react';
import {
  ArrowDown, ArrowUpRight, Github, Linkedin, Mail, Menu, X, Code2,
  Database, Layers3, BrainCircuit, Globe2, Terminal, BriefcaseBusiness,
  Send, CheckCircle2
} from 'lucide-react';

const projects = [
  { number:'01', name:'TAF Solutions', type:'Software empresarial', description:'Evolución y desarrollo de módulos para una plataforma empresarial: contabilidad, tesorería, inventarios, cuentas por cobrar y reportes financieros.', stack:['Laravel','PHP','MySQL','JavaScript','APIs'], outcome:'Procesos administrativos y financieros integrados en una misma plataforma.', link:'https://gitlab.com/tecnologia-administraci-n-y-finanzas/desarrollo-taf', linkLabel:'Repositorio / organización', tone:'violet' },
  { number:'02', name:'VentasLite', type:'Plataforma web + IA', description:'Aplicación para gestión de ventas con una interfaz moderna y un asistente de inteligencia artificial para apoyar la consulta de información.', stack:['Laravel 13','React 18','Tailwind CSS','MySQL','AI APIs'], outcome:'Arquitectura separada en API y frontend, preparada para evolucionar como producto SaaS.', link:'https://ventaslite-web-production.up.railway.app/', linkLabel:'Ver aplicación', tone:'blue' },
  { number:'03', name:'Bigwin', type:'Lealtad y recompensas', description:'Plataforma de recompensas para ventas de productos farmacéuticos, con registro de usuarios, farmacias, dependientes, regiones, tickets y puntos.', stack:['Laravel','PHP','MySQL','JavaScript'], outcome:'Administración de catálogos, participantes y mecánicas de acumulación de puntos.', link:'https://gitlab.com/tecnologia-administraci-n-y-finanzas/desarrollo-taf', linkLabel:'Consultar experiencia', tone:'green' },
];

const skillGroups = [
  { icon:Code2, title:'Backend', skills:['PHP','Laravel','Zend Framework','CodeIgniter','Node.js','REST APIs','Artisan','Queue Jobs'] },
  { icon:Layers3, title:'Frontend', skills:['Vue.js','React','Angular','Livewire','JavaScript','Vite','Tailwind CSS','Bootstrap','Sass'] },
  { icon:Database, title:'Datos e infraestructura', skills:['MySQL','Redis','AWS Lightsail','Nginx','Railway','Git'] },
  { icon:BrainCircuit, title:'Inteligencia artificial', skills:['OpenAI API','Gemini API','Asistentes IA','Integración de servicios'] },
];
const nav = [['Inicio','#inicio'],['Sobre mí','#sobre-mi'],['Experiencia','#experiencia'],['Habilidades','#habilidades'],['Proyectos','#proyectos'],['Contacto','#contacto']];

export default function App() {
  const [menuOpen,setMenuOpen] = useState(false);
  const [copied,setCopied] = useState(false);
  const email = 'gdomingueza192@outlook.es';
  const copyEmail = async () => {
    try { await navigator.clipboard.writeText(email); setCopied(true); window.setTimeout(()=>setCopied(false),1800); }
    catch { window.location.href = `mailto:${email}`; }
  };
  return <div className="site-shell">
    <div className="ambient ambient-one"/><div className="ambient ambient-two"/>
    <header className="topbar">
      <a className="brand" href="#inicio" aria-label="Ir al inicio"><span className="brand-mark">GD</span><span>GENARO<span className="brand-dot">.</span></span></a>
      <nav className="desktop-nav">{nav.map(([label,href])=><a key={href} href={href}>{label}</a>)}</nav>
      <a className="nav-cta" href="#contacto">Hablemos <ArrowUpRight size={15}/></a>
      <button className="menu-toggle" onClick={()=>setMenuOpen(!menuOpen)} aria-label="Abrir menú">{menuOpen?<X/>:<Menu/>}</button>
    </header>
    {menuOpen&&<nav className="mobile-nav">{nav.map(([label,href])=><a key={href} href={href} onClick={()=>setMenuOpen(false)}>{label}</a>)}</nav>}
    <main>
      <section className="hero section-wrap" id="inicio">
        <div className="hero-copy">
          <div className="eyebrow"><span className="status-dot"/> DISPONIBLE PARA NUEVOS RETOS</div>
          <h1>Construyo software<br/><span className="gradient-text">que resuelve.</span></h1>
          <p className="hero-lead">Soy <strong>Genaro Domínguez</strong>, desarrollador Full Stack enfocado en crear aplicaciones web, sistemas empresariales e integraciones inteligentes.</p>
          <div className="hero-actions"><a className="button button-primary" href="#proyectos">Explorar proyectos <ArrowUpRight size={17}/></a><a className="button button-ghost" href="#contacto">Contactarme <Mail size={16}/></a></div>
          <div className="hero-meta"><span><Code2 size={15}/> Full Stack Development</span><span><Globe2 size={15}/> Toluca, México</span></div>
        </div>
        <div className="hero-visual">
          <div className="visual-grid"/>
          <div className="code-window">
            <div className="window-bar"><div className="window-dots"><i/><i/><i/></div><span>developer.ts</span><span className="window-lock">●</span></div>
            <div className="code-content">
              <div><span className="line-no">01</span><span className="code-purple">const</span> <span className="code-blue">developer</span> = {'{'}</div>
              <div><span className="line-no">02</span>&nbsp;&nbsp;name: <span className="code-green">'Genaro Domínguez'</span>,</div>
              <div><span className="line-no">03</span>&nbsp;&nbsp;role: <span className="code-green">'Full Stack Developer'</span>,</div>
              <div><span className="line-no">04</span>&nbsp;&nbsp;focus: [</div>
              <div><span className="line-no">05</span>&nbsp;&nbsp;&nbsp;&nbsp;<span className="code-green">'Business software'</span>,</div>
              <div><span className="line-no">06</span>&nbsp;&nbsp;&nbsp;&nbsp;<span className="code-green">'Web applications'</span>,</div>
              <div><span className="line-no">07</span>&nbsp;&nbsp;&nbsp;&nbsp;<span className="code-green">'AI integrations'</span></div>
              <div><span className="line-no">08</span>&nbsp;&nbsp;],</div>
              <div><span className="line-no">09</span>&nbsp;&nbsp;passion: <span className="code-orange">true</span></div>
              <div><span className="line-no">10</span>{'}'};</div><div className="code-cursor">▍</div>
            </div>
            <div className="window-footer"><span><span className="status-dot"/> Ready to build</span><span>UTF-8&nbsp;&nbsp; TypeScript</span></div>
          </div>
          <div className="floating-chip chip-top"><span className="chip-icon"><Terminal size={16}/></span><span><b>Clean code</b><small>Built to scale</small></span></div>
          <div className="floating-chip chip-bottom"><span className="chip-icon chip-icon-purple"><BrainCircuit size={17}/></span><span><b>AI + Innovation</b><small>Ideas into products</small></span></div>
        </div>
        <a className="scroll-cue" href="#sobre-mi"><span>SCROLL PARA EXPLORAR</span><ArrowDown size={14}/></a>
      </section>
      <section className="intro-section section-wrap" id="sobre-mi">
        <div className="section-kicker">01 / SOBRE MÍ</div>
        <div className="intro-grid"><h2>Más que escribir código,<br/><span className="muted-heading">entiendo el problema.</span></h2>
          <div className="intro-text"><p>Me especializo en convertir necesidades operativas y de negocio en herramientas digitales funcionales. He trabajado en módulos administrativos, procesos contables, reportes, APIs e integración de servicios externos.</p><p>Me gusta involucrarme en todo el ciclo: entender el requerimiento, diseñar la solución, desarrollar, optimizar y llevarla a producción.</p><div className="intro-note"><span className="note-line"/><span>Enfoque práctico. Soluciones sostenibles. Resultados medibles.</span></div></div></div>
        <div className="stats-row"><div><strong>Full Stack</strong><span>Desarrollo integral</span></div><div><strong>Business</strong><span>Sistemas empresariales</span></div><div><strong>API + IA</strong><span>Integraciones inteligentes</span></div><div><strong>End-to-end</strong><span>De la idea a producción</span></div></div>
      </section>

      <section className="experience-section section-wrap" id="experiencia">
        <div className="section-kicker">02 / EXPERIENCIA APLICADA</div>
        <div className="experience-heading"><h2>Experiencia construida<br/><span className="muted-heading">resolviendo problemas reales.</span></h2><p>Mi trayectoria profesional comenzó en 2018 y me ha permitido trabajar con distintos ecosistemas: Laravel, Zend Framework, CodeIgniter y Node.js en backend; Vue.js, React, Angular y Livewire en frontend. Desde 2019 trabajo con PHP y Laravel, combinando desarrollo de producto, lógica de negocio e integración de sistemas.</p></div>
        <div className="career-timeline">
          <article className="career-entry"><div className="career-year">2023</div><div className="career-copy"><h3>TAF Solutions</h3><p>Desarrollador web · Sistemas empresariales y administrativos</p></div></article>
          <article className="career-entry"><div className="career-year">2022</div><div className="career-copy"><h3>Redblakk</h3><p>Desarrollador web · Sector de telefonía · Monterrey</p></div></article>
          <article className="career-entry"><div className="career-year">2020</div><div className="career-copy"><h3>Pulsetech</h3><p>Desarrollador web · Sector médico</p></div></article>
          <article className="career-entry"><div className="career-year">2019</div><div className="career-copy"><h3>Chilaquil Software Labs</h3><p>Desarrollador web · Proyectos de distintas industrias</p></div></article>
          <article className="career-entry"><div className="career-year">2018</div><div className="career-copy"><h3>Procesa Digital</h3><p>Desarrollador web · Proyectos variados</p></div></article>
        </div>   </section>
      <section className="skills-section section-wrap" id="habilidades">
        <div className="section-heading"><div><div className="section-kicker">03 / HABILIDADES</div><h2>Mi stack <span className="gradient-text">tecnológico.</span></h2></div><p>Herramientas que utilizo para diseñar, desarrollar y mantener soluciones digitales.</p></div>
        <div className="skills-grid">{skillGroups.map(({icon:Icon,title,skills})=><article className="skill-card" key={title}><div className="skill-icon"><Icon size={20}/></div><h3>{title}</h3><div className="skill-tags">{skills.map(skill=><span key={skill}>{skill}</span>)}</div></article>)}</div>
      </section>
      <section className="projects-section section-wrap" id="proyectos">
        <div className="section-heading"><div><div className="section-kicker">04 / PROYECTOS DESTACADOS</div><h2>Trabajo que <span className="gradient-text">habla por sí mismo.</span></h2></div><p>Una selección de plataformas y soluciones en las que he participado.</p></div>
        <div className="projects-list">{projects.map(project=><article className={`project-card ${project.tone}`} key={project.number}>
          <div className="project-number">{project.number}</div>
          <div className="project-main"><div className="project-type">{project.type}</div><h3>{project.name}</h3><p>{project.description}</p><div className="project-stack">{project.stack.map(item=><span key={item}>{item}</span>)}</div><div className="project-outcome"><CheckCircle2 size={15}/><span>{project.outcome}</span></div></div>
          <a className="project-link" href={project.link} target="_blank" rel="noreferrer" aria-label={`${project.linkLabel}: ${project.name}`}><ArrowUpRight size={21}/><span>{project.linkLabel}</span></a>
        </article>)}</div>
        <p className="project-disclaimer">Los proyectos se presentan como experiencia y trabajo de desarrollo. La participación, alcance y disponibilidad pública pueden variar según el proyecto.</p>
      </section>
      <section className="approach-section section-wrap"><div className="section-kicker">05 / CÓMO TRABAJO</div><h2>De un reto complejo<br/>a una solución <span className="gradient-text">clara.</span></h2>
        <div className="approach-grid"><div><span>01</span><h3>Entender</h3><p>Conocer el proceso, identificar el problema y definir qué necesita realmente el negocio.</p></div><div><span>02</span><h3>Diseñar</h3><p>Elegir una arquitectura y tecnologías adecuadas al alcance y crecimiento esperado.</p></div><div><span>03</span><h3>Construir</h3><p>Desarrollar, integrar, probar y optimizar con atención a los detalles.</p></div><div><span>04</span><h3>Entregar</h3><p>Desplegar una solución mantenible y acompañar su evolución.</p></div></div>
      </section>
      <section className="contact-section section-wrap" id="contacto"><div className="contact-panel"><div className="section-kicker">06 / CONTACTO</div>
        <div className="contact-content"><div><h2>¿Tienes un proyecto<br/>en mente<span className="gradient-text">?</span></h2><p>Estoy abierto a nuevas oportunidades profesionales y proyectos de desarrollo. Cuéntame qué tienes en mente.</p></div>
          <div className="contact-actions"><a className="button button-primary" href={`mailto:${email}?subject=Contacto%20desde%20tu%20portafolio`}>Enviar un correo <Send size={16}/></a><button className="button button-ghost" onClick={copyEmail}>{copied?'Correo copiado':'Copiar correo'} {copied?<CheckCircle2 size={16}/>:<Mail size={16}/>}</button></div></div>
        <div className="contact-socials"><a href="https://github.com/GenaroDominguez96" target="_blank" rel="noreferrer"><Github size={17}/> GitHub <ArrowUpRight size={13}/></a><a href="https://www.linkedin.com/in/genaro-armando-dominguez-alejandre-378b4144a/" target="_blank" rel="noreferrer"><Linkedin size={17}/> LinkedIn <ArrowUpRight size={13}/></a><span><BriefcaseBusiness size={16}/> Disponible para oportunidades</span></div>
      </div></section>
    </main>
    <footer className="footer section-wrap"><a className="brand" href="#inicio"><span className="brand-mark">GD</span><span>GENARO<span className="brand-dot">.</span></span></a><span>Diseñado y desarrollado por Genaro Domínguez</span><span>© {new Date().getFullYear()} · Todos los derechos reservados</span></footer>
  </div>;
}
