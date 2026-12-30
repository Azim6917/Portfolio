import { Repair } from './Repair'
import { Skills } from './Skills'
import React, { useEffect, useState } from 'react'
import { ArchitecturePlate, AwsReplay, Workflow } from './Diagrams'
import { Etching, HeroDrawing } from './Art'
import { Icon } from './Icons'
import { PageLink, Reveal, useMediaQuery } from './Motion'
import { Certifications } from './Certifications'
import { person, projectPath, projects } from './content'

function Stack({ items }) {
  return <ul className="tech-stack" aria-label="Technologies">
    {items.map((technology) => <li key={technology}>{technology}</li>)}
  </ul>
}

function ProjectArt({ project, priority = false }) {
  return project.art
    ? <Etching name={project.art} alt={project.alt} priority={priority} />
    : <ArchitecturePlate priority={priority} />
}

function ProjectRow({ project, index }) {
  return <article className={'project-row ' + (index % 2 ? 'image-right' : 'image-left')} aria-labelledby={project.slug}>
    <Reveal className="project-visual">
      <ProjectArt project={project} />
    </Reveal>
    <Reveal className="project-copy">
      <p className="eyebrow"><span aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>{project.category}</p>
      <h3 id={project.slug}><PageLink to={projectPath(project)}>{project.name}</PageLink></h3>
      <p>{project.description}</p>
      <Stack items={project.stack} />
      <PageLink to={projectPath(project)} className="text-link" aria-label={'Read ' + project.name + ' case study'}>
        Read case study <Icon name="arrow" size={18} />
      </PageLink>
    </Reveal>
  </article>
}

function Work() {
  return <section className="work-section page-width" id="projects" tabIndex={-1} aria-labelledby="work-title">
    <Reveal className="section-heading">
      <p className="eyebrow">Portfolio</p><h2 id="work-title">Selected <em>work.</em></h2>
    </Reveal>
    {projects.map((project, index) => <ProjectRow key={project.slug} project={project} index={index} />)}
  </section>
}

const experience = [
  {
    title: 'CAP Associate',
    dates: 'Jul – Dec 2024',
    summary: 'I verified customer orders and followed them through inventory and fulfillment at Amazon in Pune.',
    details: [
      'Checked order details and monitored inventory so I could spot problems that might delay fulfillment.',
      'Worked with other teams to resolve issues while following Amazon’s procedures for accuracy and safety.',
    ],
  },
  {
    title: 'Technical Associate',
    dates: 'Apr – Oct 2023',
    summary: 'On Amazon’s D2AS support team in Pune, I diagnosed device, hardware and software problems.',
    details: [
      'Monitored system performance and worked with teammates when a technical issue disrupted day-to-day operations.',
      'Recorded the symptoms and the fix so the next person handling a similar issue had a starting point.',
    ],
  },
]

function Experience() {
  const [open, setOpen] = useState([true, false])
  const [active, setActive] = useState(0)
  const compact = useMediaQuery('(max-width: 730px)')
  function toggle(index) {
    const next = open.map((expanded, i) => index === i ? !expanded : expanded)
    setOpen(next)
    setActive(next[index] ? index : next[1] ? 1 : 0)
  }
  return <section className="experience-section" id="experience" tabIndex={-1} aria-labelledby="experience-title">
    <div className="page-width experience-grid">
      <div>
        <p className="eyebrow">Experience</p>
        <h2 id="experience-title">Working <em>through problems.</em></h2>
        <Reveal className="timeline-ink">
          <ol className="experience-list">
            {experience.map(({ title, dates, summary, details }, index) => <li key={title} data-open={open[index]}>
              <p className="eyebrow">{dates}</p>
              <h3><button aria-expanded={open[index]} aria-controls={'role-' + index}
                type="button" onClick={() => toggle(index)}>
                <span>{title} <em>· Amazon</em></span><span className="expand-symbol" aria-hidden="true" />
              </button></h3>
              <p>{summary}</p>
              <div className="role-detail" id={'role-' + index} aria-hidden={!open[index]}>
                <div>
                  {compact && index === 1 && open[index] && <Repair />}
                  {details.map(detail => <p key={detail}>{detail}</p>)}
                </div>
              </div>
            </li>)}
          </ol>
        </Reveal>
      </div>
      <Reveal className="experience-art">
        {!compact && active === 1 ? <Repair /> : <>
        <Etching name="experience" alt="A headset on a stand beside a closed notebook and fountain pen" />
        <div key={open.join('-')} className="voice-wave" aria-hidden="true">
          {[6, 11, 21, 13, 33, 45, 19, 10, 27, 36, 16, 24, 11, 6].map((height, index) =>
            <i key={index} style={{ height, '--step': index }} />)}
        </div>
        </>}
      </Reveal>
    </div>
  </section>
}

function About() {
  return <section className="about-section page-width" id="about" tabIndex={-1} aria-labelledby="about-title">
    <div className="about-grid">
      <Reveal className="portrait-wrap">
        <figure className="portrait">
          <img src="/images/azim_photo.jpeg" width="900" height="1600" alt="Azim Sarwad" loading="lazy" decoding="async" draggable="false" />
          <figcaption>Azim Sarwad <span>Pune, India</span></figcaption>
        </figure>
      </Reveal>
      <Reveal className="about-copy">
        <p className="eyebrow">About</p>
        <h2 id="about-title">I’m <em>Azim.</em></h2>
        <p>I’m a full-stack developer in Pune, an AWS Certified Cloud Practitioner, and an AWS re/Start graduate. I like building web apps and understanding how they run, from an Express route to the load balancer in front of it.</p>
        <p>My time at Amazon taught me to troubleshoot under pressure and leave clear notes for the next person. I bring that habit to the apps and cloud labs I build.</p>
        <PageLink className="text-link" to="/#contact">Get in touch <Icon name="down" size={16} /></PageLink>
      </Reveal>
    </div>
  </section>
}

export function Home({ onResume }) {
  return <main id="main-content" tabIndex={-1}>
    <section className="hero page-width" id="hero" tabIndex={-1} aria-labelledby="page-title">
      <div className="hero-copy">
        <h1 id="page-title" tabIndex={-1}>Azim <em>Sarwad</em></h1>
        <p className="hero-tagline">I’m a full-stack developer<br /> for the web and <em>the cloud.</em></p>
        <p className="hero-description">Based in Pune, India.<br /><PageLink to="/#certifications">AWS Certified Cloud Practitioner.</PageLink></p>
        <div className="hero-actions">
          <PageLink to="/#projects" className="button primary">Explore work <Icon name="down" size={18} /></PageLink>
          <button type="button" className="button ghost" onClick={onResume}>Choose a résumé <Icon name="download" size={17} /></button>
        </div>
      </div>
      <HeroDrawing />
    </section>
    <nav className="project-index page-width" aria-label="Featured projects">
      {projects.map((project, index) => <PageLink key={project.slug} to={projectPath(project)} aria-label={project.name}>
        <span className="index-number">{String(index + 1).padStart(2, '0')}</span>
        <span className="index-name">{index === 0 ? <>AWS<span className="index-suffix"> architecture</span></> : project.name}</span>
        <Icon name="upRight" size={17} />
      </PageLink>)}
    </nav>
    <Work />
    <Experience />
    <Skills />
    <About />
    <Certifications />
  </main>
}

export function usePageMetadata(project, missing = false) {
  useEffect(() => {
    const title = project ? project.name + ' | Azim Sarwad' : missing ? 'Page not found | Azim Sarwad' : 'Azim Sarwad | Full-stack & cloud';
    const description = project?.description || 'Azim Sarwad is a full-stack developer in Pune and AWS Certified Cloud Practitioner. Explore his cloud and web projects.';
    const address = person.site + (project ? projectPath(project) : '/');
    document.title = title
    document.querySelector('meta[name="description"]')?.setAttribute('content', description)
    document.querySelector('meta[property="og:title"]')?.setAttribute('content', title)
    document.querySelector('meta[property="og:description"]')?.setAttribute('content', description)
    document.querySelector('meta[property="og:url"]')?.setAttribute('content', address)
    document.querySelector('link[rel="canonical"]')?.setAttribute('href', address)
  }, [project, missing])
}

export function CaseStudy({ project }) {
  const aws = project.slug === 'aws-three-tier-architecture'
  const next = projects[(projects.indexOf(project) + 1) % projects.length]

  return <main className="case-page page-width" id="main-content" tabIndex={-1}>
    <div className="case-back">
      <PageLink className="text-link" to="/#projects"><Icon name="back" size={17} /> Selected work</PageLink>
    </div>
    <header className="case-hero">
      <div className="case-hero-copy">
        <p className="eyebrow">{project.category}</p>
        <h1 id="page-title" tabIndex={-1}>{project.title[0]} <em>{project.title[1]}</em></h1>
        <p>{project.summary}</p>
        <Stack items={project.stack} />
        <div className="case-actions">
          {project.demo ? <>
            <a href={project.demo} className="button primary" target="_blank" rel="noreferrer">
              Live demo <Icon name="upRight" size={17} />
            </a>
            <PageLink to={projectPath(project) + '#workflow'} className="button ghost">
              How it works <Icon name="down" size={17} />
            </PageLink>
          </> : <a href={project.repository} className="button primary" target="_blank" rel="noreferrer">
            View GitHub <Icon name="upRight" size={17} />
          </a>}
        </div>
      </div>
      <div className="case-illustration"><ProjectArt project={project} priority /></div>
    </header>
    {aws ? <AwsReplay /> : <Workflow project={project} />}
    <section className="case-notes" aria-labelledby="notes-title">
      <p className="eyebrow">Case notes</p>
      <h2 id="notes-title">Behind <em>the build.</em></h2>
      <div className="case-analysis">
        <div className="case-tools">
          <h3>Skills &amp; tools</h3>
          <dl>{project.tools.map(([skill, tools]) => <div key={skill}>
            <dt>{skill}</dt><dd>{tools}</dd>
          </div>)}</dl>
        </div>
        <div className="case-story">
          <h3>{project.focus}</h3>
          {project.notes.map(([title, description, label, path], index) => <Reveal key={title} className="case-entry">
            <span aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
            <div>
              <h4>{title}</h4>
              <p>{description}</p>
              {aws && path && <a href={project.repository + '/blob/main/' + path} target="_blank" rel="noreferrer" className="text-link">
                {label} <Icon name="upRight" size={15} />
              </a>}
            </div>
          </Reveal>)}
        </div>
      </div>
    </section>
    <PageLink className="next-project" to={projectPath(next)}>
      <span><small>Next project</small><strong>{next.name}</strong></span>
      <Icon name="arrow" size={27} />
    </PageLink>
  </main>
}

export function Missing() {
  return <main id="main-content" className="missing-page page-width" tabIndex={-1}>
    <p className="eyebrow">404</p>
    <h1 id="page-title" tabIndex={-1}>Page not <em>found.</em></h1>
    <PageLink className="button primary" to="/"><Icon name="back" size={17} /> Back to the portfolio</PageLink>
  </main>
}
