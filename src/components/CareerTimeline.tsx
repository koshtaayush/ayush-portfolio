import { siteData } from '@/lib/content'

export default function CareerTimeline() {
  return (
    <div className="tl-outer">
      {siteData.career.map((entry, i) => (
        <div key={i} className={`tl-entry${entry.current ? ' tl-current' : ''}`}>
          <div className="tl-left">
            <div className="tl-period">{entry.period}</div>
            <div className="tl-loc">{entry.location}</div>
          </div>
          <div className="tl-right">
            <div className="tl-company">{entry.company}</div>
            <div className="tl-role">{entry.role}</div>
            <p className="tl-desc">{entry.description}</p>
            <ul className="tl-highlights">
              {entry.highlights.map((h, j) => (
                <li key={j}>{h}</li>
              ))}
            </ul>
            <div className="tl-tags">
              {entry.tags.map((t) => (
                <span key={t} className="tl-tag">{t}</span>
              ))}
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}
