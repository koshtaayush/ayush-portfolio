import { siteData } from '@/lib/content'

export default function Hero() {
  const { hero, bento } = siteData

  return (
    <div className="hero-wrapper">
      <section className="hero">
        {/* LEFT */}
        <div className="hero-left">
          <div className="hero-eyebrow fade-up d1">{hero.eyebrow}</div>
          <p className="hero-intro fade-up d2">{hero.intro}</p>
          <h1 className="hero-name fade-up d3">
            {hero.name}
            <span className="hero-name-line2">{hero.nameLine2}</span>
          </h1>
          <p
            className="hero-desc fade-up d4"
            dangerouslySetInnerHTML={{ __html: hero.description }}
          />
          <div className="hero-actions fade-up d5">
            <a href="/career" className="btn-primary">View my work →</a>
            <a href="#contact" className="btn-ghost">or let&apos;s talk</a>
          </div>
          <div className="hero-companies fade-up d6">
            {hero.companies.map((c) => (
              <div key={c} className="co-chip">{c}</div>
            ))}
          </div>
        </div>

        {/* DIVIDER */}
        <div className="hero-divider" />

        {/* RIGHT — BENTO */}
        <div className="hero-right">
          <div className="bento">
            {bento.map((cell, i) => {
              if (cell.variant === 'span2-dark') {
                return (
                  <div key={i} className="bc dark span2 fade-up d3">
                    <div className="bento-row">
                      <div>
                        <div className="bc-label">{cell.label}</div>
                        <div className="bento-title-inline">{cell.title}</div>
                        <div className="bento-sub-inline">{cell.sub}</div>
                        {cell.stack && (
                          <div className="stack-row">
                            {cell.stack.map((s) => (
                              <span key={s} className="stack-tag">{s}</span>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                )
              }

              const cls = [
                'bc',
                cell.variant === 'dark' ? 'dark' : '',
                cell.variant === 'accent' ? 'accent-bc' : '',
                `fade-up d${i + 2}`,
              ].filter(Boolean).join(' ')

              return (
                <div key={i} className={cls}>
                  <div className="bc-label">{cell.label}</div>
                  <div className="bc-val">{cell.value}</div>
                  <div className="bc-sub">{cell.sub}</div>
                  {cell.sparkline && (
                    <div className="sparkline">
                      {[55, 70, 80, 88, 95, 100, 98].map((h, j) => (
                        <div
                          key={j}
                          className="spark up"
                          style={{ height: `${h}%` }}
                        />
                      ))}
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        </div>
      </section>
    </div>
  )
}
