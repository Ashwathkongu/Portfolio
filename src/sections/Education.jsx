import { motion, useReducedMotion } from 'framer-motion'

const education = [
  {
      degree: 'Bachelor of Technology',
    specialization: 'Artificial Intelligence and Data Science',
    institution: 'Kongu Engineering College',
    location: 'Perundurai',
      cgpa: '8.64',
    semester: '4th Semester',
    highlights: [
      'Specialization in AI and Data Science',
      'Advanced coursework in Machine Learning and Neural Networks',
      'Focus on practical applications and research',
    ],
  },
  {
      degree: 'Higher Secondary',
    institution: 'The Earnest Academy (CBSE)',
    location: 'Tirupur',
      score: '85.6%',
    highlights: [
      'Strong foundation in Science and Mathematics',
    ],
  },
  {
      degree: 'Secondary School',
    institution: 'The Earnest Academy (CBSE)',
    location: 'Tirupur',
      score: '87.2%',
    highlights: [
      'Excellence in academics',
    ],
  },
]

export default function Education() {
  const reduced = useReducedMotion()
  return <section id="education" className="about-block">
    <h3 tabIndex={-1}>Education</h3>
    <ol className="timeline">
      {education.map((record) => <motion.li key={record.degree}
        initial={reduced ? false : { y: 10 }}
        whileInView={{ y: 0 }} viewport={{ once: true }} transition={{ duration: .3 }}>
        <h4>{record.degree}{record.specialization && <> · {record.specialization}</>}</h4>
        <p>{record.institution} · {record.location}</p>
        <p className="record-score">{record.cgpa ? `CGPA ${record.cgpa} · ${record.semester} record` : record.score}</p>
        <p>{record.highlights.filter((item) => !item.startsWith('Specialization')).join('. ')}.</p>
      </motion.li>)}
    </ol>
  </section>
}
