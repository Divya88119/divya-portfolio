import { useEffect, useRef, useState } from 'react'
import { profile, targetRoles, skills, projects, experience, education, certifications } from './data.js'

const skillTabs = Object.keys(skills)
const filters = ['All', '.NET', 'Python', 'AI', 'Data']

const highlights = [
  { label: '.NET Developer', value: '5 Years Exp.' },
  { label: 'Data Analyst', value: 'Fresher · Certified' },
  { label: 'Certifications', value: '2 Completed' },
  { label: 'Core Strength', value: 'Full Stack + SQL' },
]

function Icon({ name, className = 'icon' }) {
  const paths = {
    arrow: <path d="M5 12h14m-6-6 6 6-6 6" />,
    download: <path d="M12 4v11m0 0-4-4m4 4 4-4M5 19h14" />,
    mail: <path d="M4 6h16v12H4zM4 7l8 6 8-6" />,
    phone: (
      <path d="M6.6 3.5h3l1.3 4.2-2.2 1.6a14 14 0 0 0 6 6l1.6-2.2 4.2 1.3v3a2 2 0 0 1-2.2 2A16.5 16.5 0 0 1 4.6 5.7 2 2 0 0 1 6.6 3.5Z" />
    ),
    copy: (
      <>
        <rect x="9" y="9" width="11" height="11" rx="2" />
        <path d="M5 15V6a2 2 0 0 1 2-2h9" />
      </>
    ),
    check: <path d="m5 12 4.5 4.5L19 7" />,
    code: <path d="m8 9-4 3 4 3m8-6 4 3-4 3m-3-9-2 12" />,
    layout: (
      <>
        <rect x="3" y="4" width="18" height="16" rx="2" />
        <path d="M3 9h18M9 9v11" />
      </>
    ),
    database: (
      <>
        <ellipse cx="12" cy="6" rx="8" ry="3" />
        <path d="M4 6v6c0 1.66 3.58 3 8 3s8-1.34 8-3V6M4 12v6c0 1.66 3.58 3 8 3s8-1.34 8-3v-6" />
      </>
    ),
    shield: <path d="M12 3 5 6v6c0 4.5 3 7.8 7 9 4-1.2 7-4.5 7-9V6l-7-3Zm-2.5 9 1.8 1.8L15 10" />,
    graduation: (
      <>
        <path d="M12 4 3 9l9 5 9-5-9-5Z" />
        <path d="M6 11v5c0 1.7 2.7 3 6 3s6-1.3 6-3v-5M21 9v6" />
      </>
    ),
    linkedin: (
      <>
        <rect x="3" y="3" width="18" height="18" rx="3" />
        <path d="M8 10v7M8 7v.01M12 17v-4a2.5 2.5 0 0 1 5 0v4M12 10v7" />
      </>
    ),
    github: (
      <path d="M9 19c-4.5 1.4-4.5-2.4-6-3m12 6v-3.5a3 3 0 0 0-.9-2.3c3-.3 6.2-1.5 6.2-6.7A5.2 5.2 0 0 0 19 6a4.8 4.8 0 0 0-.1-3.5s-1.1-.3-3.6 1.4a12.3 12.3 0 0 0-6.6 0C6.2 2.2 5.1 2.5 5.1 2.5A4.8 4.8 0 0 0 5 6a5.2 5.2 0 0 0-1.4 3.6c0 5.2 3.2 6.4 6.2 6.7a3 3 0 0 0-.8 2.2V22" />
    ),
    external: <path d="M14 5h5v5M19 5l-9 9M10 6H6a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-4" />,
    award: (
      <>
        <circle cx="12" cy="8.5" r="5" />
        <path d="m9 13-1.5 7 4.5-2.5L16.5 20 15 13" />
      </>
    ),
    zoom: (
      <>
        <circle cx="11" cy="11" r="7" />
        <path d="m20 20-3.5-3.5M11 8v6M8 11h6" />
      </>
    ),
    close: <path d="M6 6l12 12M18 6 6 18" />,
    pin: (
      <>
        <path d="M12 21s7-5.5 7-11a7 7 0 0 0-14 0c0 5.5 7 11 7 11Z" />
        <circle cx="12" cy="10" r="2.5" />
      </>
    ),
    chart: (
      <>
        <path d="M4 19h16M7 16v-5m5 5V7m5 9v-3" />
      </>
    ),
    briefcase: (
      <>
        <rect x="3" y="7" width="18" height="13" rx="2" />
        <path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 12h18" />
      </>
    ),
  }

  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {paths[name]}
    </svg>
  )
}

const skillIcons = {
  Backend: 'code',
  Frontend: 'layout',
  Database: 'database',
  'Security and tools': 'shield',
}

function CopyButton({ value, label, className = 'copy-btn' }) {
  const [copied, setCopied] = useState(false)

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(value)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1800)
    } catch {
      const area = document.createElement('textarea')
      area.value = value
      area.style.position = 'fixed'
      area.style.opacity = '0'
      document.body.appendChild(area)
      area.select()
      document.execCommand('copy')
      document.body.removeChild(area)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1800)
    }
  }

  return (
    <button
      type="button"
      className={className}
      onClick={handleCopy}
      aria-label={copied ? `${label} copied` : `Copy ${label}`}
    >
      <Icon name={copied ? 'check' : 'copy'} />
      <span>{copied ? 'Copied' : 'Copy'}</span>
    </button>
  )
}

function JsonPayload({ slug, items }) {
  return (
    <code className="json-code">
      <span className="tok-punc">{'{'}</span>
      {'\n  '}
      <span className="tok-key">"{slug}"</span>
      <span className="tok-punc">: [</span>
      {items.map((item, idx) => (
        <span key={item}>
          {'\n    '}
          <span className="tok-str">"{item}"</span>
          {idx < items.length - 1 ? <span className="tok-punc">,</span> : ''}
        </span>
      ))}
      {'\n  '}
      <span className="tok-punc">]</span>
      {'\n'}
      <span className="tok-punc">{'}'}</span>
    </code>
  )
}

function ApiCard() {
  const [tab, setTab] = useState(skillTabs[0])
  const slug = tab.toLowerCase().split(' ')[0]
  const payload = JSON.stringify({ [slug]: skills[tab] }, null, 2)

  return (
    <div className="api-card">
      <div className="api-chrome">
        <div className="window-dots" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
        <span className="api-title">portfolio-api · v1</span>
        <CopyButton value={payload} label="JSON response" className="api-copy" />
      </div>

      <div className="req-bar">
        <span className="method">GET</span>
        <span className="endpoint">/api/divya/{slug}</span>
        <span className="status">
          <Icon name="check" />
          200 OK
        </span>
      </div>

      <div className="api-tabs" role="tablist" aria-label="Skill categories">
        {skillTabs.map(t => (
          <button
            key={t}
            type="button"
            role="tab"
            aria-selected={t === tab}
            onClick={() => setTab(t)}
          >
            {t}
          </button>
        ))}
      </div>

      <div className="api-body" role="tabpanel" tabIndex={0}>
        <pre key={tab}>
          <JsonPayload slug={slug} items={skills[tab]} />
        </pre>
      </div>
    </div>
  )
}

function getInitials(name) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map(part => part[0])
    .join('')
    .toUpperCase()
}

export default function App() {
  const [filter, setFilter] = useState('All')
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeCert, setActiveCert] = useState(null)
  const dialogRef = useRef(null)
  const pressedOutsideRef = useRef(false)
  const shown = projects.filter(p => filter === 'All' || p.tags.includes(filter))

  function openCertificate(cert) {
    setActiveCert(cert)
    const dialog = dialogRef.current
    if (dialog && !dialog.open) {
      dialog.showModal()
    }
  }

  function jumpToFilter(nextFilter) {
    setFilter(nextFilter)
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })
  }

  function closeCertificate() {
    dialogRef.current?.close()
  }

  function isOutsideDialog(event, dialog) {
    const rect = dialog.getBoundingClientRect()
    return (
      event.clientX < rect.left ||
      event.clientX > rect.right ||
      event.clientY < rect.top ||
      event.clientY > rect.bottom
    )
  }

  function handleDialogPointerDown(event) {
    if ('closedBy' in HTMLDialogElement.prototype) return
    pressedOutsideRef.current = isOutsideDialog(event, event.currentTarget)
  }

  function handleDialogPointerUp(event) {
    if ('closedBy' in HTMLDialogElement.prototype) return
    if (pressedOutsideRef.current && isOutsideDialog(event, event.currentTarget)) {
      event.currentTarget.close()
    }
    pressedOutsideRef.current = false
  }

  useEffect(() => {
    const supportsScrollDriven =
      typeof CSS !== 'undefined' &&
      CSS.supports('(animation-timeline: view()) and (animation-range: entry)')
    const prefersMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: no-preference)').matches

    if (supportsScrollDriven || !prefersMotion) return

    const targets = document.querySelectorAll('.reveal')
    const observer = new IntersectionObserver(
      entries => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            observer.unobserve(entry.target)
          }
        }
      },
      { threshold: 0.12 }
    )

    targets.forEach(el => observer.observe(el))
    return () => observer.disconnect()
  }, [filter])

  return (
    <>
      <nav className="site-nav" aria-label="Primary navigation">
        <a href="#top" className="logo">
          <span className="logo-mark" aria-hidden="true">
            {getInitials(profile.name)}
          </span>
          <span>{profile.name}</span>
        </a>

        <button
          type="button"
          className="nav-toggle"
          aria-expanded={menuOpen}
          aria-controls="nav-links"
          aria-label="Toggle navigation menu"
          onClick={() => setMenuOpen(open => !open)}
        >
          <span />
          <span />
        </button>

        <div id="nav-links" className={menuOpen ? 'nav-links is-open' : 'nav-links'}>
          <a href="#skills" onClick={() => setMenuOpen(false)}>Skills</a>
          <a href="#projects" onClick={() => setMenuOpen(false)}>Projects</a>
          <a href="#experience" onClick={() => setMenuOpen(false)}>Experience</a>
          <a href="#education" onClick={() => setMenuOpen(false)}>Education</a>
          <a href="#certifications" onClick={() => setMenuOpen(false)}>Certificates</a>
          <a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a>
          <a className="nav-cta" href="./DivyaRamanResume.pdf" download>
            <Icon name="download" />
            <span>Resume</span>
          </a>
        </div>
      </nav>

      <header id="top" className="hero">
        <div className="hero-content">
          <div className="availability">
            <span className="pulse-dot" aria-hidden="true" />
            <span>{profile.availability}</span>
          </div>

          <h1>
            <span className="hero-accent">.NET</span> Developer &amp; Data Analyst
          </h1>

          <p className="hero-intro">{profile.intro}</p>

          <div className="hero-actions">
            <a className="btn btn-primary" href="#projects">
              <span>Explore projects</span>
              <Icon name="arrow" />
            </a>
            <a className="btn btn-ghost" href="./resume.pdf" download>
              <Icon name="download" />
              <span>Download resume</span>
            </a>
          </div>

          <dl className="hero-stats">
            {highlights.map(item => (
              <div key={item.label}>
                <dt>{item.label}</dt>
                <dd>{item.value}</dd>
              </div>
            ))}
          </dl>

          <div className="hero-links">
            <a href={profile.linkedin} target="_blank" rel="noreferrer">
              <Icon name="linkedin" />
              <span>LinkedIn</span>
            </a>
            <a href={profile.github} target="_blank" rel="noreferrer">
              <Icon name="github" />
              <span>GitHub</span>
            </a>
            <a href={`mailto:${profile.email}`}>
              <Icon name="mail" />
              <span>Email</span>
            </a>
          </div>
        </div>

        <div className="hero-visual">
          <ApiCard />
        </div>
      </header>

      <main>
        <section id="roles" className="section roles-section reveal">
          <div className="section-head">
            <p className="eyebrow">Role Focus</p>
            <h2>Two career tracks, ready to contribute</h2>
            <p className="section-sub">
              Combining 5 years of .NET application development experience with newly certified Data Analytics skills.
            </p>
          </div>

          <div className="roles-grid">
            {targetRoles.map(role => (
              <article
                key={role.id}
                className={role.tone === 'fresher' ? 'role-card role-fresher' : 'role-card role-exp'}
              >
                <div className="role-top">
                  <span className="role-icon">
                    <Icon name={role.tone === 'fresher' ? 'chart' : 'briefcase'} />
                  </span>
                  <span className="role-badge">{role.badge}</span>
                </div>

                <h3>{role.title}</h3>
                <p className="role-summary">{role.summary}</p>

                <div className="chips">
                  {role.skills.map(skill => (
                    <span key={skill} className="chip">{skill}</span>
                  ))}
                </div>

                <button
                  type="button"
                  className="role-cta"
                  onClick={() => jumpToFilter(role.filter)}
                >
                  <span>{role.cta}</span>
                  <Icon name="arrow" />
                </button>
              </article>
            ))}
          </div>
        </section>

        <section id="skills" className="section reveal">
          <div className="section-head">
            <p className="eyebrow">Capabilities</p>
            <h2>Core technical stack</h2>
            <p className="section-sub">
              End-to-end delivery from secure API architecture and SQL optimization to responsive React interfaces.
            </p>
          </div>

          <div className="skills-grid">
            {Object.entries(skills).map(([group, list]) => (
              <article key={group} className="skill-card">
                <div className="skill-card-head">
                  <span className="icon-badge">
                    <Icon name={skillIcons[group] || 'code'} />
                  </span>
                  <h3>{group}</h3>
                </div>
                <div className="chips">
                  {list.map(item => (
                    <span key={item} className="chip">{item}</span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="projects" className="section reveal">
          <div className="section-head section-head-row">
            <div>
              <p className="eyebrow">Selected Work</p>
              <h2>Featured projects</h2>
            </div>
            <p className="result-count">
              Showing {shown.length} of {projects.length}
            </p>
          </div>

          <div className="filter-bar" role="group" aria-label="Filter projects by technology">
            {filters.map(f => (
              <button
                key={f}
                type="button"
                aria-pressed={f === filter}
                onClick={() => setFilter(f)}
              >
                {f}
              </button>
            ))}
          </div>

          <div className="project-list">
            {shown.map((p, i) => (
              <details
                key={`${filter}-${p.title}`}
                className="project-card"
                open={i === 0}
              >
                <summary className="project-summary">
                  <div className="project-meta">
                    <span className="project-index">{String(i + 1).padStart(2, '0')}</span>
                    <div className="project-copy">
                      <span className="project-title">{p.title}</span>
                      <span className="project-desc">{p.summary}</span>
                    </div>
                  </div>
                  <div className="project-tags">
                    {p.tags.map(tag => (
                      <span key={tag} className="tag-pill">{tag}</span>
                    ))}
                  </div>
                </summary>

                <div className="project-detail">
                  <ul>
                    {p.points.map(point => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                  <div className="chips">
                    {p.stack.map(tech => (
                      <span key={tech} className="chip chip-accent">{tech}</span>
                    ))}
                  </div>
                </div>
              </details>
            ))}
          </div>
        </section>

        <section id="experience" className="section reveal">
          <div className="section-head">
            <p className="eyebrow">Career Journey</p>
            <h2>Experience &amp; training</h2>
          </div>

          <ol className="timeline">
            {experience.map((e, index) => (
              <li key={`${e.org}-${e.when}`} className={index === 0 ? 'timeline-item is-current' : 'timeline-item'}>
                <span className="timeline-dot" aria-hidden="true" />
                <div className="timeline-card">
                  <div className="timeline-head">
                    <div>
                      <h3>{e.role}</h3>
                      <p className="org">{e.org}</p>
                    </div>
                    <time className="time-badge">{e.when}</time>
                  </div>
                  {e.text && <p className="timeline-text">{e.text}</p>}
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section id="education" className="section reveal">
          <div className="section-head">
            <p className="eyebrow">Academic Background</p>
            <h2>Education</h2>
          </div>

          <div className="edu-grid">
            {education.map(e => (
              <article key={e.degree} className="edu-card">
                <div className="edu-top">
                  <span className="icon-badge icon-badge-mango">
                    <Icon name="graduation" />
                  </span>
                  <span className="score-badge">{e.score}</span>
                </div>
                <h3>{e.degree}</h3>
                <p className="edu-school">{e.school}</p>
                <p className="edu-when">{e.when}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="certifications" className="section reveal">
          <div className="section-head">
            <p className="eyebrow">Verified Learning</p>
            <h2>Certifications</h2>
            <p className="section-sub">
              Course completion certificates across .NET full-stack engineering and data analytics. Click any certificate to inspect it full size.
            </p>
          </div>

          <div className="cert-grid">
            {certifications.map(cert => (
              <article key={cert.title} className="cert-card">
                <button
                  type="button"
                  className="cert-preview-btn"
                  onClick={() => openCertificate(cert)}
                  aria-label={`Preview ${cert.title} certificate from ${cert.issuer}`}
                >
                  <img
                    src={cert.preview}
                    alt={`${cert.title} certificate of completion from ${cert.issuer}`}
                    loading="lazy"
                  />
                  <span className="cert-preview-hint">
                    <Icon name="zoom" />
                    <span>View full size</span>
                  </span>
                </button>

                <div className="cert-body">
                  <div className="cert-top">
                    <span className="icon-badge">
                      <Icon name="award" />
                    </span>
                    <time className="time-badge">{cert.duration}</time>
                  </div>

                  <h3>{cert.title}</h3>
                  <p className="cert-issuer">{cert.issuer}</p>
                  <p className="cert-meta">
                    <Icon name="pin" className="icon-inline" />
                    <span>{cert.location}</span>
                    {cert.credentialId && (
                      <span className="cert-id">ID: {cert.credentialId}</span>
                    )}
                  </p>

                  <div className="chips">
                    {cert.topics.map(topic => (
                      <span key={topic} className="chip chip-accent">{topic}</span>
                    ))}
                  </div>

                  <div className="cert-actions">
                    <button
                      type="button"
                      className="btn-cert btn-cert-primary"
                      onClick={() => openCertificate(cert)}
                    >
                      <Icon name="zoom" />
                      <span>Preview</span>
                    </button>
                    <a
                      className="btn-cert btn-cert-secondary"
                      href={cert.file}
                      target="_blank"
                      rel="noreferrer"
                    >
                      <Icon name="external" />
                      <span>{cert.fileLabel}</span>
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>

      <dialog
        ref={dialogRef}
        className="cert-dialog"
        aria-labelledby="cert-dialog-title"
        closedby="any"
        onClose={() => {
          if (dialogRef.current) dialogRef.current.returnValue = ''
          setActiveCert(null)
        }}
        onPointerDown={handleDialogPointerDown}
        onPointerUp={handleDialogPointerUp}
      >
        {activeCert && (
          <div className="cert-dialog-inner">
            <div className="cert-dialog-head">
              <div>
                <h1 id="cert-dialog-title">{activeCert.title}</h1>
                <p>
                  {activeCert.issuer} · {activeCert.location} · {activeCert.duration}
                  {activeCert.credentialId ? ` · ID: ${activeCert.credentialId}` : ''}
                </p>
              </div>
              <button
                type="button"
                className="cert-dialog-close"
                onClick={closeCertificate}
                aria-label="Close certificate preview"
                autoFocus
              >
                <Icon name="close" />
              </button>
            </div>

            <div className="cert-dialog-media">
              <img
                src={activeCert.preview}
                alt={`${activeCert.title} certificate from ${activeCert.issuer}`}
              />
            </div>

            <div className="cert-dialog-foot">
              <span>Issued: {activeCert.issued}</span>
              <a
                className="btn btn-primary"
                href={activeCert.file}
                target="_blank"
                rel="noreferrer"
              >
                <Icon name="external" />
                <span>{activeCert.fileLabel}</span>
              </a>
            </div>
          </div>
        )}
      </dialog>

      <footer id="contact" className="site-footer">
        <div className="footer-grid">
          <div className="footer-lead">
            <p className="eyebrow eyebrow-light">Get in touch</p>
            <h2>Let’s build something reliable together</h2>
            <p className="footer-sub">
              Open to <strong>.NET Full Stack Developer</strong> roles (5 years experience) and <strong>Data Analyst</strong> fresher opportunities (certified in Data Analytics).
            </p>
            <div className="footer-primary-actions">
              <a className="btn btn-primary" href={`mailto:${profile.email}`}>
                <Icon name="mail" />
                <span>{profile.email}</span>
              </a>
              <CopyButton value={profile.email} label="email address" className="btn btn-ghost" />
            </div>
          </div>

          <div className="contact-panel">
            <h3>Direct contact</h3>

            <div className="contact-list">
              {profile.phones.map((phone, idx) => (
                <div key={phone} className="contact-row">
                  <a href={`tel:${phone}`} className="contact-link">
                    <span className="contact-icon">
                      <Icon name="phone" />
                    </span>
                    <span className="contact-text">
                      <small>{idx === 0 ? 'Primary mobile' : 'Alternate mobile'}</small>
                      <strong>{phone}</strong>
                    </span>
                  </a>
                  <CopyButton value={phone} label={`phone number ${phone}`} />
                </div>
              ))}
            </div>

            <div className="social-row">
              <a href={profile.linkedin} target="_blank" rel="noreferrer" className="social-card">
                <Icon name="linkedin" />
                <span>LinkedIn</span>
                <Icon name="external" className="icon-sm" />
              </a>
              <a href={profile.github} target="_blank" rel="noreferrer" className="social-card">
                <Icon name="github" />
                <span>GitHub</span>
                <Icon name="external" className="icon-sm" />
              </a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>{profile.name} · {profile.role}</p>
          <a href="#top" className="back-to-top">Back to top ↑</a>
        </div>
      </footer>
    </>
  )
}
