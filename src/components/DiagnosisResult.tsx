import { diagnosisData } from '../data/diagnosisData'
import type { Diagnosis } from '../types/numerology'

type DiagnosisResultProps = {
  diagnosis: Diagnosis
  onReset: () => void
}

const resultSections = [
  { key: 'workStyle', number: '01', label: '仕事の進め方' },
  { key: 'motivation', number: '02', label: 'やる気の源' },
  { key: 'stressCare', number: '03', label: 'ストレスとの付き合い方' },
  { key: 'relationships', number: '04', label: '人間関係' },
  { key: 'compatibility', number: '05', label: '相性' },
] as const

export function DiagnosisResult({ diagnosis, onReset }: DiagnosisResultProps) {
  // 計算された数字をキーにして、対応する診断文章を取得する。
  const profile = diagnosisData[diagnosis.lifePathNumber]

  return (
    <main className="result-page" id="top">
      <header className="result-hero">
        <p className="result-kicker">YOUR LIFE PATH NUMBER</p>
        <div className="life-path-mark" aria-label={`ライフパスナンバー ${profile.number}`}>
          <span>{profile.number}</span>
        </div>
        <p className="result-birthday">{diagnosis.year}年{diagnosis.month}月{diagnosis.day}日</p>
        <p className="result-name">{profile.name}</p>
        <h1>{profile.catchphrase}</h1>
        <p className="result-overview">{profile.overview}</p>
      </header>

      <section className="result-details" aria-label="診断結果の詳細">
        {resultSections.map((section) => (
          <article className="result-detail" key={section.key} id={section.key === 'compatibility' ? 'compatibility' : undefined}>
            <span className="result-detail-number">{section.number}</span>
            <div>
              <p className="result-detail-label">{section.label}</p>
              <p>{profile[section.key]}</p>
              {section.key === 'compatibility' && (
                <p className="compatible-numbers">
                  相性のよい数字：{profile.compatibleNumbers.join('・')}
                </p>
              )}
            </div>
          </article>
        ))}
      </section>

      <section className="result-message">
        <p className="result-message-label">MESSAGE FOR YOU</p>
        <p>{profile.advice}</p>
      </section>

      <div className="result-actions">
        <button type="button" onClick={onReset}>別の生年月日で診断する</button>
        <p>数字はあなたを決めつけるものではなく、<br />自分を見つめるためのひとつの視点です。</p>
      </div>
    </main>
  )
}
