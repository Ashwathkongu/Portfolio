import SectionHeading from '../components/SectionHeading'
import { FiArrowDown, FiGithub, FiLinkedin, FiMail } from 'react-icons/fi'

export default function Home() {
  return <div className="hero room-inner">
    <div className="hero-portrait">
      <img src="/landing-portrait.webp" alt="Ashwath Nagarajan standing by a stone wall" fetchPriority="high" />
    </div>
    <div className="hero-copy">
      <SectionHeading as="h1" label="AI & full-stack development">
        <span className="sr-only">Ashwath Nagarajan</span>
        <span aria-hidden="true">𝕬𝖘𝖍𝖜𝖆𝖙𝖍 <em>𝕹𝖆𝖌𝖆𝖗𝖆𝖏𝖆𝖓</em></span>
      </SectionHeading>
      <p>I build AI and web applications, from computer vision tools to learning software that works offline.</p>
      <div className="actions">
        <a className="button primary" href="#projects">The Exhibition Hall</a>
        <a className="button" href="#about">The Palace</a>
        <a className="text-link" href="/AshwathNagarajan.pdf" download="AshwathNagarajan_Resume.pdf">Download résumé</a>
      </div>
      <div className="hero-socials">
        <a href="https://github.com/AshwathNagarajan" aria-label="GitHub"><FiGithub /></a>
        <a href="https://linkedin.com/in/ashwathnagarajan" aria-label="LinkedIn"><FiLinkedin /></a>
        <a href="#contact" aria-label="Contact"><FiMail /></a>
      </div>
      <a className="kingdom-scroll" href="#map"><FiArrowDown aria-hidden="true" /> Scroll to view my kingdom</a>
    </div>
  </div>
}
