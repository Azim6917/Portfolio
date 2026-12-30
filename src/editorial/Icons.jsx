import React from 'react'

const paths = {
  arrow: 'M4 12h15m-6-6 6 6-6 6',
  upRight: 'M6 18 18 6M8 6h10v10',
  down: 'M12 4v15m-6-6 6 6 6-6',
  back: 'M20 12H5m6 6-6-6 6-6',
  download: 'M12 3v12m-4-4 4 4 4-4M5 15v5h14v-5',
  close: 'm6 6 12 12M18 6 6 18',
  menu: 'M4 7h16M4 12h16M4 17h16',
  replay: 'M4 10a8 8 0 1 1 1 7M4 5v5h5',
  copy: 'M8 8h12v12H8zM16 8V4H4v12h4',
  check: 'm5 12 4 4L19 6',
  cloud: 'M6 18a4 4 0 0 1-.5-8A6.5 6.5 0 0 1 18 9a4.5 4.5 0 0 1-.3 9Z',
  server: 'M4 5h16v6H4zm0 8h16v6H4zM7 8h1m-1 8h1m5-8h4m-4 8h4',
  browser: 'M3 4h18v16H3zM3 9h18M6 6.5h.1m3 0h.1M10 12l-3 2.5 3 2.5m4-5 3 2.5-3 2.5',
  terminal: 'M3 5h18v14H3zm4 4 3 3-3 3m6 0h4',
  database: 'M4 6c0-2.2 16-2.2 16 0s-16 2.2-16 0v12c0 2.2 16 2.2 16 0V6M4 12c0 2.2 16 2.2 16 0',
  headset: 'M4 13V11a8 8 0 0 1 16 0v5c0 2-2 4-5 4h-2M4 12h3v6H4a2 2 0 0 1-2-2v-2a2 2 0 0 1 2-2Zm16 0h-3v6h3a2 2 0 0 0 2-2v-2a2 2 0 0 0-2-2Z',
  paperPlane: 'M2 10 22 3l-5 17-5-5-4 4v-6zm6 3L22 3M12 15l10-12',
}

export function Icon({ name, size = 20, ...props }) {
  return <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"
    strokeLinecap="round" strokeLinejoin="round" width={size} height={size} {...props}>
    <path d={paths[name]} />
  </svg>
}
