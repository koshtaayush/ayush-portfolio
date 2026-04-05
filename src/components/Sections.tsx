import { siteData } from '@/lib/content'

export function About() {
  const { about } = siteData
  return (
    <section className="section" id="about">
      <div className="about-grid">
        <div className="about-sidebar-label">Philosophy</div>
        <div>
          <h2
            className="about-title"
            dangerouslySetInnerHTML={{
              __html: about.title.replace('systems.', '<em>systems.</em>'),
            }}
          />
          {about.paragraphs.map((p, i) => (
            <p key={i} className="about-p">{p}</p>
          ))}
        </div>
      </div>
    </section>
  )
}

export function Testimonials() {
  const { testimonials } = siteData
  return (
    <div className="section-bg">
      <section className="section">
        <div className="sec-eye">What people say</div>
        <h2 className="sec-h" style={{ fontSize: 44, marginBottom: 32 }}>
          <em>Everyone</em> loves working with Ayush.
        </h2>
        <div className="testi-grid">
          {testimonials.map((t, i) => {
            const isWideDark = t.variant === 'wide-dark'
            return (
              <div
                key={i}
                className={[
                  'tc',
                  isWideDark ? 'dark wide' : '',
                ].filter(Boolean).join(' ')}
              >
                <div className="tc-quote">&ldquo;{t.quote}&rdquo;</div>
                <div>
                  <div className="tc-name">{t.name}</div>
                  <div className="tc-role">{t.role}</div>
                </div>
              </div>
            )
          })}
        </div>
      </section>
    </div>
  )
}

export function Contact() {
  const { email, calLink, linkedin } = siteData
  return (
    <section className="section" id="contact">
      <div className="contact-grid">
        <div>
          <div className="contact-hed">
            Let&apos;s<em>build</em>something.
          </div>
          <p className="contact-sub">
            I work with early-stage and
            growth-stage startups on frontend architecture, AI tools,
            performance optimization, and MVPs.
          </p>
        </div>
        <div className="contact-links">
          <a href={`mailto:${email}`} className="cl">
            <div className="cl-icon">✉️</div>
            <div>
              <div className="cl-label">Email</div>
              <div className="cl-val">{email}</div>
            </div>
            <div className="cl-arrow">→</div>
          </a>
          <a href={calLink} target="_blank" rel="noopener noreferrer" className="cl">
            <div className="cl-icon">📅</div>
            <div>
              <div className="cl-label">Schedule</div>
              <div className="cl-val">Book a 30-min call</div>
            </div>
            <div className="cl-arrow">→</div>
          </a>
          <a href={linkedin} target="_blank" rel="noopener noreferrer" className="cl">
            <div className="cl-icon">💼</div>
            <div>
              <div className="cl-label">LinkedIn</div>
              <div className="cl-val">linkedin.com/in/ayush-koshta</div>
            </div>
            <div className="cl-arrow">↗</div>
          </a>
        </div>
      </div>
    </section>
  )
}

export function Footer() {
  const { name, github, linkedin } = siteData
  return (
    <footer className="footer">
      <a href="/" className="foot-name">{name}</a>
      <div className="foot-links">
        <a href={github} target="_blank" rel="noopener noreferrer">GitHub</a>
        <a href={linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
      </div>
    </footer>
  )
}
