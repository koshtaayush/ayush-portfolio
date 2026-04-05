'use client'

import { useState } from 'react'
import { siteData } from '@/lib/content'

export default function Services() {
  const [activeTab, setActiveTab] = useState(0)

  return (
    <div className="section-bg">
      <section className="section" id="services">
        <div className="sec-eye">Craft</div>
        <h2 className="sec-h">Things I <em>build.</em></h2>

        <div className="tabs-row">
          {siteData.services.map((s, i) => (
            <button
              key={s.tab}
              className={`tab-btn${activeTab === i ? ' active' : ''}`}
              onClick={() => setActiveTab(i)}
            >
              {s.tab}
            </button>
          ))}
        </div>

        {siteData.services.map((s, i) => (
          <div
            key={s.tab}
            className={`tab-panel${activeTab === i ? ' active' : ''}`}
          >
            {s.items.map((item) => (
              <div key={item.title} className="srv-card">
                <div className="srv-icon">{item.icon}</div>
                <div className="srv-title">{item.title}</div>
                <div className="srv-desc">{item.description}</div>
                <div className="srv-tags">
                  {item.tags.map((t) => (
                    <span key={t} className="srv-tag">{t}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        ))}
      </section>
    </div>
  )
}
