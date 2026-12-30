import React, { createContext, useContext, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Link, useLocation, useNavigate, useNavigationType } from 'react-router-dom'

const TransitionContext = createContext(null)
const motionQuery = '(prefers-reduced-motion: reduce)'
const finePointerQuery = '(hover: hover) and (pointer: fine)'
const cloudEndMs = 2000
const cloudCoverMs = cloudEndMs * .4
const CoveredContext = createContext(false)
export const usePageCovered = () => useContext(CoveredContext)

export function useMediaQuery(query) {
  const [matches, setMatches] = useState(() => window.matchMedia(query).matches)

  useEffect(() => {
    const media = window.matchMedia(query)
    const update = () => setMatches(media.matches)
    update()
    media.addEventListener('change', update)
    return () => media.removeEventListener('change', update)
  }, [query])

  return matches
}

export function PageMotion({ children }) {
  const location = useLocation()
  const navigate = useNavigate()
  const reduced = useMediaQuery(motionQuery)
  const [transitioning, setTransitioning] = useState(false)
  const [covered, setCovered] = useState(false)
  const pending = useRef(null)

  useEffect(() => {
    const cancel = () => {
      if (!pending.current) return
      clearTimeout(pending.current.cover)
      clearTimeout(pending.current.reveal)
      clearTimeout(pending.current.end)
      setCovered(false)
      pending.current = null
      setTransitioning(false)
    }
    window.addEventListener('popstate', cancel)
    return () => {
      window.removeEventListener('popstate', cancel)
      cancel()
    }
  }, [])

  function transitionTo(event, to) {
    if (reduced || event.defaultPrevented || event.button !== 0 || event.metaKey ||
      event.ctrlKey || event.shiftKey || event.altKey || to.split('#')[0] === location.pathname) return

    event.preventDefault()
    if (pending.current) return
    setTransitioning(true)
    setCovered(true)
    pending.current = {
      cover: setTimeout(() => navigate(to), cloudCoverMs),
      // Start drawing as the paper clears the middle of the viewport.
      reveal: setTimeout(() => setCovered(false), cloudEndMs * .66),
      end: setTimeout(() => {
        pending.current = null
        setTransitioning(false)
      }, cloudEndMs),
    }
  }

  return <TransitionContext.Provider value={transitionTo}>
    <CoveredContext.Provider value={covered}>{children}</CoveredContext.Provider>
    {transitioning && <div className="cloud-transition" style={{ '--crossing': cloudEndMs + 'ms' }} aria-hidden="true">
      <div className="cloud-sheet">
        <div className="cloud-trim" />
      </div>
      <img className="cloud-flight" src="/art/paper-plane.webp" alt="" />
      <div className="cloud-flecks">
        {[0, 1, 2, 3, 4, 5, 6].map((id) => <i key={id} />)}
      </div>
    </div>}
  </TransitionContext.Provider>
}

export function PageLink({ to, onClick, ...props }) {
  const transitionTo = useContext(TransitionContext)
  return <Link to={to} {...props} onClick={(event) => {
    onClick?.(event)
    if (!props.target || props.target === '_self') transitionTo?.(event, to)
  }} />
}

export function RouteScroll() {
  const location = useLocation()
  const navigationType = useNavigationType()
  const positions = useRef(new Map())
  const currentKey = useRef(location.key)
  const lastAddress = useRef(null)

  useLayoutEffect(() => {
    const normalRestoration = history.scrollRestoration
    history.scrollRestoration = 'manual'
    const remember = () => {
      positions.current.set(currentKey.current, window.scrollY)
      if (positions.current.size > 40) positions.current.delete(positions.current.keys().next().value)
    }
    window.addEventListener('scroll', remember, { passive: true })
    return () => {
      history.scrollRestoration = normalRestoration
      window.removeEventListener('scroll', remember)
    }
  }, [])

  useLayoutEffect(() => {
    const address = location.pathname + location.hash
    const initial = lastAddress.current === null
    if (lastAddress.current === address && currentKey.current === location.key) return
    currentKey.current = location.key
    const samePage = !initial && navigationType !== 'POP' &&
      lastAddress.current.split('#')[0] === location.pathname
    const behavior = samePage && !window.matchMedia(motionQuery).matches ? 'smooth' : 'instant'
    lastAddress.current = address
    const anchor = location.hash ? document.getElementById(location.hash.slice(1)) : null
    const heading = document.getElementById('page-title')
    if (navigationType === 'POP' && positions.current.has(location.key)) {
      window.scrollTo({ top: positions.current.get(location.key), behavior: 'instant' })
      if (!initial) (anchor || heading)?.focus({ preventScroll: true })
    } else if (anchor) {
      anchor.scrollIntoView({ behavior })
      if (!initial) anchor.focus({ preventScroll: true })
    } else {
      window.scrollTo({ top: 0, behavior })
      if (!initial) heading?.focus({ preventScroll: true })
    }
  }, [location, navigationType])

  return null
}

export function Reveal({ children, className = '' }) {
  const container = useRef(null)
  const reduced = useMediaQuery(motionQuery)

  useEffect(() => {
    const element = container.current
    if (!element || element.dataset.reveal === 'drawn') return
    if (reduced || !('IntersectionObserver' in window)) {
      element.dataset.reveal = 'drawn'
      return
    }
    const watcher = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      element.dataset.reveal = 'drawn'
      watcher.disconnect()
    }, { rootMargin: '0px 0px -5% 0px', threshold: .15 })
    element.dataset.reveal = 'waiting'
    watcher.observe(element)
    return () => watcher.disconnect()
  }, [reduced])

  return <div ref={container} className={'reveal ' + className}>{children}</div>
}

const inkLifetime = 2600
const maxMarks = 560

export function PenTrail() {
  const reduced = useMediaQuery(motionQuery)
  const finePointer = useMediaQuery(finePointerQuery)
  const canvasRef = useRef(null)
  const enabled = !reduced && finePointer

  useEffect(() => {
    if (!enabled) return
    const canvas = canvasRef.current
    const context = canvas?.getContext('2d')
    if (!context) return
    let marks = []
    let drawingPointer = null
    let lastPoint = null
    let frame = 0
    let width = 0
    let height = 0

    function sizeToScreen() {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.6)
      width = window.innerWidth
      height = window.innerHeight
      canvas.width = Math.round(width * dpr)
      canvas.height = Math.round(height * dpr)
      context.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    function paint(now) {
      frame = 0
      context.clearRect(0, 0, width, height)
      marks = marks.filter((mark) => now - mark.born < inkLifetime)
      for (const { x, y, radius, born, opacity, angle } of marks) {
        context.globalAlpha = opacity * Math.max(0, 1 - ((now - born) / inkLifetime) ** 2)
        context.beginPath()
        context.ellipse(x, y, radius * 1.3, radius, angle, 0, Math.PI * 2)
        context.fillStyle = '#254ac7'
        context.fill()
      }
      if (marks.length) frame = requestAnimationFrame(paint)
    }

    function begin(event) {
      if (event.pointerType === 'touch' || event.button !== 0 ||
        event.target.closest('a, button, label, input, textarea, select, [contenteditable], dialog')) return
      drawingPointer = event.pointerId
      lastPoint = { x: event.clientX, y: event.clientY }
    }

    function move(event) {
      if (drawingPointer !== event.pointerId || !lastPoint) return
      if (!(event.buttons & 1)) return end()
      const x = event.clientX
      const y = event.clientY
      const distance = Math.hypot(x - lastPoint.x, y - lastPoint.y)
      if (distance < 5) return
      const count = Math.min(12, Math.ceil(distance / 7))
      const born = performance.now()
      for (let i = 1; i <= count; i++) {
        const mix = i / count
        const markX = lastPoint.x + (x - lastPoint.x) * mix
        const markY = lastPoint.y + (y - lastPoint.y) * mix
        marks.push({ x: markX, y: markY, born, radius: 1 + Math.random() * 2, opacity: .52, angle: Math.random() * Math.PI })
        if (i % 2 === 0) marks.push({ x: markX + (Math.random() - .5) * 13, y: markY + (Math.random() - .5) * 13, born,
          radius: .55 + Math.random(), opacity: .42, angle: .4 })
      }
      if (marks.length > maxMarks) marks.splice(0, marks.length - maxMarks)
      lastPoint = { x, y }
      if (!frame) frame = requestAnimationFrame(paint)
    }

    function end() {
      drawingPointer = null
      lastPoint = null
    }

    function clear() {
      end()
      marks = []
      cancelAnimationFrame(frame)
      frame = 0
      context.clearRect(0, 0, width, height)
    }

    sizeToScreen()
    window.addEventListener('pointerdown', begin)
    window.addEventListener('pointermove', move, { passive: true })
    window.addEventListener('pointerup', end)
    window.addEventListener('pointercancel', end)
    window.addEventListener('blur', clear)
    window.addEventListener('resize', sizeToScreen, { passive: true })
    document.addEventListener('visibilitychange', clear)

    return () => {
      clear()
      window.removeEventListener('pointerdown', begin)
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerup', end)
      window.removeEventListener('pointercancel', end)
      window.removeEventListener('blur', clear)
      window.removeEventListener('resize', sizeToScreen)
      document.removeEventListener('visibilitychange', clear)
    }
  }, [enabled])

  return enabled && <canvas ref={canvasRef} className="pen-trail" aria-hidden="true" />
}
