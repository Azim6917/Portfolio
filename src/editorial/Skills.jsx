import React, { useState } from 'react'
import { Icon } from './Icons'
import { PageLink, Reveal } from './Motion'
import { projects, projectPath } from './content'

const layers = [
  {
    title: 'Frontend', icon: 'browser',
    tools: 'React, Redux, JavaScript, Angular, HTML, CSS, Tailwind CSS',
    example: 'I used React and Redux to keep the GearUp catalog in sync as buyers searched and filtered products.',
    project: projects[2],
  },
  {
    title: 'Backend & data', icon: 'database',
    tools: 'Node.js, Express, REST APIs, Python, MongoDB, MySQL, Firebase',
    example: 'In BrainNex, Express handles tutor requests and quiz generation. Firebase stores each learner’s progress.',
    project: projects[1],
  },
  {
    title: 'Cloud & networking', icon: 'cloud',
    tools: 'AWS EC2, VPC, S3, IAM, RDS, Elastic Load Balancing, CloudWatch',
    example: 'I put the web servers in public subnets and kept the application servers and database private in my AWS lab.',
    project: projects[0],
  },
  {
    title: 'Systems & deployment', icon: 'terminal',
    tools: 'Linux, Bash, AWS CLI, Git, GitHub, Docker, Terraform, Vercel',
    example: 'I deployed BrainNex’s React client on Vercel and connected it to an Express API running on Render.',
    project: projects[1],
  },
]

function StackDrawing({ active }) {
  return <svg className="stack-drawing" viewBox="0 0 380 420" fill="none" stroke="currentColor"
    strokeWidth="1.6" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true">
    <defs>
      <pattern id="hatching" width="5" height="5" patternUnits="userSpaceOnUse">
        <path d="M0 5 5 0" strokeWidth=".9" />
      </pattern>
    </defs>
    <path d="M29 82v254m322-254v254M190 28v365" strokeDasharray="2 6" />
    {layers.map(({ icon }, i) => <g key={icon} transform={`translate(190 ${70 + i * 87})`}>
      <g className="stack-layer" data-selected={active === i} style={{ '--step': i }}>
        <path d="M-143 0 0 56 143 0v10L0 68-143 10Z" fill="url(#hatching)" />
        <path className="stack-plane" pathLength="1" d="M-143 0 0-55 143 0 0 56Z" />
        <path d="M-123 0 0-47 123 0 0 48Z" strokeWidth=".7" />
        <Icon name={icon} x="-22" y="-23" size={44} />
        <path d="M-94 0h54m80 0h54" strokeDasharray="2 6" />
      </g>
    </g>)}
  </svg>
}

export function Skills() {
  const [active, setActive] = useState(2)
  const { example, project } = layers[active]
  return <section className="skills-section page-width" id="skills" tabIndex={-1} aria-labelledby="skills-title">
    <p className="eyebrow">Skills</p>
    <h2 id="skills-title">My <em>toolkit.</em></h2>
    <Reveal className="skills-grid">
      <StackDrawing active={active} />
      <div>
        <div className="skill-choices" role="group" aria-label="Choose a skill to see it in a project">
          {layers.map(({ title, tools, icon }, index) => <button key={title} type="button"
            aria-pressed={index === active} aria-controls="skill-example" onClick={() => setActive(index)}>
            <Icon name={icon} size={24} />
            <span><strong>{title}</strong><small>{tools}</small></span>
            <Icon name="arrow" size={20} />
          </button>)}
        </div>
        <div id="skill-example" aria-live="polite">
          <div key={active}>
            <p>{example}</p>
            <PageLink className="text-link" to={projectPath(project)}>{project.name} <Icon name="arrow" size={16} /></PageLink>
          </div>
        </div>
      </div>
    </Reveal>
  </section>
}
