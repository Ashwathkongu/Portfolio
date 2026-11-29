import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { FiHome, FiMap } from 'react-icons/fi'
import Home from './sections/Home'
import KingdomMap from './sections/KingdomMap'
import About from './sections/About'
import Skills from './sections/Skills'
import Experience from './sections/Experience'
import Projects from './sections/Projects'
import Achievements from './sections/Achievements'

const rooms = { home: Home, map: KingdomMap, about: About, skills: Skills, experience: Experience, projects: Projects, achievements: Achievements }
const aliases = { education: 'about', contact: 'about', 'my-works': 'projects', 'i-work-in': 'skills' }
const readHash = () => window.location.hash.slice(1) || 'home'
function roomFor(hash) {
  const id = Object.hasOwn(aliases, hash) ? aliases[hash] : hash
  return Object.hasOwn(rooms, id) ? id : 'home'
}

function landmarkCamera(marker) {
  const position = getComputedStyle(marker)
  const zoom = 2.2
  // Clamp the pan so the viewport stays within the map at every landmark.
  const offset = axis => Math.max(1 - zoom, Math.min(0, .5 - parseFloat(position.getPropertyValue(axis)) / 100 * zoom)) * 100 + '%'
  return { '--camera-x': offset('--x'), '--camera-y': offset('--y'), '--camera-scale': zoom }
}

export default function App() {
  const [route, setRoute] = useState(() => ({ hash: readHash(), serial: 0 }))
  const id = roomFor(route.hash)
  const Room = rooms[id]
  const panel = useRef(null)
  const mapPosition = useRef({ top: 0, landmark: null })
  const touch = useRef(null)
  const wheel = useRef({ time: 0, total: 0 })

  const destination = useRef(route.hash)
  const swapTimer = useRef(null)
  const [cloudPass, setCloudPass] = useState(0)

  function navigate(hash, push = true) {
    if (destination.current === hash) return
    const from = roomFor(destination.current)
    const to = roomFor(hash)
    const returning = to === 'map' && from !== 'map' && from !== 'home'
    if (returning) mapPosition.current.landmark = from
    destination.current = hash
    clearTimeout(swapTimer.current)
    if (push && readHash() !== hash) window.history.pushState(null, '', '#' + hash)
    const arrive = () => setRoute(current => ({ hash, serial: current.serial + 1 }))
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setCloudPass(0)
      arrive()
    } else {
      const direction = from === 'home' && to === 'map' ? 'enter-map'
        : from === 'map' && to === 'home' ? 'leave-map' : returning ? 'return-landmark' : 'cross'
      const marker = panel.current?.id === 'map' && panel.current.querySelector('.landmark-' + to)
      const camera = marker ? landmarkCamera(marker) : undefined
      if (camera) {
        for (const property of Object.keys(camera)) marker.parentElement.style.removeProperty(property)
      }
      setCloudPass(current => ({ key: (current?.key || 0) + 1, direction: camera ? 'landmark' : direction, to, camera }))
      swapTimer.current = setTimeout(arrive, camera ? 1000 : 670)
    }
  }

  useEffect(() => {
    const sync = () => navigate(readHash(), false)
    window.addEventListener('hashchange', sync)
    return () => {
      window.removeEventListener('hashchange', sync)
      clearTimeout(swapTimer.current)
    }
  }, [])

  useLayoutEffect(() => {
    const section = panel.current
    const alias = ['contact', 'education'].includes(route.hash) && section.querySelector('#' + route.hash)
    const landmark = id === 'map' && mapPosition.current.landmark
    if (landmark) {
      const marker = section.querySelector('.landmark-' + landmark)
      if (marker) {
        const terrain = marker.parentElement
        for (const [property, value] of Object.entries(landmarkCamera(marker))) terrain.style.setProperty(property, value)
      }
    }
    section.scrollTop = id === 'map' ? mapPosition.current.top : 0
    if (alias) alias.scrollIntoView({ block: 'start' })
    if (route.serial) {
      const target = (landmark && section.querySelector('a[href="#' + landmark + '"]')) ||
        (alias || section).querySelector('h1,h2,h3') || section
      target.focus({ preventScroll: true })
    }
    touch.current = null
    wheel.current.total = 0
  }, [id, route])

  function follow(event) {
    const link = event.target.closest('a[href^="#"]')
    if (!link || event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    event.preventDefault()
    if (id === 'map') mapPosition.current.landmark = link.closest('.landmark') ? link.hash.slice(1) : null
    navigate(link.hash.slice(1))
  }

  const atBottom = () => panel.current.scrollHeight - panel.current.clientHeight - panel.current.scrollTop <= 2
  const scrollTarget = () => {
    if (id === 'home' && atBottom()) return 'map'
    if (id === 'map' && panel.current.scrollTop <= 1) return 'home'
    return null
  }
  function onWheel(event) {
    const target = scrollTarget()
    if (!target || event.ctrlKey) return
    const delta = target === 'home' ? -event.deltaY : event.deltaY
    if (delta <= Math.abs(event.deltaX)) return
    const now = performance.now()
    if (now - wheel.current.time > 180) wheel.current.total = 0
    wheel.current.time = now
    wheel.current.total += delta * (event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? panel.current.clientHeight : 1)
    if (wheel.current.total >= 48) navigate(target)
  }

  return <div className="gallery" style={cloudPass?.camera} data-journey={cloudPass?.direction} data-home-exit={id === 'home' && cloudPass && cloudPass.to !== 'home' ? true : undefined} onClick={follow}>
    {id === 'home' && <header className="gallery-header">
      <a href="#home" className="gallery-brand" aria-label="Ashwath Nagarajan, Home">
        <span className="monogram" aria-hidden="true">𝕬𝕹</span>
        <span aria-hidden="true">𝕬𝖘𝖍𝖜𝖆𝖙𝖍 𝕹𝖆𝖌𝖆𝖗𝖆𝖏𝖆𝖓</span>
      </a>
    </header>}
    <main className="stage">
      <section key={id} ref={panel} className={'room-scroll room-' + id} id={id} aria-labelledby="room-title" tabIndex={-1}
        onScroll={event => { if (id === 'map') mapPosition.current.top = event.currentTarget.scrollTop }}
        onWheel={onWheel}
        onTouchStart={event => { touch.current = scrollTarget() && event.touches.length === 1 ? event.touches[0] : null }}
        onTouchCancel={() => { touch.current = null }}
        onTouchEnd={event => {
          const start = touch.current
          touch.current = null
          if (!start || event.touches.length) return
          const end = event.changedTouches[0]
          const target = scrollTarget()
          const travel = target === 'home' ? end.clientY - start.clientY : start.clientY - end.clientY
          if (target && travel > Math.max(55, Math.abs(start.clientX - end.clientX))) navigate(target)
        }}>
        <Room />
      </section>

    </main>
    {!!cloudPass && <div key={cloudPass.key} aria-hidden="true" className="atlas-clouds" onAnimationEnd={event => {
      if (event.animationName === 'cloud-veil') setCloudPass(0)
    }} />}
    {id !== 'home' && <nav className="atlas-return" aria-label="Portfolio">
      {id === 'map' ? <a href="#home"><FiHome /> Home</a> : <a href="#map"><FiMap /> Kingdom map</a>}
    </nav>}
  </div>
}
