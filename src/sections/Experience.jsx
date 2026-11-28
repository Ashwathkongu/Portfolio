import SectionHeading from '../components/SectionHeading'
import { useLayoutEffect, useRef, useState } from 'react'
import { FiArrowLeft, FiArrowRight } from 'react-icons/fi'

const experiences = [
  {
    title: 'MERN Stack',
    company: 'Tekriq Technologies',
    location: 'Remote',
    duration: 'Apr 2026 - Jul 2026',
    responsibilities: [
      'Developed a responsive interior design website with separate public and admin interfaces',
      'Built Node.js and Express services backed by MongoDB to manage content, enquiries, projects, and administrative data',
      'Added SMTP email for customer enquiries and a Groq API chatbot to assist visitors',
    ],
    highlights: ['React', 'Node.js', 'Express.js', 'MongoDB', 'SMTP', 'Groq API'],
  },
  {
    title: 'Frontend Developer',
    company: 'Pranav Techy',
    location: 'Remote',
    duration: 'Jan 2026 - Mar 2026',
    responsibilities: [
      'Developed a responsive frontend application using React.js with Vite',
      'Leveraged fast build tools and HMR for efficient development',
      'Implemented modular components and maintained code quality using ESLint',
      'Optimized performance and developer workflow with modern tooling',
    ],
    highlights: ['React.js', 'Vite', 'HMR', 'ESLint'],
  },
  {
    title: 'Smart India Hackathon Finalist',
    company: 'National Level Hackathon',
    location: 'India',
    duration: 'Sept 2025 - Nov 2025',
    responsibilities: [
      'Developed a frontend application for offline gamified learning for rural students',
      'Added chapter-wise quizzes, unit assessments, and multilingual support',
      'Designed for scalability and usability',
      'Built for low-spec devices and poor internet connectivity',
      'Included teacher dashboard and student progress/test assignment features',
    ],
    highlights: ['Gamified Learning', 'Multilingual Support', 'Low-spec Optimization', 'Dashboard Design'],
  },
]

const segments = Array.from({ length: 16 }, (_, index) => index)

export default function Experience() {
  const [page, setPage] = useState(0)
  const [direction, setDirection] = useState(1)
  const [turning, setTurning] = useState(null)
  const role = experiences[page]
  const spread = Math.floor(page / 2)
  const spreadCount = Math.ceil(experiences.length / 2)

  function turn(step) {
    const next = page + step
    if (!experiences[next]) return
    setDirection(step)
    setPage(next)
  }

  function turnSpread(step) {
    const target = spread + step
    if (turning || target < 0 || target >= spreadCount) return
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setTurning({ from: spread, step })
    }
    setPage(target * 2)
  }

  const forward = turning?.step === 1

  return <div className="room-inner inset">
    <SectionHeading label="Work & collaboration">Experience</SectionHeading>
    <div className="spread-controls" role="group" aria-label="Book spreads">
      <button className="button" type="button" aria-label="Previous spread" aria-disabled={!!turning || spread === 0}
        onClick={() => turnSpread(-1)}><FiArrowLeft aria-hidden="true" /></button>
      <p role="status">Spread {spread + 1} of {spreadCount}</p>
      <button className="button" type="button" aria-label="Next spread" aria-disabled={!!turning || spread === spreadCount - 1}
        onClick={() => turnSpread(1)}><FiArrowRight aria-hidden="true" /></button>
    </div>
    <div className="book" data-single-page={spread * 2 + 1 === experiences.length} role="region" aria-label="Experience diary" onKeyDown={(event) => {
      if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return
      if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
        event.preventDefault()
        turn(event.key === 'ArrowLeft' ? -1 : 1)
      }
    }}>
      <div className="diary-controls">
        <button className="button" type="button" aria-disabled={page === 0} onClick={() => turn(-1)} aria-label="Previous page"><FiArrowLeft aria-hidden="true" /></button>
        <p role="status" aria-label={`Page ${page + 1} of ${experiences.length}, ${role.title}`}>Page {page + 1} of {experiences.length}</p>
        <button className="button" type="button" aria-disabled={page === experiences.length - 1} onClick={() => turn(1)} aria-label="Next page"><FiArrowRight aria-hidden="true" /></button>
      </div>
      {experiences.map((entry, index) => <article className="book-page" key={entry.title}
        data-spread={Math.floor(index / 2) === spread} data-right={index % 2 === 1}
        style={{ '--page-turn': `${direction * -82}deg` }} data-active={index === page}
        data-turned={index === page && (page !== 0 || direction < 0)}>
        <PageContent entry={entry} />
      </article>)}
      {turning && <div className="book-turn" data-forward={forward} aria-hidden="true">
        <div className="book-page book-turn-still" data-right={!forward}>
          <PageContent entry={experiences[turning.from * 2 + (forward ? 0 : 1)]} />
        </div>
        <TurningSheet forward={forward} onDone={setTurning}
          front={experiences[turning.from * 2 + (forward ? 1 : 0)]}
          back={experiences[spread * 2 + (forward ? 0 : 1)]} />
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
          <div className="book-page" data-right={forward}><PageContent entry={front} /></div>
        </div>
        <div className="book-turn-face book-turn-back" style={{ '--column': segments.length - 1 - column }}>
          <div className="book-page" data-right={!forward}><PageContent entry={back} /></div>
        </div>
      </div>
    })}
  </div>
}

function PageContent({ entry }) {
  if (!entry) return null
  return <>
    <p className="plate-label">{entry.duration}</p>
    <h3>{entry.title}</h3>
    <p className="organization">{entry.company} · {entry.location}</p>
    <h4>Contributions</h4>
    <ul>{entry.responsibilities.map((item) => <li key={item}>{item}</li>)}</ul>
    <div className="tags">{entry.highlights.map((skill) => <span key={skill}>{skill}</span>)}</div>
  </>
}
