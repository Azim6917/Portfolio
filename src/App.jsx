import React, { useRef } from 'react'
import { BrowserRouter, useLocation } from 'react-router-dom'
import { CaseStudy, Home, Missing, usePageMetadata } from './editorial/Pages'
import { Footer, Header, ResumeDialog } from './editorial/Layout'
import { PageMotion, PenTrail, RouteScroll } from './editorial/Motion'
import { projectPath, projects } from './editorial/content'

function Portfolio() {
  const { pathname } = useLocation()
  const path = pathname.replace(/\/+$/, '') || '/'
  const project = projects.find((item) => projectPath(item) === path)
  const home = path === '/'
  const dialog = useRef(null)

  usePageMetadata(project, !home && !project)

  function showResume() {
    if (!dialog.current?.open) dialog.current?.showModal()
  }

  return <PageMotion>
    <a className="skip-link" href="#main-content">Skip to content</a>
    <Header onResume={showResume} />
    {home ? <Home onResume={showResume} /> : project ? <CaseStudy key={project.slug} project={project} /> : <Missing />}
    <Footer onResume={showResume} />
    <ResumeDialog dialogRef={dialog} />
    <PenTrail />
    <RouteScroll />
  </PageMotion>
}

export default function App() {
  return <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
    <Portfolio />
  </BrowserRouter>
}
