import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { FiArrowLeft, FiArrowRight, FiAward, FiBriefcase, FiCode, FiGrid, FiHome, FiUser } from 'react-icons/fi'
import Corridor from './components/Corridor'
import Home from './sections/Home'
import About from './sections/About'
import Skills from './sections/Skills'
import Experience from './sections/Experience'
import Projects from './sections/Projects'
import Achievements from './sections/Achievements'

const rooms = [
  ['home', 'Home', Home, FiHome], ['about', 'About', About, FiUser], ['skills', 'I work in', Skills, FiCode],
  ['experience', 'Experience', Experience, FiBriefcase], ['projects', 'My Works', Projects, FiGrid],
  ['achievements', 'Achievements', Achievements, FiAward],
]
const aliases = { education: 'about', contact: 'about', 'my-works': 'projects', 'i-work-in': 'skills' }
const readHash = () => window.location.hash.slice(1) || 'home'
const roomFor = (hash) => Math.max(0, rooms.findIndex(([id]) => id === (aliases[hash] || hash)))

export default function App() {
  const [route, setRoute] = useState(() => ({ hash: readHash(), direction: 1, focus: false }))
  const [moving, setMoving] = useState(false)
  const reduced = useReducedMotion()
  const index = roomFor(route.hash)
  const [id, , Room] = rooms[index]
  const current = useRef(index)
  const locked = useRef(false)
  const lastNavigation = useRef(-Infinity)
  const stage = useRef(null)

  function navigate(hash, push = true, focus = true) {
    const next = roomFor(hash)
    const direction = next >= current.current ? 1 : -1
    if (next !== current.current && !reduced) {
      locked.current = true
      setMoving(true)
    }
    current.current = next
    lastNavigation.current = performance.now()
    if (push && readHash() !== hash) window.history.pushState(null, '', '#' + hash)
    setRoute({ hash, direction, focus })
  }

  useEffect(() => {
    const sync = () => navigate(readHash(), false)
    window.addEventListener('hashchange', sync)
    return () => window.removeEventListener('hashchange', sync)
  }, [reduced])

  function follow(event) {
    const anchor = event.target.closest('a[href^="#"]')
    if (!anchor || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    event.preventDefault()
    navigate(anchor.hash.slice(1))
  }

  useEffect(() => {
    const element = stage.current
    let lastWheel = -Infinity
    let permitted = false
    let total = 0
    let touch
    const scroller = () => element.querySelector('.room-scroll')
    const atEdge = (direction) => {
      const room = scroller()
      if (!room) return false
      return direction < 0 ? room.scrollTop <= 1 : room.scrollHeight - room.clientHeight - room.scrollTop <= 2
    }
    const advance = (direction) => {
      const next = current.current + direction
      if (!locked.current && rooms[next]) navigate(rooms[next][0])
    }
    function wheel(event) {
      if (event.ctrlKey || Math.abs(event.deltaX) >= Math.abs(event.deltaY)) return
      const direction = Math.sign(event.deltaY)
      const time = performance.now()
      if (time - lastWheel > 180) {
        total = 0
        permitted = !locked.current && time - lastNavigation.current > 200 && atEdge(direction)
      }
      lastWheel = time
      if (!permitted || !atEdge(direction)) return
      total += event.deltaY * (event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? element.clientHeight : 1)
      if (Math.abs(total) >= 48) {
        permitted = false
        advance(Math.sign(total))
      }
    }
    function touchStart(event) {
      const point = event.touches[0]
      touch = event.touches.length === 1 && !locked.current
        ? { x: point.clientX, y: point.clientY, top: atEdge(-1), bottom: atEdge(1) }
        : null
    }
    function touchEnd(event) {
      if (!touch || event.touches.length) return
      const x = event.changedTouches[0].clientX - touch.x
      const y = touch.y - event.changedTouches[0].clientY
      const canAdvance = y > 0 ? touch.bottom : touch.top
      touch = null
      if (canAdvance && Math.abs(y) > Math.max(62, Math.abs(x) * 1.4) && atEdge(Math.sign(y))) advance(Math.sign(y))
    }
    const resetTouch = () => { touch = null }
    const handlers = { wheel, touchstart: touchStart, touchend: touchEnd, touchcancel: resetTouch }
    for (const [name, handler] of Object.entries(handlers)) element.addEventListener(name, handler, { passive: true })
    return () => {
      for (const [name, handler] of Object.entries(handlers)) element.removeEventListener(name, handler)
    }
  }, [reduced])

  return (
    <div className="gallery" onClick={follow}>
      {id === 'home' && <header className="gallery-header">
        <a href="#home" className="gallery-brand">
          <span className="monogram" aria-hidden="true">AN</span>
          <span>Ashwath Nagarajan</span>
        </a>
      </header>}
      <main className="stage" ref={stage}>
        {!reduced && <Corridor moving={moving} direction={route.direction} />}
        <AnimatePresence initial={false} custom={route.direction} mode="wait">
          <RoomPanel key={id} id={id} route={route} reduced={reduced} onSettled={() => {
            locked.current = false
            setMoving(false)
          }}>
            <Room />
          </RoomPanel>
        </AnimatePresence>
      </main>
      <nav className="room-dock" aria-label="Portfolio">
        <a className="dock-step" href={index > 0 ? '#' + rooms[index - 1][0] : undefined} aria-disabled={index === 0} aria-label="Previous room" title="Previous room"><FiArrowLeft aria-hidden="true" /></a>
        {rooms.map(([key, name, , Icon]) => (
          <a key={key} href={'#' + key} aria-label={name} title={name} aria-current={key === id ? 'page' : undefined}>
            <Icon aria-hidden="true" />
          </a>
        ))}
        <a className="dock-step" href={rooms[index + 1] ? '#' + rooms[index + 1][0] : undefined} aria-disabled={index === rooms.length - 1} aria-label="Next room" title="Next room"><FiArrowRight aria-hidden="true" /></a>
      </nav>
    </div>
  )
}

const roomMotion = {
  enter: (direction) => ({ x: `${direction * 68}%`, scale: .65, opacity: 0 }),
  rest: { x: 0, scale: 1, opacity: 1, transition: { duration: .38, ease: [.2, .8, .25, 1] } },
  exit: (direction) => ({
    x: ['0%', '0%', `${direction * -47}%`], scale: [1, .76, .64], opacity: [1, 1, 0],
    transition: { duration: .3, times: [0, .42, 1], ease: 'easeInOut' },
  }),
}

function RoomPanel({ id, route, reduced, onSettled, children }) {
  const scroller = useRef(null)
  useLayoutEffect(() => {
    const panel = scroller.current
    const anchor = route.hash === 'education' || route.hash === 'contact' ? panel.querySelector('#' + route.hash) : panel
    if (!anchor) return
    panel.scrollTop = anchor === panel ? 0 : anchor.offsetTop - 16
    if (route.focus) (anchor.querySelector('h1, h2, h3') || panel).focus({ preventScroll: true })
  }, [id, route])

  return (
    <motion.section ref={scroller} className={`room-scroll room-${id}`} id={id}
      aria-labelledby="room-title" tabIndex={-1} custom={route.direction}
      variants={reduced ? undefined : roomMotion} initial={reduced ? false : 'enter'}
      animate="rest" exit={reduced ? undefined : 'exit'}
      onAnimationComplete={(phase) => { if (phase === 'rest') onSettled() }}>
      {children}
    </motion.section>
  )
}
