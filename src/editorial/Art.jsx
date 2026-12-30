import React, { useEffect, useRef, useState } from 'react'
import { useMediaQuery, usePageCovered } from './Motion'
import { bookScene, headsetScene } from './scenes'
import { preparePrint, rollWheel } from './ink'

const prints = {
  'cloud-computer': [580, 454, 3050],
  'etched-server': [383, 198, 2150],
  brainnex: [620, 583, 4020],
  gearup: [620, 464, 3330],
  experience: [820, 615, 2820],
}

async function timingMap() {
  const map = new Image()
  map.src = '/art/cloud-ink-timing.png'
  await map.decode()
  return map
}

export function Etching({ name, alt = '', className = '', priority = false, children }) {
  const [width, height, duration] = prints[name]
  const hero = name === 'cloud-computer'
  const reduced = useMediaQuery('(prefers-reduced-motion: reduce)')
  const covered = usePageCovered()
  const frame = useRef(null)
  const original = useRef(null)
  const canvas = useRef(null)
  const [phase, setPhase] = useState('waiting')
  const finished = phase === 'complete' || phase === 'still'

  useEffect(() => {
    if (finished || covered) return
    const target = canvas.current
    const image = original.current
    const ctx = !reduced && target.getContext('2d', { willReadFrequently: true })
    if (!ctx) {
      setPhase('still')
      return
    }

    let active = true
    let visible = false
    let started = false
    let animation
    let paint
    let elapsed = 0
    let last = null

    function draw(now) {
      if (last !== null) elapsed += Math.min(now - last, 80)
      last = now
      if (elapsed >= duration) {
        setPhase('complete')
        return
      }
      paint(elapsed)
      animation = requestAnimationFrame(draw)
    }

    function resume() {
      cancelAnimationFrame(animation)
      last = null
      if (visible && paint && !document.hidden) animation = requestAnimationFrame(draw)
    }

    async function load() {
      started = true
      try {
        const [map] = await Promise.all([hero && timingMap(), image.decode()])
        if (!active) return
        if (name === 'brainnex') {
          paint = bookScene(ctx, image)
        } else if (name === 'experience') {
          paint = headsetScene(ctx, image)
        } else if (name === 'gearup') {
          const layer = document.createElement('canvas')
          layer.width = width
          layer.height = height
          const ink = preparePrint(layer.getContext('2d'), image, map, name, duration)
          paint = ms => { ink(ms); rollWheel(ctx, layer, ms) }
        } else {
          paint = preparePrint(ctx, image, map, name, duration)
        }
        setPhase('drawing')
        resume()
      } catch {
        if (active) setPhase('still')
      }
    }

    function onView(inView) {
      visible = inView
      if (visible && !started) load()
      else resume()
    }

    const threshold = hero ? .12 : .36
    const observer = 'IntersectionObserver' in window ? new IntersectionObserver(([entry]) =>
      onView(entry.isIntersecting && entry.intersectionRatio >= threshold), { threshold }) : null
    if (observer) observer.observe(frame.current)
    else onView(true)
    document.addEventListener('visibilitychange', resume)
    return () => {
      active = false
      observer?.disconnect()
      cancelAnimationFrame(animation)
      document.removeEventListener('visibilitychange', resume)
    }
  }, [name, hero, reduced, covered, finished, width, height, duration])

  return <figure className={'etching ' + className} data-phase={phase} data-print={name} ref={frame}>
    <img ref={original} className="etching-image" src={'/art/' + name + '.webp'}
      srcSet={hero ? '/art/cloud-computer-small.webp 580w, /art/cloud-computer.webp 871w' : undefined}
      sizes={hero ? '(max-width: 730px) 92vw, (max-width: 1100px) 52vw, 700px' : undefined}
      width={width} height={height} alt={alt} draggable="false" decoding="async"
      loading={priority ? 'eager' : 'lazy'} fetchPriority={priority ? 'high' : 'auto'} />
    {!finished && <canvas width={width} height={height} ref={canvas} aria-hidden="true" />}
    {children}
  </figure>
}

export function HeroDrawing() {
  return <Etching className="hero-drawing" name="cloud-computer" priority
    alt="An ink-drawn computer floating on clouds, connected by a cable to a stack of servers">
    <img className="hero-plane" src="/art/paper-plane.webp" width="124" height="71" alt="" draggable="false" />
  </Etching>
}
