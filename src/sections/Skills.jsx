import { useState } from 'react'
import { FaJava } from 'react-icons/fa'
import {
  SiPython, SiC, SiReact, SiJavascript, SiHtml5, SiCss, SiFastapi, SiNodedotjs,
  SiExpress, SiMongodb, SiPostgresql, SiMysql, SiTensorflow, SiKeras, SiPytorch,
  SiScikitlearn, SiNumpy, SiPandas, SiOpencv, SiGit, SiCanva, SiJupyter,
} from 'react-icons/si'
import SectionHeading from '../components/SectionHeading'

const tools = [
  ['Python', SiPython], ['Java', FaJava], ['C', SiC],
  ['React', SiReact], ['JavaScript', SiJavascript], ['HTML', SiHtml5], ['CSS', SiCss],
  ['FastAPI', SiFastapi], ['Node.js', SiNodedotjs], ['Express', SiExpress],
  ['MongoDB', SiMongodb], ['PostgreSQL', SiPostgresql], ['MySQL', SiMysql],
  ['TensorFlow', SiTensorflow], ['Keras', SiKeras], ['PyTorch', SiPytorch],
  ['Scikit-Learn', SiScikitlearn], ['NumPy', SiNumpy], ['Pandas', SiPandas], ['OpenCV', SiOpencv],
  ['Git', SiGit], ['Canva', SiCanva], ['Jupyter Notebook', SiJupyter], ['VS Code', 'VS'],
]

export default function Skills() {
  const [flipped, setFlipped] = useState(null)
  return <div className="room-inner inset">
    <SectionHeading label="Languages & tools">The Royal Mint</SectionHeading>
    <ul className="icon-wall">
      {tools.map(([name, Icon]) => <li key={name}>
        <button className="skill-coin" type="button" aria-label={name} aria-pressed={flipped === name}
          onClick={() => setFlipped(flipped === name ? null : name)}>
          <span className="coin-turn" aria-hidden="true">
            <span className="coin-face">{typeof Icon === 'string' ? Icon : <Icon />}</span>
            <span className="coin-face coin-reverse">{name}</span>
          </span>
        </button>
      </li>)}
    </ul>
  </div>
}
