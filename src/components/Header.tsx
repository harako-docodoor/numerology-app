type HeaderProps = {
  hasDiagnosis: boolean
  onHomeClick?: () => void
}

export function Header({ hasDiagnosis, onHomeClick }: HeaderProps) {
  return (
    <header className="header">
      <a href="#top" className="site-title" onClick={onHomeClick}>仕事の取扱説明書</a>
      <a href={hasDiagnosis ? '#compatibility' : '#diagnosis-form'} className="compatibility-link">相性を見る</a>
    </header>
  )
}
