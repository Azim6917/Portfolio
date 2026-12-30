import React from 'react'
import { Reveal } from './Motion'

// A short illustration of troubleshooting, separate from the work history.
export function Repair() {
  return <Reveal className="repair-entrance"><figure className="repair">
    <svg viewBox="0 0 600 450" fill="none" stroke="currentColor" strokeWidth="2.25"
      strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <defs>
        <pattern id="metal" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(32)">
          <path d="M1 0v6m3-6v3" strokeWidth=".9" />
        </pattern>
        <pattern id="screen-grid" width="24" height="24" patternUnits="userSpaceOnUse">
          <path d="M0 24V0h24" opacity=".18" strokeWidth="1" />
        </pattern>
      </defs>
      <g className="repair-device">
        <path fill="url(#metal)" d="M123 86l17-12h295q17 0 17 16v196l-13 15H122z"/>
        <rect x="112" y="83" width="329" height="222" rx="13" fill="#fffcf6" />
        <rect x="120" y="91" width="313" height="207" rx="9" strokeWidth="1" />
        <rect x="133" y="103" width="286" height="169" rx="6" fill="url(#screen-grid)" />
        <path d="M153 121h29m6 0h7m-43 134h58m-58-6h28M263 285h23"/>
        <path fill="#fffcf6" d="M113 305h337l53 55H58Z" />
        <path fill="url(#metal)" d="M58 360h445v7q0 7-9 7H69q-11 0-11-9Z" />
        <path d="M235 353l5-12h78l6 12Z" />
        {[0,1,2].map(row => <g key={row} transform={`translate(${138-row*6} ${311+row*9})`}>
          {Array.from({length: 14}, (_,i) => <path key={i} transform={`translate(${i*(20+row)} 0)`} d="M0 0h16l1 5H-1Z" strokeWidth="1" />)}
        </g>)}
        <path d="M39 385q228-12 511-3M87 391q257-10 417-4m-376 9 256-3" strokeWidth="1" />
        <path className="repair-error" d="M150 191h38l11-26 18 55 17-29h18m53 0h27l15-33 18 52 13-19h26M268 174l22 32m0-32-22 32" strokeWidth="4"/>
        <path className="repair-signal" pathLength="1" d="M150 191h38l11-26 18 55 17-29h27l10-16 11 16h50l15-33 18 52 13-19h26" strokeWidth="4"/>
        <g className="repair-check" transform="translate(379 135)">
          <circle r="17" fill="#fffcf6" />
          <path d="M-8 0l5 5 11-12" strokeWidth="3" />
        </g>
      </g>
      <g transform="translate(440 278)">
        <g className="repair-gear">
          <path fill="#fffcf6" d={Array.from({length:48}, (_,i) => {
            const angle = i * Math.PI / 24
            const r = i % 4 < 2 ? 67 : 53
            return (i ? 'L' : 'M') + r * Math.cos(angle) + ' ' + r * Math.sin(angle)
          }).join('') + 'Z'} />
          <circle r="47" fill="url(#metal)" /><circle r="35" fill="#fffcf6" />
          <path d="M-21 0l10-18h22L21 0 11 18h-22Z" fill="url(#metal)" />
        </g>
        <g className="repair-tool">
          <path fill="#fffcf6" d="M-26 10Q-36-16-7-28L-11-8 4 4 19-8 20-23Q38-9 20 18L14 137C14 158-17 158-15 137L-13 23Z"/>
          <path fill="url(#metal)" d="M-8 28H12L8 122H-9Z" />
          <circle cy="137" r="7" />
          <path d="M-23 5l9 10m-10-17 7 9M21 1l-9 11"/>
        </g>
      </g>
      <path className="repair-rays" d="M89 120l-29-12m41-7L78 72m35 10-7-23m399 166 30-27m-15 49 37-11m-30 31 20 2"/>
    </svg>
    <figcaption>Diagnose <span>→</span> Repair <span>→</span> Verify</figcaption>
  </figure></Reveal>
}
