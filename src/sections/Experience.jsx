import SectionHeading from '../components/SectionHeading'
import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { FiArrowLeft, FiArrowRight } from 'react-icons/fi'

const experiences = [
  {
    title: 'MERN Stack',
    company: 'Tekriq Technologies',
    location: 'Remote',
    duration: 'Apr 2026 - Jul 2026',
    responsibilities: [
      'I built a responsive interior design website with a public interface for visitors and a separate workspace for administrators',
      'Behind those interfaces, I used Node.js, Express, and MongoDB to manage project details, site content, and customer enquiries',
      'I connected the enquiry form to email through SMTP and integrated a chatbot using the Groq API so visitors could ask questions directly on the site',
    ],
    highlights: ['React', 'Node.js', 'Express.js', 'MongoDB', 'SMTP', 'Groq API'],
  },
  {
    title: 'Frontend Developer',
    company: 'Pranav Techy',
    location: 'Remote',
    duration: 'Jan 2026 - Mar 2026',
    responsibilities: [
      'I built a responsive React frontend and organized the interface into reusable components so I could update individual parts of a page independently',
      'I used Vite’s hot module replacement to see layout and component changes in the browser as I worked',
      'I also used ESLint to catch code issues during development and worked on the build tooling to keep the feedback cycle short',
    ],
    highlights: ['React.js', 'Vite', 'HMR', 'ESLint'],
  },
  {
    title: 'Smart India Hackathon Finalist',
    company: 'National Level Hackathon',
    location: 'India',
    duration: 'Sept 2025 - Nov 2025',
    responsibilities: [
      'I built the frontend for a gamified learning platform that rural students could use offline on low-spec devices',
      'Students could practise one chapter at a time with quizzes, then take a unit assessment covering several chapters. I added multilingual support to make those activities accessible in more than one language',
      'For teachers, I built a dashboard to track student progress and assign tests. Across both views, I focused on keeping the interface usable when internet access was unreliable',
    ],
    highlights: ['Gamified Learning', 'Multilingual Support', 'Low-spec Optimization', 'Dashboard Design'],
  },
]

const segments = Array.from({ length: 16 }, (_, index) => index)

export default function Experience() {
  const [page, setPage] = useState(0)
  const [leaf, setLeaf] = useState(null)
  const [turning, setTurning] = useState(null)
  const role = experiences[page]
  const spread = page
  const spreadCount = experiences.length

  function turn(step) {
    const next = page + step
    if (!experiences[next] || leaf || turning) return
    if (window.matchMedia('(min-width: 700px)').matches) return turnSpread(step)
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) setLeaf({ from: page, step })
    setPage(next)
  }

  useEffect(() => {
    if (!leaf) return
    // Also release the turn if a resize or motion preference cancels its animation.
    const timeout = setTimeout(() => setLeaf(null), 760)
    return () => clearTimeout(timeout)
  }, [leaf])

  function turnSpread(step) {
    const target = spread + step
    if (leaf || turning || target < 0 || target >= spreadCount) return
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setTurning({ from: spread, step })
    }
    setPage(target)
  }

  const forward = turning?.step === 1

  return <div className="room-inner inset">
    <SectionHeading label="Work & collaboration">The Guild Hall</SectionHeading>
    <div className="spread-controls" role="group" aria-label="Book spreads">
      <button className="button" type="button" aria-label="Previous spread" aria-disabled={!!turning || spread === 0}
        onClick={() => turnSpread(-1)}><FiArrowLeft aria-hidden="true" /></button>
      <p role="status">Spread {spread + 1} of {spreadCount}</p>
      <button className="button" type="button" aria-label="Next spread" aria-disabled={!!turning || spread === spreadCount - 1}
        onClick={() => turnSpread(1)}><FiArrowRight aria-hidden="true" /></button>
    </div>
    <div className="book" role="region" aria-label="Experience diary" onKeyDown={(event) => {
      if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return
      if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
        event.preventDefault()
        turn(event.key === 'ArrowLeft' ? -1 : 1)
      }
    }}>
      <div className="diary-controls">
        <button className="button" type="button" aria-disabled={!!leaf || page === 0} onClick={() => turn(-1)} aria-label="Previous page"><FiArrowLeft aria-hidden="true" /></button>
        <p role="status" aria-label={`Page ${page + 1} of ${experiences.length}, ${role.title}`}>Page {page + 1} of {experiences.length}</p>
        <button className="button" type="button" aria-disabled={!!leaf || page === experiences.length - 1} onClick={() => turn(1)} aria-label="Next page"><FiArrowRight aria-hidden="true" /></button>
      </div>
      {(leaf ? [leaf.from, page] : [page]).map(index => {
        const active = index === page
        const moving = leaf && (leaf.step > 0 ? !active : active)
        return <article key={index} className="book-page diary-leaf" data-right={false}
          aria-hidden={active ? undefined : true}
          data-flip={moving ? (leaf.step > 0 ? 'away' : 'back') : undefined}
          onAnimationEnd={event => {
            if (moving && event.target === event.currentTarget) setLeaf(null)
          }}>
          <RoleDetails entry={experiences[index]} />
          <div className="diary-contributions"><Contributions entry={experiences[index]} /></div>
        </article>
      })}
      <article className="book-page spread-contributions" data-right={true}>
        <Contributions entry={role} />
      </article>
      {turning && <div className="book-turn" data-forward={forward} aria-hidden="true">
        <div className="book-page book-turn-still" data-right={!forward}>
          {forward ? <RoleDetails entry={experiences[turning.from]} /> : <Contributions entry={experiences[turning.from]} />}
        </div>
        <TurningSheet forward={forward} onDone={setTurning}
          front={forward ? <Contributions entry={experiences[turning.from]} /> : <RoleDetails entry={experiences[turning.from]} />}
          back={forward ? <RoleDetails entry={role} /> : <Contributions entry={role} />} />
      </div>}
    </div>
  </div>
}

function TurningSheet({ forward, front, back, onDone }) {
  const sheet = useRef(null)

  useLayoutEffect(() => {
    const surface = sheet.current
    const strips = Array.from(surface.children)
    const side = forward ? 1 : -1
    const start = performance.now()
    let frame

    function draw(now) {
      const progress = Math.min(1, (now - start) / 920)
      const eased = progress * progress * (3 - 2 * progress)
      const bend = Math.sin(Math.PI * eased) * .95
      const width = surface.clientWidth / strips.length
      let x = 0
      let z = 0

      strips.forEach((strip, index) => {
        const angle = Math.PI * eased + bend * ((index + .5) / strips.length - .5)
        strip.style.transform = `translate3d(${side * x}px, 0, ${z}px) rotateY(${-side * angle}rad)`
        strip.style.setProperty('--paper-shade', String(Math.abs(Math.sin(angle)) * .19))
        strip.style.zIndex = String(Math.round(z + 1000))
        x += Math.cos(angle) * width
        z += Math.sin(angle) * width
      })

      if (progress < 1) frame = requestAnimationFrame(draw)
      else onDone(null)
    }

    draw(start)
    return () => cancelAnimationFrame(frame)
  }, [forward, onDone])

  return <div className="book-turn-sheet" ref={sheet} style={{ '--segments': segments.length }}>
    {segments.map((index) => {
      const column = forward ? index : segments.length - 1 - index
      return <div className="book-turn-strip" key={index}>
        <div className="book-turn-face" style={{ '--column': column }}>
          <div className="book-page" data-right={forward}>{front}</div>
        </div>
        <div className="book-turn-face book-turn-back" style={{ '--column': segments.length - 1 - column }}>
          <div className="book-page" data-right={!forward}>{back}</div>
        </div>
      </div>
    })}
  </div>
}

function RoleDetails({ entry }) {
  return <>
    <p className="plate-label">{entry.duration}</p>
    <h3>{entry.title}</h3>
    <p className="organization">{entry.company} · {entry.location}</p>
  </>
}

function Contributions({ entry }) {
  return <>
    <h4 className="contribution-heading">Contribution</h4>
    <div className="floral-rule" aria-hidden="true"><span>✿</span></div>
    <ul>{entry.responsibilities.map((item) => <li key={item}>{item}</li>)}</ul>
    <div className="tags">{entry.highlights.map((skill) => <span key={skill}>{skill}</span>)}</div>
  </>
}
