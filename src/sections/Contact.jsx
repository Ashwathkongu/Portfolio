import { useState } from 'react'
import { FiGithub, FiLinkedin, FiMapPin, FiPhone } from 'react-icons/fi'

const email = 'ashwathnagarajan14@gmail.com'

export default function Contact() {
  const [status, setStatus] = useState('')
  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email)
      setStatus('Email copied.')
    } catch {
      setStatus('Copy failed. You can select and copy the address above.')
    }
  }
  function compose(event) {
    event.preventDefault()
    const fields = new FormData(event.currentTarget)
    const subject = encodeURIComponent(`Portfolio inquiry from ${fields.get('name')}`)
    const body = encodeURIComponent(`${fields.get('message')}\n\nReply to ${fields.get('email')}`)
    window.location.href = `mailto:${email}?subject=${subject}&body=${body}`
  }
  return <section id="contact" className="about-block contact">
    <h3 tabIndex={-1}>Contact</h3>
    <p>I’m open to internships, collaborations, and project opportunities.</p>
    <div className="actions email-actions">
      <a href={`mailto:${email}`}>{email}</a>
      <button className="button" type="button" onClick={copyEmail}>Copy email</button>
    </div>
    <p role="status" className="copy-status">{status}</p>
    <ul className="contact-links">
      <li><FiPhone aria-hidden="true" /><a href="tel:+918778103077">+91 87781 03077</a></li>
      <li><FiMapPin aria-hidden="true" />Tirupur, Tamil Nadu</li>
      <li><FiGithub aria-hidden="true" /><a href="https://github.com/AshwathNagarajan">GitHub</a></li>
      <li><FiLinkedin aria-hidden="true" /><a href="https://linkedin.com/in/ashwath-nagarajan-ad31">LinkedIn</a></li>
    </ul>
    <details className="compose">
      <summary>Write an email</summary>
      <form onSubmit={compose}>
        <label>Name<input name="name" autoComplete="name" required /></label>
        <label>Email<input name="email" type="email" autoComplete="email" required /></label>
        <label>Message<textarea name="message" rows="4" required /></label>
        <button className="button primary">Open email draft</button>
      </form>
    </details>
  </section>
}
