import { useState } from 'react'
import SectionHeading from '../components/SectionHeading'

const featuredAchievement = {
  title: 'Secured 1st Prize in Hybrid Coding Streak',
  description: 'Top recognition for excellence in competitive coding with exceptional problem-solving skills and consistent performance.',
  badge: '1ST PRIZE',
  featured: true,
}

const otherAchievements = [
  {
    title: 'Smart India Hackathon Finalist',
    description: 'Recognized finalist in prestigious national-level hackathon for innovative problem-solving.',
    badge: 'FINALIST',
    featured: true,
  },
  {
    title: 'Runner Up in Thinkathon 2k26',
    description: 'Achievement in competitive innovation competition demonstrating strategic thinking and execution.',
    badge: 'RUNNER UP',
  },
  {
    title: 'Runner Up in Eareyse 2k26',
    description: 'Recognition for outstanding performance in tech competition showcasing technical proficiency.',
    badge: 'RUNNER UP',
  },
]

const certifications = [
  {
    title: 'IBM Generative AI',
    description: 'Professional certification in Generative AI and advanced AI applications.',
    badge: 'CERTIFIED',
  },
  {
    title: 'NASSCOM Data Processing and Visualisation',
    description: 'Specialized certification in data processing techniques and professional data visualization.',
    badge: 'CERTIFIED',
  },
  {
    title: 'Infosys JavaScript',
    description: 'Advanced JavaScript programming certification from Infosys.',
    badge: 'CERTIFIED',
  },
]

const filters = ['All', 'Awards', 'Certifications']
const awards = [featuredAchievement, ...otherAchievements]

export default function Achievements() {
  const [filter, setFilter] = useState('All')
  const entries = filter === 'Awards' ? awards : filter === 'Certifications' ? certifications : [...awards, ...certifications]

  return <div className="room-inner inset">
    <SectionHeading label="Awards & certifications">The Hall of Fame</SectionHeading>
    <div className="filters" role="group" aria-label="Filter achievements">
      {filters.map((name) => <button key={name} type="button" className="button" aria-pressed={name === filter}
        onClick={(event) => { setFilter(name); event.currentTarget.focus() }}>{name}</button>)}
    </div>
    <ul className="plaques" key={filter}>
      {entries.map((entry) => <li key={entry.title} className="plaque" data-featured={entry.featured || undefined}>
        <p className="plate-label">{entry.badge}</p>
        <h3>{entry.title}</h3>
        <p>{entry.description}</p>
      </li>)}
    </ul>
  </div>
}
