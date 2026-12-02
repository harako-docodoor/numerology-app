const insights = [
  { number: '01', title: '自分のリズムを知る', copy: <>仕事の進め方や、やる気の源。<br />自然に力を発揮できるスタイルを知る。</> },
  { number: '02', title: '心の整え方を見つける', copy: <>ストレスの原因や、立ち止まったとき。<br />自分に合う整え方を見つける。</> },
  { number: '03', title: '心地よい関係を育てる', copy: <>伝え方のくせや、相性のいい数字。<br />違いを知り、よりよい関係を育てる。</> },
]

export function Insights() {
  return (
    <section className="insights" aria-labelledby="insights-title">
      <h2 id="insights-title">働く自分を、3つの視点から。</h2>
      <div className="insight-grid">
        {insights.map((item) => (
          <article className="insight" key={item.number}>
            <span className="insight-number">{item.number}</span>
            <h3>{item.title}</h3>
            <p>{item.copy}</p>
          </article>
        ))}
      </div>
    </section>
  )
}
