import { useState } from 'react'
import { FiCopy, FiMail, FiGithub, FiLinkedin, FiMapPin, FiPhone } from 'react-icons/fi'

const email = 'ashwathnagarajan14@gmail.com'

const phone = '+918778103077'

export default function Contact() {
  const [status, setStatus] = useState('')
  async function copy(value, label) {
    try {
      await navigator.clipboard.writeText(value)
      setStatus(label + " copied.")
    } catch {
      setStatus('Copy failed. Please select and copy the ' + label.toLowerCase() + '.')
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
      <a href={`mailto:${email}`}><FiMail aria-hidden="true" /><span>{email}</span></a>
      <button className="button" type="button" onClick={() => copy(email, 'Email')}>Copy email</button>
    </div>
    <p role="status" className="copy-status">{status}</p>
    <ul className="contact-links">
      <li><FiPhone aria-hidden="true" /><a href={`tel:${phone}`}>+91 87781 03077</a>
        <button type="button" className="phone-copy" aria-label="Copy phone number" title="Copy phone number"
          onClick={() => copy(phone, 'Phone number')}><FiCopy aria-hidden="true" /></button>
      </li>
      <li><FiMapPin aria-hidden="true" />Tirupur, Tamil Nadu</li>
      <li><FiGithub aria-hidden="true" /><a href="https://github.com/AshwathNagarajan">GitHub</a></li>
      <li><FiLinkedin aria-hidden="true" /><a href="https://linkedin.com/in/ashwath-nagarajan-ad31">LinkedIn</a></li>
    </ul>
  </section>
}
