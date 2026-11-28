import { useRef, useState } from 'react'
import { FiArrowLeft, FiArrowRight, FiBookOpen, FiLayers, FiMaximize } from 'react-icons/fi'
import SectionHeading from '../components/SectionHeading'

const projects = [
  {
    id: 1,
    title: 'Cattle Breed Prediction System',
    description: 'AI-powered web application leveraging YOLOv8 for real-time cattle breed detection. Built with a scalable FastAPI backend and PostgreSQL database, featuring Ollama integration for advanced analytics.',
    techStack: ['YOLOv8', 'FastAPI', 'PostgreSQL', 'React.js', 'Ollama'],
    github: 'https://github.com/BHARANI259/cattle_breed',
    tasks: [
      'YOLOv8 model integration for breed detection',
      'RESTful API design with FastAPI',
      'Scalable database architecture',
      'Real-time inference pipeline',
    ],
  },
  {
    id: 2,
    title: 'Smart AI Notes Summarizer',
    description: 'Offline NLP-based system for intelligent notes summarization with lightweight model implementation. Features advanced quiz generation, multimedia learning capabilities, and secure local processing.',
    techStack: ['React.js', 'FastAPI', 'NLP', 'Python', 'JavaScript'],
    github: 'https://github.com/AshwathNagarajan/AI-Notes-Generator',
    tasks: [
      'NLP model optimization for offline use',
      'Quiz generation algorithm',
      'Multimedia integration',
      'Lightweight inference',
    ],
  },
  {
    id: 3,
    title: 'Gamified Learning Platform',
    description: 'Offline-first gamified learning platform designed for rural education accessibility. Optimized for low-spec devices with poor connectivity, emphasizing user engagement and progressive learning.',
    techStack: ['JavaScript', 'HTML', 'CSS', 'SVG', 'Offline-first Design'],
    github: 'https://github.com/Dharunkumar0/funfinity/tree/main/',
    tasks: [
      'Low-spec device optimization',
      'Offline-first architecture',
      'Gamification mechanics',
      'Accessibility features',
    ],
  },
]

const illustrations = [FiMaximize, FiLayers, FiBookOpen]

export default function Projects() {
  const [index, setIndex] = useState(0)
  const [direction, setDirection] = useState(1)
  const start = useRef(null)
  const project = projects[index]
  const Icon = illustrations[index]

  function move(step) {
    setDirection(step)
    setIndex((current) => (current + step + projects.length) % projects.length)
  }
  function keydown(event) {
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault()
      move(event.key === 'ArrowLeft' ? -1 : 1)
    }
  }
  function touchEnd(event) {
    if (!start.current || event.touches.length) return
    const point = event.changedTouches[0]
    const x = point.clientX - start.current.x
    const y = point.clientY - start.current.y
    start.current = null
    if (Math.abs(x) > Math.max(45, Math.abs(y) * 1.4)) move(x < 0 ? 1 : -1)
  }

  return <div className="room-inner inset">
    <SectionHeading label="Project exhibition">My Works</SectionHeading>
    <div className="exhibition" role="region" aria-label="Project exhibition" onKeyDown={keydown}
      onTouchStart={(event) => {
        const point = event.touches[0]
        start.current = event.touches.length === 1 ? { x: point.clientX, y: point.clientY } : null
      }} onTouchEnd={touchEnd} onTouchCancel={() => { start.current = null }}>
      <div className="exhibition-controls">
        <button className="button" type="button" onClick={() => move(-1)}><FiArrowLeft aria-hidden="true" /> Previous</button>
        <p className="exhibition-count" role="status" aria-label={`${project.title}, project ${index + 1} of ${projects.length}`}>{index + 1} / {projects.length}</p>
        <button className="button" type="button" onClick={() => move(1)}>Next <FiArrowRight aria-hidden="true" /></button>
      </div>
      <article className="exhibit" key={project.id} style={{ '--slide-start': direction * 22 + 'px' }}>
        <figure className={`project-illustration exhibit-${project.id}`}>
          <div className="illustration-field" aria-hidden="true"><Icon /></div>
          <figcaption>Concept illustration</figcaption>
        </figure>
        <div className="exhibit-copy">
          <h3>{project.title}</h3>
          <p>{project.description}</p>
          <ul>{project.tasks.map((item) => <li key={item}>{item}</li>)}</ul>
          <div className="tags">{project.techStack.map((tech) => <span key={tech}>{tech}</span>)}</div>
          <a className="text-link" href={project.github}>GitHub repository</a>
        </div>
      </article>
      <a className="text-link" href="#contact">Get in touch about a project</a>
    </div>
  </div>
}
