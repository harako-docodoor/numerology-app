import { NumerologyIllustration } from './NumerologyIllustration'

export function HeroIntro() {
  return (
    <div className="hero-intro" id="top">
      <p className="hero-kicker">数秘術で読み解く、あなたの働き方</p>
      <h1>自分を知ると、<br />働き方が少し、軽くなる。</h1>
      <p className="hero-copy">
        生年月日からひもとく、あなただけの「仕事の取扱説明書」。<br />
        得意なことも、つまずく理由も。自分らしく働くヒントを<br className="desktop-break" />
        数字の中に見つけてみませんか。
      </p>
      <div className="message-row">
        <NumerologyIllustration />
        <div className="number-message">
          <p>あなたを知る、<br />小さなきっかけ。</p>
          <span>1 — 9 ／ 11・22・33</span>
        </div>
      </div>
    </div>
  )
}
