import React, { useEffect, useRef, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { person, resumes } from './content'
import { Icon } from './Icons'
import { PageLink, Reveal } from './Motion'

const navigation = [
  ['Work', '#projects'],
  ['Experience', '#experience'],
  ['Skills', '#skills'],
  ['About', '#about'],
  ['Certifications', '#certifications'],
  ['Contact', '#contact'],
]

function Wordmark() {
  return <PageLink className="wordmark" to="/" aria-label="Azim Sarwad home">
    <img src="/art/as-mark.svg" alt="" width="68" height="50" />
  </PageLink>
}

function useCurrentSection(pathname) {
  const [section, setSection] = useState('')
  useEffect(() => {
    if (pathname !== '/') return
    const sections = navigation.map(([, hash]) => document.querySelector(hash))
    let frame
    function track() {
      const line = Math.min(innerHeight * .34, 300)
      let active = ''
      for (const element of sections) {
        if (element && element.getBoundingClientRect().top <= line) active = '#' + element.id
      }
      if (scrollY + innerHeight >= document.documentElement.scrollHeight - 3) active = '#contact'
      setSection(active)
      frame = null
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(track)
    }
    track()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
    }
  }, [pathname])
  return pathname.startsWith('/projects/') ? '#projects' : pathname === '/' ? section : ''
}

export function Header({ onResume }) {
  const location = useLocation()
  const [menu, setMenu] = useState(false)
  const menuToggle = useRef(null)
  const header = useRef(null)

  useEffect(() => { setMenu(false) }, [location.key])
  useEffect(() => {
    if (!menu) return
    function dismiss(event) {
      if (event.key === 'Escape') {
        setMenu(false)
        menuToggle.current?.focus()
      }
    }
    function closeOutside(event) {
      if (!header.current?.contains(event.target)) setMenu(false)
    }
    const wide = window.matchMedia('(min-width: 731px)')
    const closeWide = (event) => { if (event.matches) setMenu(false) }
    window.addEventListener('keydown', dismiss)
    document.addEventListener('pointerdown', closeOutside)
    wide.addEventListener('change', closeWide)
    return () => {
      window.removeEventListener('keydown', dismiss)
      document.removeEventListener('pointerdown', closeOutside)
      wide.removeEventListener('change', closeWide)
    }
  }, [menu])

  const section = useCurrentSection(location.pathname)
  const current = hash => section === hash ? 'location' : undefined

  return <header className="site-header" ref={header}>
    <div className="site-nav page-width">
      <Wordmark />
      <nav aria-label="Main navigation" className="desktop-nav">
        {navigation.map(([name, hash]) => <PageLink key={hash} to={'/' + hash} aria-current={current(hash)}>{name}</PageLink>)}
      </nav>
      <div className="nav-controls">
        <button className="button outline compact" type="button" onClick={onResume}>
          Résumé <Icon name="download" size={16} />
        </button>
        <button className="nav-menu-toggle" type="button" ref={menuToggle}
          aria-label={menu ? 'Close menu' : 'Open menu'} aria-expanded={menu} aria-controls="mobile-menu"
          onClick={() => setMenu(!menu)}>
          <Icon name={menu ? 'close' : 'menu'} size={22} />
        </button>
      </div>
      <nav className="mobile-nav" id="mobile-menu" aria-label="Mobile navigation" hidden={!menu}>
        {navigation.map(([name, hash]) => <PageLink key={hash} onClick={() => setMenu(false)} to={'/' + hash}
          aria-current={current(hash)}>{name}<Icon name="down" size={15} /></PageLink>)}
      </nav>
    </div>
  </header>
}

export const roleIcons = ['headset', 'cloud', 'terminal']

export function ResumeDialog({ dialogRef }) {
  function dismissBackdrop(event) {
    if (event.target === event.currentTarget) dialogRef.current.close()
  }
  return <dialog ref={dialogRef} id="resume-dialog" className="resume-dialog" aria-labelledby="resume-heading"
    aria-describedby="resume-intro" onClick={dismissBackdrop}>
    <div className="resume-panel">
      <div className="resume-top">
        <h2 id="resume-heading">Download a résumé</h2>
        <form method="dialog">
          <button className="icon-button" type="submit" aria-label="Close résumé chooser" autoFocus>
            <Icon name="close" size={22} />
          </button>
        </form>
      </div>
      <p id="resume-intro">Choose the role you’re hiring for.</p>
      <ul className="resume-roles">
        {resumes.map(([name, description, slug], index) => <li key={slug}>
          <a href={'/resumes/azim-sarwad-' + slug + '.pdf'} download>
            <Icon name={roleIcons[index]} size={22} />
            <span><strong>{name}</strong><small>{description}</small></span>
            <Icon name="download" size={18} />
          </a>
        </li>)}
      </ul>
      <a className="text-link" href="/resume.pdf" download="Azim-Sarwad-Resume.pdf">General résumé <Icon name="download" size={15} /></a>
    </div>
  </dialog>
}

export function Footer({ onResume }) {
  const [clipboardStatus, setClipboardStatus] = useState('')

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(person.email)
      setClipboardStatus('Email address copied.')
    } catch {
      setClipboardStatus('Select the email address above to copy it.')
    }
  }

  return <footer className="site-footer" id="contact" tabIndex={-1}>
    <div className="page-width footer-inner">
      <Reveal className="footer-main">
        <div>
          <p className="eyebrow">Contact</p>
          <h2>Let’s <em>talk.</em></h2>
          <a className="footer-email" href={'mailto:' + person.email}>{person.email}</a>
          <button className="icon-button copy-button" type="button" aria-label="Copy email address"
            title="Copy email address" onClick={copyEmail}>
            <Icon name={clipboardStatus === 'Email address copied.' ? 'check' : 'copy'} size={18} />
          </button>
          <p className="copy-status" aria-live="polite">{clipboardStatus}</p>
        </div>
        <div className="footer-links">
          <a href={person.github} target="_blank" rel="noreferrer">GitHub <Icon name="upRight" size={16} /></a>
          <a href={person.linkedin} target="_blank" rel="noreferrer">LinkedIn <Icon name="upRight" size={16} /></a>
          <button type="button" onClick={onResume}>Choose a résumé <Icon name="download" size={17} /></button>
        </div>
      </Reveal>
      <div className="footer-bottom">
        <Wordmark />
        <span>Azim Sarwad · Pune, India</span>
        <PageLink className="top-link" to="/#hero">Back to top <Icon name="upRight" size={15} /></PageLink>
      </div>
    </div>
  </footer>
}
