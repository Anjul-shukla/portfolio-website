import { useEffect, type ReactNode } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom'
import { Footer, Navbar } from './components/Site'
import { projects } from './data/portfolio'
import {
  AboutPage,
  ContactPage,
  ExperiencePage,
  GenAIPage,
  HomePage,
  ProjectDetailPage,
  ProjectsPage,
  SkillsPage,
} from './pages/Pages'

const pageMeta: Record<string, { title: string; description: string }> = {
  '/': {
    title: 'Anjul Shukla | Java Backend Developer',
    description: 'Anjul Shukla is a Java backend developer exploring Spring Boot, Generative AI, and Retrieval-Augmented Generation.',
  },
  '/about': {
    title: 'About | Anjul Shukla',
    description: 'Learn about Anjul Shukla, a Computer Science undergraduate focused on Java backend development and emerging AI technologies.',
  },
  '/skills': {
    title: 'Skills | Anjul Shukla',
    description: 'Explore Anjul Shukla’s Java, Spring Boot, REST API, database, Generative AI, and RAG toolkit.',
  },
  '/projects': {
    title: 'Projects | Anjul Shukla',
    description: 'Project profiles exploring backend development, inventory workflows, customer complaint management, and AI integrations.',
  },
  '/genai': {
    title: 'GenAI & RAG | Anjul Shukla',
    description: 'Explore how Anjul Shukla is learning Generative AI and Retrieval-Augmented Generation for context-aware applications.',
  },
  '/experience': {
    title: 'Experience & Achievements | Anjul Shukla',
    description: 'Anjul Shukla’s Java virtual internship, hackathon, certification, and coding practice milestones.',
  },
  '/contact': {
    title: 'Contact | Anjul Shukla',
    description: 'Get in touch with Anjul Shukla about backend development, AI, projects, and opportunities.',
  },
}

function PageMotion({ children }: { children: ReactNode }) {
  const reduceMotion = useReducedMotion()
  return (
    <motion.main
      initial={reduceMotion ? false : { opacity: 0, y: 7 }}
      animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
      exit={reduceMotion ? undefined : { opacity: 0, y: -5 }}
      transition={{ duration: 0.22, ease: 'easeOut' }}
    >
      {children}
    </motion.main>
  )
}

function RoutedSite() {
  const location = useLocation()
  const pathname = location.pathname

  useEffect(() => {
    const selectedProject = projects.find((project) => pathname === `/projects/${project.slug}`)
    const meta = selectedProject
      ? { title: `${selectedProject.title} | Projects | Anjul Shukla`, description: selectedProject.description }
      : pageMeta[pathname] ?? { title: 'Page not found | Anjul Shukla', description: 'The page you requested could not be found.' }
    document.title = meta.title
    let description = document.querySelector<HTMLMetaElement>('meta[name="description"]')
    if (!description) {
      description = document.createElement('meta')
      description.name = 'description'
      document.head.appendChild(description)
    }
    description.content = meta.description
    let ogTitle = document.querySelector<HTMLMetaElement>('meta[property="og:title"]')
    if (!ogTitle) {
      ogTitle = document.createElement('meta')
      ogTitle.setAttribute('property', 'og:title')
      document.head.appendChild(ogTitle)
    }
    ogTitle.content = meta.title
    let ogDescription = document.querySelector<HTMLMetaElement>('meta[property="og:description"]')
    if (!ogDescription) {
      ogDescription = document.createElement('meta')
      ogDescription.setAttribute('property', 'og:description')
      document.head.appendChild(ogDescription)
    }
    ogDescription.content = meta.description
  }, [pathname])

  return (
    <div className="app-shell">
      <a className="skip-link" href="#main-content">Skip to content</a>
      <Navbar />
      <div id="main-content">
        <AnimatePresence mode="wait" initial={false}>
          <PageMotion key={pathname}>
            <Routes location={location}>
              <Route path="/" element={<HomePage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/skills" element={<SkillsPage />} />
              <Route path="/projects" element={<ProjectsPage />} />
              <Route path="/projects/:slug" element={<ProjectDetailPage />} />
              <Route path="/genai" element={<GenAIPage />} />
              <Route path="/experience" element={<ExperiencePage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </PageMotion>
        </AnimatePresence>
      </div>
      <Footer />
    </div>
  )
}

function NotFoundPage() {
  return (
    <div className="not-found shell">
      <span className="eyebrow"><span className="eyebrow-line" /> 404 · PAGE NOT FOUND</span>
      <h1>Looks like a wrong turn.</h1>
      <p>The page you’re looking for isn’t available.</p>
      <a className="button button-dark" href="/">Back to home</a>
    </div>
  )
}

function App() {
  return (
    <BrowserRouter>
      <RoutedSite />
    </BrowserRouter>
  )
}

export default App
