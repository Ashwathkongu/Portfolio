import SectionHeading from '../components/SectionHeading'
import Education from './Education'
import Contact from './Contact'

export default function About() {
  return <div className="room-inner inset about">
    <SectionHeading label="Profile">Behind the Work</SectionHeading>
    <div className="profile">
      <div className="profile-copy">
        <p>I’m studying Artificial Intelligence and Data Science at Kongu Engineering College. I’m interested in how computer vision and web development can solve practical problems, especially when the people using the software have limited bandwidth or older devices.</p>
        <p>For Smart India Hackathon, I built the frontend for an offline gamified learning platform for rural students. I worked on chapter quizzes, unit assessments, and multilingual support. The platform also included a teacher dashboard for tracking progress and assigning tests.</p>
        <p>My other projects include a cattle breed detection app that uses YOLOv8 for real-time inference and an offline notes summarizer with quiz generation.</p>
      </div>
      <figure className="profile-portrait">
        <div className="profile-frame"><img src="/ashwath.jpg" alt="Portrait of Ashwath Nagarajan" /></div>
        <svg className="portrait-floral" viewBox="0 0 250 300" fill="none" aria-hidden="true">
          <defs>
            <g id="portrait-sprig">
              <path d="M-11 0Q0-5 11 0M-5-1Q-10-2-10-7Q-4-7-3-2M2-2Q3-7 9-7Q8-2 2-2M-2-1Q-1 4 5 4Q4 0 0-1" />
            </g>
            <g id="portrait-flower">
              <path d="M0 0C-8 1-7-5-2-3C-6-9 2-10 2-4C6-9 12-3 4 0C11 1 7 8 2 4C1 10-6 7-3 2C-9 4-10-2 0 0Z" />
              <circle cx="1" cy="0" r="1.3" />
            </g>
          </defs>
          <path className="portrait-vine" d="M6 275V111C6 51 58 6 125 6S244 51 244 111V275" />
          <use href="#portrait-flower" transform="translate(125 8)" />
          <use href="#portrait-sprig" transform="translate(103 9) rotate(-15) scale(1 -1)" />
          <use href="#portrait-sprig" transform="translate(148 9) rotate(15) scale(1 -1)" />
          <use href="#portrait-sprig" transform="translate(59 25) rotate(-31) scale(1 -1)" />
          <use href="#portrait-sprig" transform="translate(191 25) rotate(31) scale(1 -1)" />
          <use href="#portrait-flower" transform="translate(21 63) scale(.7)" />
          <use href="#portrait-flower" transform="translate(229 63) scale(.7)" />
          <use href="#portrait-sprig" transform="translate(7 102) rotate(90)" />
          <use href="#portrait-sprig" transform="translate(243 102) rotate(-90)" />
          <use href="#portrait-sprig" transform="translate(6 178) rotate(90)" />
          <use href="#portrait-sprig" transform="translate(244 178) rotate(-90)" />
          <use href="#portrait-sprig" transform="translate(6 251) rotate(90)" />
          <use href="#portrait-sprig" transform="translate(244 251) rotate(-90)" />
        </svg>
        <figcaption className="availability">
          <strong>Open to opportunities</strong>
          <span>Internships & collaboration</span>
        </figcaption>
      </figure>
    </div>
    <div className="about-details">
      <Education />
      <Contact />
    </div>
  </div>
}
