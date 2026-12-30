import React from 'react'
import { credentials } from './content'
import { Icon } from './Icons'
import { Reveal } from './Motion'
import './certifications.css'

// Normalized path lengths keep the writing speed independent of screen size.
function Stroke({ d, delay = 0, duration = .5, weight = 2, ...rest }) {
  return <path className="pen-stroke" pathLength="1" d={d} strokeWidth={weight}
    style={{ '--start': delay + 's', '--duration': duration + 's' }} {...rest} />
}

function Impression({ delay, children, ...rest }) {
  return <g className="impression" style={{ '--start': delay + 's' }} {...rest}>{children}</g>
}

function AwsLettering() {
  return <g transform="translate(207 80)">
    <Stroke d="M7 6C16 1 30 1 30 13V30L32 35M30 18C-4 9 0 45 23 33L30 28" weight={4.6} duration={.4} />
    <Stroke d="M40 4L48 34 57 5 66 34 74 4" weight={4.6} delay={.28} duration={.4} />
    <Stroke d="M103 6C84-3 73 14 91 18C115 23 102 42 81 33" weight={4.6} delay={.58} duration={.32} />
    <Stroke d="M0 44Q47 78 104 44" weight={4} delay={.86} duration={.36} />
    <Stroke d="M92 43Q101 39 109 41Q109 49 104 56" weight={3.5} delay={1.12} duration={.18} />
  </g>
}

function Practitioner() {
  const outline = 'M260 16L394 93V247L260 324L126 247V93Z'
  return <>
    <Impression delay={1.64}>
      <image href="/art/cotton.svg" x="8" y="146" width="155" height="79" />
      <image href="/art/cotton.svg" x="370" y="109" width="136" height="69" />
      <path d={outline} transform="translate(5 6)" fill="url(#practitioner-hatch)" />
      <path d={outline} fill="var(--paper-light)" />
      <path d="M126 93L260 16 394 93 384 99 260 30 136 99ZM126 247L260 324 394 247 384 241 260 310 136 241Z"
        fill="url(#practitioner-hatch)" />
    </Impression>
    <AwsLettering />
    <Stroke d={outline} delay={1.22} duration={1.22} weight={3.5} />
    <Stroke d="M260 310L137 241V99L260 30L383 99V241Z" delay={1.56} duration={1.04} weight={1.6} />
    <Stroke d="M150 160H178M342 160H370M165 247H355" delay={1.83} duration={.6} />
    <Impression delay={1.68}>
      <text x="260" y="166" fontSize="18" letterSpacing="3.4" fontWeight="700">CERTIFIED</text>
    </Impression>
    <Impression delay={2.03}>
      <text x="260" y="202" fontSize="30" fontWeight="600">Cloud</text>
      <text x="260" y="235" fontSize="30" fontWeight="600">Practitioner</text>
    </Impression>
    <Impression delay={2.4}>
      <path d="M260 257L264 268L276 269L267 277L270 288L260 282L250 288L253 277L244 269L256 268Z" fill="currentColor" />
    </Impression>
  </>
}

function Graduate() {
  return <>
    <Impression delay={1.6}>
      <path d="M157 225L109 307L171 290L190 330L229 261M363 225L411 307L349 290L330 330L291 261"
        fill="url(#restart-hatch)" strokeWidth="2.3" />
      <circle cx="264" cy="166" r="139" fill="url(#restart-hatch)" />
      <circle cx="260" cy="160" r="139" fill="var(--paper-light)" />
      <circle cx="260" cy="160" r="131" strokeDasharray="1 4.6" strokeWidth="7" />
    </Impression>
    <AwsLettering />
    <Stroke d="M260 21a139 139 0 1 1-.1 0" delay={1.22} duration={1.27} weight={3} />
    <Stroke d="M260 283a123 123 0 1 0-.1 0" delay={1.53} duration={1.1} weight={1.6} />
    <Stroke d="M201 148H319M194 226H326" delay={1.79} duration={.68} weight={1.2} />
    <Impression delay={1.77}>
      <text x="260" y="191" fontSize="43" fontWeight="650" letterSpacing="-1.8">re/Start</text>
    </Impression>
    <Impression delay={2}>
      <text x="260" y="216" fontSize="17" fontWeight="700" letterSpacing="4">GRADUATE</text>
    </Impression>
    <Stroke d="M222 250L260 236L298 250L260 262ZM238 256V266Q260 279 282 266V256M293 252V267" delay={2.2} duration={.75} />
  </>
}

function Campus() {
  return <>
    <g transform="rotate(-4 260 173)">
      <Impression delay={1.33}>
        <path d="M85 57H449V302H85Z" fill="url(#upgrad-hatch)" />
        <path d="M76 47H440V292H76Z" fill="var(--paper-light)" />
      </Impression>
      <g transform="translate(153 92)" strokeWidth="6.5">
        <Stroke weight={6.5} d="M1 9V29C1 43 24 42 24 23V9M24 17V38M36 9V53M36 24C36 4 63 4 63 24S36 44 36 24" duration={.54} />
        <Stroke weight={6.5} d="M105 4C88-8 70 1 71 20S94 46 106 34V20H92M118 10V38M118 22Q120 8 134 9" delay={.43} duration={.52} />
        <Stroke weight={6.5} d="M165 9V38M165 24C165 3 139 4 139 24S165 43 165 24M202-3V38M202 24C202 3 176 4 176 24S202 43 202 24" delay={.84} duration={.5} />
      </g>
      <Stroke d="M258 47H440V292H76V47H258" delay={1.28} duration={1.18} weight={3} />
      <Stroke d="M258 281H103Q103 264 87 264V75Q103 75 103 58H413Q413 75 429 75V264Q413 264 413 281Z"
        delay={1.49} duration={1.17} weight={1.5} />
      <Impression delay={1.38}>
        <text x="259" y="161" letterSpacing="7" fontWeight="700" fontSize="17">CAMPUS</text>
      </Impression>
      <Stroke d="M128 180H388M140 231H328" delay={1.85} duration={.54} weight={1.25} />
      <Impression delay={1.89}>
        <text x="258" y="216" className="certificate-script" fontSize="32">Full Stack Development</text>
      </Impression>
      <Stroke d="M141 264Q187 209 174 250C160 288 174 259 191 244Q181 268 204 251T222 254L272 249M148 267L288 256"
        delay={2.16} duration={.6} weight={1.8}/>
    </g>
    <Impression delay={2.53}>
      <path d="M357 271L335 333L362 320L377 335L386 291L409 332L419 310L444 316L409 260Z" fill="url(#upgrad-hatch)" />
      <circle cx="385" cy="255" r="45" fill="var(--paper-light)" strokeWidth="3" />
      <circle cx="385" cy="255" r="40" strokeDasharray="1 3" strokeWidth="6" />
      <circle cx="385" cy="255" r="34" />
    </Impression>
    <Stroke d="M372 246L360 255L372 264M381 271L389 239M398 246L410 255L398 264" weight={3.5} delay={2.72} duration={.48} />
  </>
}

const illustrations = { practitioner: Practitioner, restart: Graduate, upgrad: Campus }

function CredentialArt({ id }) {
  const Print = illustrations[id]
  return <Reveal className="credential-art">
    <svg viewBox="0 0 520 350" fill="none" stroke="currentColor" strokeLinecap="round"
      strokeLinejoin="round" aria-hidden="true">
      <defs>
        <pattern id={id + '-hatch'} width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(36)">
          <path d="M1 0V6M4 0V3" strokeWidth="1" />
        </pattern>
      </defs>
      <Print />
      <Stroke d={id === 'upgrad'
        ? 'M39 81V111M24 96H54M482 217V247M467 232H497M459 9V27M450 18H468'
        : 'M77 80L78 110M62 96L94 94M458 217L459 247M444 232H474M410 31V49M401 40H419'}
        delay={2.47} duration={.62} weight={2.2} />
    </svg>
  </Reveal>
}

export function Certifications() {
  return <section className="certifications page-width" id="certifications" tabIndex={-1} aria-labelledby="credentials-title">
    <Reveal className="section-heading">
      <p className="eyebrow">Credentials</p>
      <h2 id="credentials-title">Certifications <em>&amp; training.</em></h2>
    </Reveal>
    {credentials.map(({ id, title, issuer, date, description, url }) =>
      <article key={id} className="credential-row" aria-labelledby={id + '-title'}>
        <div className="credential-copy">
          <p className="eyebrow">{issuer} · {date}</p>
          <h3 id={id + '-title'}>{title}</h3>
          <p>{description}</p>
          <a className="text-link" href={url} target="_blank" rel="noreferrer" aria-label={'Verify ' + title}>
            {id === 'upgrad' ? 'View certificate' : 'Verify on Credly'} <Icon name="upRight" size={17} />
          </a>
        </div>
        <CredentialArt id={id} />
      </article>
    )}
  </section>
}
