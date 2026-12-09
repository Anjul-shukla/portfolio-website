import { useState, type ReactNode } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { motion, useReducedMotion } from 'framer-motion'
import {
  ArrowDownToLine,
  ArrowRight,
  Menu,
  X,
} from 'lucide-react'
import { personal, projects } from '../data/portfolio'

const links = [
  { to: '/', label: 'Home', end: true },
  { to: '/about', label: 'About' },
  { to: '/skills', label: 'Skills' },
  { to: '/projects', label: 'Projects' },
  { to: '/genai', label: 'GenAI & RAG' },
  { to: '/experience', label: 'Journey' },
]

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  return (
    <header className="site-header">
      <nav className="navbar shell" aria-label="Main navigation">
        <Link className="brand" to="/" aria-label="Anjul Shukla home" onClick={() => setMenuOpen(false)}>
          <img className="brand-avatar" src={personal.officePhoto} alt="" />
          <span className="brand-name">anjul<span>.</span></span>
        </Link>
        <button
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
        <div className={`nav-content${menuOpen ? ' is-open' : ''}`}>
          <div className="nav-links">
            {links.map(({ to, label, end }) => (
              <NavLink
                key={to}
                to={to}
                end={end}
                className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
                onClick={() => setMenuOpen(false)}
              >
                {label}
              </NavLink>
            ))}
          </div>
          <div className="nav-actions">
            <ResumeButton compact />
            <Link className="button button-small button-dark" to="/contact" onClick={() => setMenuOpen(false)}>
              Let’s talk <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </nav>
    </header>
  )
}

export function ResumeButton({ compact = false }: { compact?: boolean }) {
  const [message, setMessage] = useState('')

  async function downloadResume() {
    setMessage('')
    try {
      const response = await fetch(personal.resume, { method: 'HEAD' })
      const contentType = response.headers.get('content-type')?.toLowerCase() ?? ''
      if (!response.ok || !contentType.includes('application/pdf')) {
        setMessage('Resume PDF not added yet.')
        return
      }
      const link = document.createElement('a')
      link.href = personal.resume
      link.download = 'Anjul-Shukla-Resume.pdf'
      document.body.appendChild(link)
      link.click()
      link.remove()
    } catch {
      setMessage('Resume PDF is unavailable right now.')
    }
  }

  return (
    <span className="resume-wrap">
      <button className={`button button-outline${compact ? ' button-small' : ''}`} type="button" onClick={downloadResume}>
        <ArrowDownToLine size={16} /> Download Resume
      </button>
      {message && <span className="resume-message" role="status">{message}</span>}
    </span>
  )
}

export function ProfileImage({
  className = '',
  src,
  alt = 'Anjul Shukla',
  loading = 'lazy',
}: {
  className?: string
  src: string
  alt?: string
  loading?: 'eager' | 'lazy'
}) {
  const [loaded, setLoaded] = useState(true)
  return (
    <div className={`profile-frame ${className}`}>
      {loaded ? (
        <img
          src={src}
          alt={alt}
          loading={loading}
          onError={() => setLoaded(false)}
        />
      ) : (
        <div className="profile-fallback" aria-label="Profile photo unavailable">
          <span>AS</span>
          <small>Profile photo unavailable</small>
        </div>
      )}
      <div className="profile-caption"><span className="status-dot" /> Open to opportunities</div>
    </div>
  )
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
}: {
  eyebrow: string
  title: ReactNode
  description?: string
  align?: 'left' | 'center'
}) {
  return (
    <div className={`section-heading${align === 'center' ? ' centered' : ''}`}>
      <span className="eyebrow"><span className="eyebrow-line" />{eyebrow}</span>
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  )
}

export function Reveal({
  children,
  className = '',
  delay = 0,
}: {
  children: ReactNode
  className?: string
  delay?: number
}) {
  const reduceMotion = useReducedMotion()
  return (
    <motion.div
      className={className}
      initial={reduceMotion ? false : { opacity: 0, y: 18 }}
      whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.48, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}

const socialLinks = [
  { label: 'GitHub', href: personal.github, glyph: 'GH' },
  { label: 'LinkedIn', href: personal.linkedin, glyph: 'in' },
  { label: 'Codolio', href: personal.codolio, glyph: 'C' },
]

export function SocialLinks({ className = '' }: { className?: string }) {
  return (
    <div className={`social-links ${className}`}>
      {socialLinks.map((social) => (
        <a key={social.label} href={social.href} target="_blank" rel="noreferrer" aria-label={social.label}>
          <span className={`social-glyph glyph-${social.label.toLowerCase()}`}>{social.glyph}</span>
          <span>{social.label}</span>
        </a>
      ))}
    </div>
  )
}

export function ProjectCard({ project }: { project: (typeof projects)[number] }) {
  const reduceMotion = useReducedMotion()
  return (
    <motion.article
      className="project-card"
      whileHover={reduceMotion ? undefined : { y: -5 }}
      transition={{ duration: 0.22 }}
    >
      <div className="project-card-top">
        <span className="project-number">{project.number} / PROJECT</span>
        <span className="project-status">Project profile</span>
      </div>
      <div className="project-art">
        <img
          className="project-cover"
          src={project.cover}
          alt={`${project.title} project cover`}
          loading="lazy"
        />
      </div>
      <div className="project-card-copy">
        <span className="project-kicker">{project.subtitle}</span>
        <h3>{project.title}</h3>
        <p>{project.description}</p>
        <div className="tag-list">
          {project.stack.map((item) => <span className="tag" key={item}>{item}</span>)}
        </div>
        <Link className="text-link" to={`/projects/${project.slug}`}>
          Explore project <ArrowRight size={16} />
        </Link>
      </div>
    </motion.article>
  )
}

const CURRENT_YEAR = new Date().getFullYear()

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="shell footer-inner">
        <Link className="brand" to="/">
          <span className="brand-mark">AS</span>
          <span className="brand-name">anjul<span>.</span></span>
        </Link>
        <p>Thoughtful backend systems. Practical AI.</p>
        <div className="footer-bottom">
          <span>© {CURRENT_YEAR} Anjul Shukla</span>
          <a href={`mailto:${personal.email}`}>{personal.email}</a>
          <Link to="/contact">Get in touch <ArrowRight size={14} /></Link>
        </div>
      </div>
    </footer>
  )
}
