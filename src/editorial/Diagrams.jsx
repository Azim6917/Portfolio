import React, { useEffect, useRef, useState } from 'react'
import { Etching } from './Art'
import { Icon } from './Icons'
import { useMediaQuery } from './Motion'

const requestPath = [
  ['cloud', 'Load balancer', 'Public entry'],
  ['server', 'nginx', '2 web servers'],
  ['terminal', 'Node.js', '2 app servers'],
  ['database', 'RDS MySQL', 'Private database'],
]

export function ArchitecturePlate({ priority }) {
  return <figure className="architecture-plate">
    <div className="architecture-plot">
      <Etching name="etched-server" className="architecture-stamp" priority={priority} />
      <svg className="architecture-orbit" viewBox="0 0 510 224" fill="none" aria-hidden="true">
        <path pathLength="1" d="M12 147C42 16 302-14 470 55c95 39-32 142-190 141C152 195 53 201 12 147Z" />
      </svg>
      <span className="architecture-note">Mumbai · ap-south-1</span>
    </div>
    <ol className="architecture-nodes">
      {requestPath.map(([icon, label, role]) => <li key={label}>
        <Icon name={icon} size={23} /><strong>{label}</strong><span>{role}</span>
      </li>)}
    </ol>
    <figcaption>Request path across the three tiers</figcaption>
  </figure>
}

const statuses = [
  'Both web servers are healthy.',
  'I stopped web-a. The target group lists it as unused.',
  'Traffic goes to web-b. The app stays online.',
]

export function AwsReplay() {
  const [stage, setStage] = useState(0)
  const [playing, setPlaying] = useState(false)
  const timeouts = useRef([])
  const reduced = useMediaQuery('(prefers-reduced-motion: reduce)')

  function cancel() {
    timeouts.current.forEach(clearTimeout)
    timeouts.current = []
  }

  useEffect(() => cancel, [])

  function replay() {
    cancel()
    if (reduced) {
      setStage(2)
      setPlaying(false)
      return
    }
    setStage(0)
    setPlaying(true)
    timeouts.current = [
      setTimeout(() => setStage(1), 720),
      setTimeout(() => setStage(2), 1780),
      setTimeout(() => setPlaying(false), 2600),
    ]
  }

  return <section className="simulation" aria-labelledby="simulation-title">
    <div className="simulation-copy">
      <p className="eyebrow">Web tier · simulation</p>
      <h2 id="simulation-title">What happens when <em>one server stops?</em></h2>
      <p>The replay shows the web-tier failover I tested in the AWS lab.</p>
      <button className="button primary" type="button" onClick={replay} disabled={playing}>
        <Icon name="replay" size={18} /> {playing ? 'Replaying test' : 'Replay test'}
      </button>
      <p className="simulation-status" aria-live="polite"><span />{statuses[stage]}</p>
    </div>
    <div className="simulation-figure" data-stage={stage}>
      <div className="sim-balancer"><Icon name="cloud" size={27} /><span>Load balancer</span></div>
      <div className="sim-routes" aria-hidden="true">
        <svg viewBox="0 0 480 146" preserveAspectRatio="none" fill="none">
          <path className="left-route" d="M240 2C240 66 108 46 108 137" />
          <path className="right-route" d="M240 2C240 66 372 46 372 137" />
        </svg>
        <span className="sim-plane"><Icon name="paperPlane" size={25} /></span>
      </div>
      <div className="sim-servers">
        <div className="sim-server" data-stopped={stage >= 1}>
          <img src="/art/etched-server.webp" width="383" height="198" alt="" loading="lazy" draggable="false" />
          <strong>web-a</strong><span>{stage >= 1 ? 'Stopped · Unused' : 'Healthy'}</span>
        </div>
        <div className="sim-server">
          <img src="/art/etched-server.webp" width="383" height="198" alt="" loading="lazy" draggable="false" />
          <strong>web-b</strong><span>Healthy</span>
        </div>
      </div>
    </div>
  </section>
}

export function Workflow({ project }) {
  const [active, setActive] = useState(0)
  const [, title, description] = project.workflow[active]
  return <section className="workflow" id="workflow" tabIndex={-1} aria-labelledby="workflow-title">
    <h2 id="workflow-title">{project.slug === 'brainnex' ? 'A short study session' : 'From catalog to inventory'}</h2>
    <div className="workflow-steps" role="group" aria-label="Project workflow">
      {project.workflow.map(([name], index) => <button type="button" key={name} aria-pressed={index === active}
        aria-controls="workflow-description" onClick={() => setActive(index)}>
        <span aria-hidden="true">{String(index + 1).padStart(2, '0')}</span> {name}
      </button>)}
    </div>
    <div id="workflow-description" className="workflow-description" aria-live="polite">
      <div key={active}>
        <h3>{title}</h3><p>{description}</p>
      </div>
    </div>
  </section>
}
