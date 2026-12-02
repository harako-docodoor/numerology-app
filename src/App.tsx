import { useState } from 'react'
import { AboutNumerology } from './components/AboutNumerology'
import { BirthDateForm } from './components/BirthDateForm'
import { DiagnosisResult } from './components/DiagnosisResult'
import { Footer } from './components/Footer'
import { Header } from './components/Header'
import { HeroIntro } from './components/HeroIntro'
import { Insights } from './components/Insights'
import type { Diagnosis } from './types/numerology'
import './App.css'

function App() {
  const [diagnosis, setDiagnosis] = useState<Diagnosis | null>(null)

  // 子コンポーネントのフォームから計算結果を受け取る。
  // Stateが更新されると、Reactが結果画面へ自動的に再描画する。
  function handleDiagnose(result: Diagnosis) {
    setDiagnosis(result)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  // 結果をnullへ戻すことで、入力画面をもう一度表示する。
  function handleReset() {
    setDiagnosis(null)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <div className="page">
      <Header hasDiagnosis={diagnosis !== null} onHomeClick={diagnosis ? handleReset : undefined} />
      {diagnosis ? (
        <DiagnosisResult diagnosis={diagnosis} onReset={handleReset} />
      ) : (
        <main className="main-content">
          <section className="hero-layout">
            <HeroIntro />
            <BirthDateForm onDiagnose={handleDiagnose} />
          </section>
          <Insights />
          <AboutNumerology />
        </main>
      )}
      <Footer />
    </div>
  )
}

export default App
