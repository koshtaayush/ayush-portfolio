import { siteData } from '@/lib/content'

export default function Work() {
  return (
    <section className="section" id="work">
      <div className="sec-eye">Selected work</div>
      <h2 className="sec-h">Things I&apos;ve <em>shipped</em></h2>
      <div className="work-list">
        {siteData.work.map((item) => (
          <div key={item.num} className="wi">
            <div className="wi-num">{item.num}</div>
            <div className="wi-body">
              <div className="wi-co">{item.company}</div>
              <div className="wi-title">{item.title}</div>
              <div className="wi-desc">{item.description}</div>
              <div className="wi-tags">
                {item.tags.map((t) => (
                  <span key={t} className="wi-tag">{t}</span>
                ))}
              </div>
            </div>
            <div className="wi-right">
              <div className="wi-metric">{item.metric}</div>
              <div className="wi-msub">{item.metricSub}</div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
