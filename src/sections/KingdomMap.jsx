import { GiCastle, GiTwoCoins, GiClassicalKnowledge, GiBlackBook, GiLaurelsTrophy } from 'react-icons/gi'

const landmarks = [
  ['about', 'The Palace', GiCastle],
  ['skills', 'The Royal Mint', GiTwoCoins],
  ['projects', 'The Exhibition Hall', GiClassicalKnowledge],
  ['experience', 'The Guild Hall', GiBlackBook],
  ['achievements', 'The Hall of Fame', GiLaurelsTrophy],
]

export default function KingdomMap() {
  return <div className="atlas">
    <h2 className="sr-only" id="room-title" tabIndex={-1}>Kingdom map</h2>
    <nav className="atlas-terrain" aria-label="Kingdom landmarks">
      {landmarks.map(([id, name, Icon], index) => <a key={id} style={{ '--order': index }} href={'#' + id} className={'landmark landmark-' + id}>
        <span className="landmark-marker">
          <span className="landmark-medal" aria-hidden="true"><Icon /></span>
          <span className="landmark-label">{name}</span>
        </span>
      </a>)}
    </nav>
  </div>
}
