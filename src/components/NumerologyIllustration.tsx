import crescentMoon from '../assets/crescent-moon.svg'
import incompleteOrbit from '../assets/incomplete-orbit.svg'
import oliveSprig from '../assets/olive-sprig.svg'
import rightStar from '../assets/right-star.svg'
import upperStar from '../assets/upper-star.svg'

export function NumerologyIllustration() {
  return (
    <div className="numerology-illustration" aria-hidden="true">
      <img className="orbit-line" src={incompleteOrbit} alt="" />
      <img className="crescent" src={crescentMoon} alt="" />
      <img className="upper-star" src={upperStar} alt="" />
      <img className="right-star" src={rightStar} alt="" />
      <img className="lower-star" src={rightStar} alt="" />
      <img className="olive-sprig" src={oliveSprig} alt="" />
    </div>
  )
}
