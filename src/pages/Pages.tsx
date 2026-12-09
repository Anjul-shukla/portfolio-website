import { useState, type FormEvent, type ReactNode } from 'react'
import { Link, useParams } from 'react-router-dom'
import { motion, useReducedMotion } from 'framer-motion'
import {
  ArrowDownRight,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Award,
  BriefcaseBusiness,
  Check,
  Code2,
  Database,
  GraduationCap,
  Layers3,
  Mail,
  MapPin,
  Phone,
  ScanLine,
  Search,
  Send,
  Sparkles,
  Trophy,
} from 'lucide-react'
import {
  achievements,
  education,
  personal,
  projects,
  ragSteps,
  schooling,
  skillGroups,
} from '../data/portfolio'
import {
  ProfileImage,
  ProjectCard,
  ResumeButton,
  Reveal,
  SectionHeading,
  SocialLinks,
} from '../components/Site'
import { skillIcons } from '../components/icons'

const iconByAchievement = {
  briefcase: BriefcaseBusiness,
  trophy: Trophy,
  code: Code2,
  award: Award,
} as const

export function HomePage() {
  const reduceMotion = useReducedMotion()
  return (
    <>
      <section className="hero-section shell">
        <motion.div
          className="hero-copy"
          initial={reduceMotion ? false : { opacity: 0, y: 22 }}
          animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="availability"><span className="status-dot" /> Computer Science undergraduate <span className="availability-divider">·</span> India</div>
          <p className="hero-greeting">HELLO, I’M</p>
          <h1>Anjul<br /><span>Shukla</span><i>.</i></h1>
          <div className="hero-role">
            <span>Java Backend Developer</span>
            <span className="role-divider">/</span>
            <span className="role-ai">GenAI & RAG</span>
          </div>
          <p className="hero-description">
            Building scalable backend systems and intelligent, AI-powered applications.
            I work with Java and Spring Boot, and explore how retrieval-grounded AI can
            make software more useful.
          </p>
          <div className="hero-actions">
            <Link className="button button-dark" to="/projects">View my projects <ArrowRight size={17} /></Link>
            <ResumeButton />
          </div>
          <SocialLinks className="hero-socials" />
        </motion.div>
        <motion.div
          className="hero-visual"
          initial={reduceMotion ? false : { opacity: 0, scale: 0.97 }}
          animate={reduceMotion ? undefined : { opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.12 }}
        >
          <div className="hero-orbit orbit-one" />
          <div className="hero-orbit orbit-two" />
          <div className="hero-visual-label"><span>01</span> ABOUT THE DEVELOPER</div>
          <ProfileImage
            className="hero-profile"
            src={personal.officePhoto}
            alt="Anjul Shukla in a modern office"
            loading="eager"
          />
          <div className="hero-note note-java"><span className="note-icon">J</span><span><b>Java</b><small>Backend engineering</small></span></div>
          <div className="hero-note note-ai"><Sparkles size={16} /><span><b>AI + RAG</b><small>Context-aware systems</small></span></div>
          <div className="hero-visual-index">FIG. 01 — ANJUL SHUKLA</div>
        </motion.div>
        <a href="#intro" className="scroll-cue"><span /> SCROLL TO EXPLORE <ArrowDownRight size={15} /></a>
      </section>

      <section className="intro-section section-pad" id="intro">
        <div className="shell intro-grid">
          <Reveal><SectionHeading eyebrow="A LITTLE ABOUT ME" title={<>Backend foundations.<br />Curiosity for what’s next.</>} /></Reveal>
          <Reveal delay={0.1}>
            <div className="intro-copy">
              <p>I’m a Computer Science and Engineering undergraduate at Galgotias University. My focus is building clear, dependable backend applications with Java and Spring Boot.</p>
              <p>Alongside backend engineering, I’m exploring Generative AI and Retrieval-Augmented Generation—connecting useful context to language models to create more grounded experiences.</p>
              <Link className="text-link" to="/about">More about me <ArrowRight size={16} /></Link>
            </div>
          </Reveal>
        </div>
        <div className="shell quick-facts">
          <div><span className="fact-index">01</span><span className="fact-value">Java & Spring Boot</span><span className="fact-caption">Backend development</span></div>
          <div><span className="fact-index">02</span><span className="fact-value">REST APIs</span><span className="fact-caption">Secure, structured services</span></div>
          <div><span className="fact-index">03</span><span className="fact-value">GenAI + RAG</span><span className="fact-caption">Intelligent applications</span></div>
        </div>
      </section>

      <section className="section-pad projects-preview">
        <div className="shell">
          <Reveal><div className="section-row"><SectionHeading eyebrow="SELECTED WORK" title="Projects with a purpose." description="Backend-first ideas exploring where practical systems meet intelligent features." /><Link className="text-link section-side-link" to="/projects">All projects <ArrowRight size={16} /></Link></div></Reveal>
          <div className="project-grid">
            {projects.map((project, index) => <Reveal key={project.slug} delay={index * 0.08}><ProjectCard project={project} /></Reveal>)}
          </div>
        </div>
      </section>

      <section className="genai-strip section-pad">
        <div className="shell genai-strip-inner">
          <Reveal>
            <div className="genai-strip-copy">
              <span className="eyebrow"><span className="eyebrow-line" /> A DIFFERENT KIND OF CONTEXT</span>
              <h2>AI is only as useful<br />as the context it has.</h2>
              <p>I’m exploring the engineering behind useful AI features—from model integration to retrieval-augmented generation that brings relevant business data into the conversation.</p>
              <Link className="button button-dark" to="/genai">Explore GenAI & RAG <ArrowRight size={16} /></Link>
            </div>
          </Reveal>
          <Reveal delay={0.12}>
            <div className="mini-flow" aria-label="Simplified retrieval augmented generation flow">
              <div className="mini-flow-top"><span className="mini-flow-dot" /> RETRIEVAL PIPELINE <span className="mini-flow-line" /></div>
              <div className="mini-flow-row"><span><Database size={16} /> Business data</span><ArrowRight size={16} /><span><ScanLine size={16} /> Retrieve</span></div>
              <div className="mini-flow-connector"><i /></div>
              <div className="mini-flow-row"><span><Layers3 size={16} /> Relevant context</span><ArrowRight size={16} /><span className="mini-flow-ai"><Sparkles size={16} /> LLM response</span></div>
              <div className="mini-flow-answer">Grounded in relevant information<span>Not just a guess</span></div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="education-preview section-pad">
        <div className="shell education-preview-inner">
          <Reveal><div className="education-icon"><GraduationCap size={24} /></div></Reveal>
          <Reveal>
            <div className="education-preview-copy">
              <span className="eyebrow"><span className="eyebrow-line" /> CURRENTLY LEARNING</span>
              <h2>{education.degree}</h2>
              <p>{education.institution} <span>·</span> {education.period} <span>·</span> CGPA {education.cgpa}</p>
            </div>
          </Reveal>
          <Reveal><Link className="text-link" to="/about">My journey <ArrowRight size={16} /></Link></Reveal>
        </div>
      </section>

      <ContactCta />
    </>
  )
}

export function AboutPage() {
  return (
    <>
      <PageIntro eyebrow="ABOUT ME" title={<>A builder’s mindset,<br /><span>still in the making.</span></>} description="I enjoy connecting strong software fundamentals with emerging technology—and turning ideas into practical solutions." />
      <section className="section-pad about-main">
        <div className="shell about-grid">
          <Reveal>
            <ProfileImage
              className="about-profile"
              src={personal.formalPhoto}
              alt="Formal portrait of Anjul Shukla"
            />
          </Reveal>
          <Reveal delay={0.08}>
            <div className="about-copy">
              <span className="eyebrow"><span className="eyebrow-line" /> THE PERSON BEHIND THE CODE</span>
              <h2>Hi, I’m Anjul.</h2>
              <p>I’m a Computer Science and Engineering undergraduate at Galgotias University (2023–2027), passionate about backend development and emerging AI technologies.</p>
              <p>I work with Java and Spring Boot, with hands-on knowledge of REST APIs, Spring Security, SQL, and backend application development. I’m also exploring Generative AI, Large Language Models, and Retrieval-Augmented Generation to build intelligent applications that solve real-world problems.</p>
              <p>I enjoy turning ideas into practical solutions, learning new technologies, and continuously improving my problem-solving and development skills. Currently, I’m focused on strengthening my backend engineering skills and building impactful projects.</p>
              <SocialLinks className="about-socials" />
            </div>
          </Reveal>
        </div>
      </section>
      <section className="section-pad education-section">
        <div className="shell">
          <SectionHeading eyebrow="EDUCATION" title="Learning by building a foundation." description="A steady path through computer science, one concept and project at a time." />
          <div className="timeline">
            <div className="timeline-line" />
            <Reveal>
              <article className="timeline-card">
                <span className="timeline-marker"><GraduationCap size={17} /></span>
                <span className="timeline-date">{education.period} <i>— IN PROGRESS</i></span>
                <h3>{education.degree}</h3>
                <p>{education.institution}</p>
                <div className="timeline-meta"><span>Expected graduation: {education.graduation}</span><span>CGPA: {education.cgpa}</span></div>
              </article>
            </Reveal>
          </div>
        </div>
      </section>
      <section className="section-pad interest-section">
        <div className="shell interest-grid">
          <SectionHeading eyebrow="WHAT I’M FOCUSED ON" title="The next thing I’m learning." />
          <div className="interest-cards">
            <Reveal><article><span className="interest-icon"><Code2 size={19} /></span><h3>Backend craft</h3><p>Strengthening Java fundamentals and building structured APIs with Spring Boot.</p></article></Reveal>
            <Reveal delay={0.07}><article><span className="interest-icon"><Sparkles size={19} /></span><h3>AI with context</h3><p>Exploring LLM integrations and retrieval patterns that make answers more relevant.</p></article></Reveal>
            <Reveal delay={0.14}><article><span className="interest-icon"><Search size={19} /></span><h3>Problem solving</h3><p>Practicing data structures and algorithms while improving consistency and clarity.</p></article></Reveal>
          </div>
        </div>
      </section>
    </>
  )
}

export function SkillsPage() {
  return (
    <>
      <PageIntro eyebrow="SKILLS & TOOLKIT" title={<>Useful tools.<br /><span>Strong fundamentals.</span></>} description="The technologies and concepts I’m learning and applying across backend development and AI-powered projects." />
      <section className="section-pad skills-section">
        <div className="shell">
          <div className="skills-grid">
            {skillGroups.map((group, index) => {
              const Icon = skillIcons[group.icon]
              return (
                <Reveal key={group.title} delay={(index % 3) * 0.05}>
                  <article className={`skill-card${group.title === 'Java & Backend' ? ' skill-card-wide' : ''}`}>
                    <div className="skill-card-heading"><span className="skill-icon"><Icon size={20} /></span><span className="skill-count">0{index + 1}</span></div>
                    <h2>{group.title}</h2>
                    <div className="tag-list skill-tags">{group.skills.map((skill) => <span className="tag" key={skill}>{skill}</span>)}</div>
                  </article>
                </Reveal>
              )
            })}
          </div>
          <p className="skills-note"><Sparkles size={15} /> A learning-in-progress toolkit. Skills are shared without invented proficiency scores.</p>
        </div>
      </section>
    </>
  )
}

export function ProjectsPage() {
  return (
    <>
      <PageIntro eyebrow="PROJECTS" title={<>Ideas shaped into<br /><span>backend systems.</span></>} description="Project profiles exploring practical backend workflows and how AI capabilities can extend them." />
      <section className="section-pad projects-page-section">
        <div className="shell">
          <div className="project-grid">
            {projects.map((project, index) => <Reveal key={project.slug} delay={index * 0.08}><ProjectCard project={project} /></Reveal>)}
          </div>
          <div className="project-note"><span className="note-marker">i</span><p>Project details are based on the provided descriptions; implementation status is not indicated. Repository links will appear once a verified URL is configured.</p></div>
        </div>
      </section>
    </>
  )
}

export function ProjectDetailPage() {
  const { slug } = useParams()
  const project = projects.find((item) => item.slug === slug)
  if (!project) {
    return <main className="not-found shell"><span className="eyebrow">PROJECT NOT FOUND</span><h1>That page isn’t here.</h1><Link className="button button-dark" to="/projects"><ArrowLeft size={16} /> Back to projects</Link></main>
  }
  return (
    <>
      <section className="detail-hero shell">
        <Link className="back-link" to="/projects"><ArrowLeft size={15} /> All projects</Link>
        <div className="detail-heading">
          <span className="eyebrow"><span className="eyebrow-line" /> PROJECT {project.number}</span>
          <h1>{project.title}<i>.</i></h1>
          <p>{project.subtitle}</p>
        </div>
        <div className="detail-summary"><p>{project.overview}</p><div className="detail-summary-label"><span>01</span> PROJECT PROFILE</div></div>
        <div className="detail-showcase"><ProjectCard project={project} /></div>
      </section>
      <section className="section-pad detail-body">
        <div className="shell detail-content-grid">
          <div className="detail-main">
            <Reveal><div className="detail-block"><span className="eyebrow"><span className="eyebrow-line" /> THE CHALLENGE</span><h2>Problem statement</h2><p>{project.problem}</p></div></Reveal>
            <Reveal><div className="detail-block"><span className="eyebrow"><span className="eyebrow-line" /> THE APPROACH</span><h2>Solution</h2><p>{project.solution}</p></div></Reveal>
            <Reveal><div className="detail-block"><span className="eyebrow"><span className="eyebrow-line" /> CAPABILITIES</span><h2>Key features</h2><ul className="feature-list">{project.features.map((feature) => <li key={feature}><Check size={16} />{feature}</li>)}</ul></div></Reveal>
            <Reveal><div className="detail-block learning-block"><span className="eyebrow"><span className="eyebrow-line" /> TAKEAWAYS</span><h2>Challenges & learnings</h2><p>{project.learning}</p></div></Reveal>
          </div>
          <aside className="detail-sidebar">
            <div className="detail-side-card"><span className="eyebrow"><span className="eyebrow-line" /> TECHNOLOGY</span><h3>Tools & concepts</h3><div className="tag-list">{project.stack.map((item) => <span className="tag" key={item}>{item}</span>)}</div></div>
            {project.repository ? <a className="button button-dark side-button" href={project.repository} target="_blank" rel="noreferrer">View on GitHub <ArrowUpRight size={16} /></a> : <div className="repository-note"><Code2 size={17} /><span>Repository link not configured yet.</span></div>}
            <div className="detail-side-card"><span className="eyebrow"><span className="eyebrow-line" /> RELATED INTEREST</span><p>See how I’m exploring GenAI and retrieval-augmented generation.</p><Link className="text-link" to="/genai">GenAI & RAG <ArrowRight size={15} /></Link></div>
          </aside>
        </div>
      </section>
    </>
  )
}

export function GenAIPage() {
  const [activeExample, setActiveExample] = useState(0)
  const [activeStep, setActiveStep] = useState(0)
  const examples = [
    { question: 'Which products are running low on stock?', response: 'You have 5 products below their minimum stock threshold.', label: 'Inventory query' },
    { question: 'What did we sell the most this week?', response: 'Your sales records show which items had the highest quantity sold this week.', label: 'Sales query' },
    { question: 'Which items need to be reordered?', response: 'The inventory records identify products that have reached their reorder point.', label: 'Restock query' },
  ]
  return (
    <>
      <PageIntro eyebrow="GENERATIVE AI & RAG" title={<>AI that works with<br /><span>the right context.</span></>} description="My interest is in connecting language models to useful information—so AI features can respond with context, not just fluency." />
      <section className="section-pad genai-intro-section">
        <div className="shell genai-intro-grid">
          <Reveal><div><span className="eyebrow"><span className="eyebrow-line" /> THE IDEA</span><h2>Give the model something<br />relevant to work with.</h2></div></Reveal>
          <Reveal delay={0.1}><p>Generative AI can make interfaces feel more natural. Retrieval-Augmented Generation (RAG) adds another layer: retrieve relevant information first, then provide that context to a language model. I’m exploring these patterns with business-focused use cases and backend systems.</p></Reveal>
        </div>
        <div className="shell ai-topics">
          {[
            { icon: Sparkles, title: 'Generative AI', items: ['Large Language Models', 'Prompt Engineering', 'Gemini API', 'Ollama', 'Qwen', 'AI API Integration'] },
            { icon: Layers3, title: 'Retrieval-augmented generation', items: ['Document ingestion', 'Text chunking', 'Embedding generation', 'Vector storage', 'Semantic retrieval', 'Context augmentation'] },
          ].map(({ icon: Icon, title, items }) => (
            <Reveal key={title}><article className="ai-topic-card"><span className="interest-icon"><Icon size={19} /></span><h3>{title}</h3><div className="tag-list">{items.map((item) => <span className="tag" key={item}>{item}</span>)}</div></article></Reveal>
          ))}
        </div>
      </section>
      <section className="section-pad rag-section">
        <div className="shell">
          <SectionHeading eyebrow="HOW RAG FITS TOGETHER" title="From business data to a grounded answer." description="A simplified view of the retrieval-augmented generation flow I’m learning and applying." />
          <div className="rag-flow" aria-label="Interactive RAG workflow diagram">
            {ragSteps.map((step, index) => {
              const Icon = skillIcons[step.icon]
              return (
                <Reveal key={step.title} delay={(index % 3) * 0.035}>
                  <button
                    className={`rag-step${activeStep === index ? ' is-selected' : ''}`}
                    type="button"
                    aria-pressed={activeStep === index}
                    onClick={() => setActiveStep(index)}
                  >
                    <span className="rag-step-index">{String(index + 1).padStart(2, '0')}</span>
                    <span className={`rag-step-icon${index >= ragSteps.length - 2 ? ' rag-step-highlight' : ''}`}><Icon size={20} /></span>
                    <b>{step.title}</b><small>{step.detail}</small>
                  </button>
                </Reveal>
              )
            })}
          </div>
          <div className="rag-step-detail" aria-live="polite">
            <span>STEP {String(activeStep + 1).padStart(2, '0')}</span>
            <p><b>{ragSteps[activeStep].title}:</b> {ragSteps[activeStep].description}</p>
          </div>
        </div>
      </section>
      <section className="section-pad rag-example-section">
        <div className="shell rag-example-grid">
          <Reveal>
            <div className="rag-example-copy">
              <span className="eyebrow"><span className="eyebrow-line" /> PRACTICAL EXAMPLE · STOCKMATE</span>
              <h2>Ask a business question.<br /><span>Answer with its data.</span></h2>
              <p>A RAG-style inventory assistant can retrieve matching business records and pass that context to an LLM to help form a relevant response.</p>
              <div className="example-selector" role="group" aria-label="Choose an example inventory question">
                {examples.map((example, index) => <button key={example.label} className={index === activeExample ? 'selected' : ''} type="button" onClick={() => setActiveExample(index)}>{example.label}</button>)}
              </div>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="rag-chat">
              <div className="rag-chat-top"><span className="chat-avatar"><Sparkles size={15} /></span><span><b>StockMate assistant</b><small>Example interaction · illustrative</small></span><i /></div>
              <div className="chat-thread">
                <div className="chat-label">USER QUERY</div>
                <div className="chat-user">{examples[activeExample].question}</div>
                <div className="chat-processing"><span /><i>Searching relevant inventory records</i></div>
                <div className="context-chip"><Database size={14} /><span><b>Retrieved context</b><small>Relevant product and stock records</small></span><Check size={14} /></div>
                <div className="chat-label">CONTEXT-AWARE RESPONSE</div>
                <div className="chat-answer"><Sparkles size={15} /><p>{examples[activeExample].response}</p></div>
              </div>
              <div className="chat-footnote"><span>i</span> Illustrative example; no live inventory is connected.</div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}

export function ExperiencePage() {
  return (
    <>
      <PageIntro eyebrow="EXPERIENCE & ACHIEVEMENTS" title={<>The work behind<br /><span>the next opportunity.</span></>} description="Learning, practicing, and showing up consistently—milestones that shape my development journey." />
      <section className="section-pad journey-section">
        <div className="shell journey-grid">
          <div className="journey-main">
            <SectionHeading eyebrow="MILESTONES" title="A growing journey." description="Experiences and achievements that reflect how I’ve been building my foundation." />
            <div className="achievement-list">
              {achievements.map((item, index) => {
                const Icon = iconByAchievement[item.icon]
                return (
                  <Reveal key={item.title} delay={index * 0.05}>
                    <article className="achievement-card">
                      <span className="achievement-icon"><Icon size={19} /></span>
                      <div className="achievement-copy"><span className="achievement-date">{item.date}</span><h3>{item.title}</h3><span className="achievement-org">{item.organization}</span><p>{item.description}</p></div>
                      <span className="achievement-arrow"><ArrowUpRight size={17} /></span>
                    </article>
                  </Reveal>
                )
              })}
            </div>
          </div>
          <aside className="journey-side">
            <div className="coding-card">
              <div className="coding-card-top"><Code2 size={18} /><span>CODING PRACTICE</span></div>
              <strong>750<span>+</span></strong><p>coding challenges solved</p>
              <div className="streak-rule" /><span className="streak-number">200+ <i>day streak</i></span>
              <a className="button button-dark side-button" href={personal.codolio} target="_blank" rel="noreferrer">View Codolio profile <ArrowUpRight size={15} /></a>
            </div>
            <div className="journey-note"><Sparkles size={17} /><p>Currently focused on sharpening backend engineering fundamentals and building useful Java + AI projects.</p></div>
          </aside>
        </div>
      </section>
      <section className="section-pad journey-education">
        <div className="shell">
          <SectionHeading
            eyebrow="EDUCATION"
            title="From school to software engineering."
            description="My academic journey so far."
          />
          <div className="education-path">
            <article className="education-path-card">
              <span className="education-path-index">01</span>
              <span className="achievement-date">{schooling.classes}</span>
              <h3>{schooling.institution}</h3>
              <p>{schooling.location}</p>
            </article>
            <article className="education-path-card">
              <span className="education-path-index">02</span>
              <span className="achievement-date">{education.period}</span>
              <h3>{education.degree}</h3>
              <p>{education.institution}</p>
              <small>Expected graduation: {education.graduation} <span>·</span> CGPA: {education.cgpa}</small>
            </article>
          </div>
        </div>
      </section>
    </>
  )
}

export function ContactPage() {
  const [sent, setSent] = useState(false)
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    if (!form.reportValidity()) return
    const data = new FormData(form)
    const subject = String(data.get('subject')).trim()
    const body = [
      `Name: ${String(data.get('name')).trim()}`,
      `Email: ${String(data.get('email')).trim()}`,
      '',
      String(data.get('message')).trim(),
    ].join('\n')
    window.location.href = `mailto:${personal.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    setSent(true)
  }
  return (
    <>
      <PageIntro eyebrow="CONTACT" title={<>Let’s make something<br /><span>thoughtful.</span></>} description="Have a role, a project idea, or just want to talk backend and AI? I’d be glad to hear from you." />
      <section className="section-pad contact-section">
        <div className="shell contact-grid">
          <Reveal>
            <div className="contact-details">
              <span className="eyebrow"><span className="eyebrow-line" /> GET IN TOUCH</span>
              <h2>Say hello.<br />I’m easy to reach.</h2>
              <p>Use the contact form and your email app will open with the message ready to send. Or reach out directly using the details below.</p>
              <div className="contact-detail-list">
                <a href={`mailto:${personal.email}`}><span className="contact-detail-icon"><Mail size={17} /></span><span><small>EMAIL</small><b>{personal.email}</b></span><ArrowUpRight size={15} /></a>
                <a href={`tel:${personal.phone.replaceAll(' ', '')}`}><span className="contact-detail-icon"><Phone size={17} /></span><span><small>PHONE</small><b>{personal.phone}</b></span><ArrowUpRight size={15} /></a>
                <div><span className="contact-detail-icon"><MapPin size={17} /></span><span><small>LOCATION</small><b>{personal.location}</b></span></div>
              </div>
              <SocialLinks className="contact-socials" />
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="form-top"><span className="eyebrow"><span className="eyebrow-line" /> SEND A MESSAGE</span><span className="form-required">* Required fields</span></div>
              <label htmlFor="contact-name">Your name <span>*</span></label>
              <input id="contact-name" name="name" type="text" placeholder="How should I address you?" autoComplete="name" minLength={2} maxLength={80} required />
              <label htmlFor="contact-email">Email address <span>*</span></label>
              <input id="contact-email" name="email" type="email" placeholder="you@example.com" autoComplete="email" maxLength={254} required />
              <label htmlFor="contact-subject">Subject <span>*</span></label>
              <input id="contact-subject" name="subject" type="text" placeholder="What would you like to discuss?" minLength={2} maxLength={120} required />
              <label htmlFor="contact-message">Message <span>*</span></label>
              <textarea id="contact-message" name="message" rows={5} placeholder="Write your message here..." minLength={10} maxLength={3000} required />
              <div className="form-foot">
                <p><Mail size={14} /> Opens your default email app. No message is sent to a website backend.</p>
                <button className="button button-dark" type="submit">Prepare email <Send size={15} /></button>
              </div>
              {sent && <p className="form-status" role="status">Your email app should open with the message details. If it didn’t, email <a href={`mailto:${personal.email}`}>{personal.email}</a>.</p>}
            </form>
          </Reveal>
        </div>
      </section>
    </>
  )
}

export function ContactCta() {
  return (
    <section className="contact-cta">
      <div className="shell contact-cta-inner">
        <div><span className="eyebrow"><span className="eyebrow-line" /> HAVE A ROLE OR PROJECT IN MIND?</span><h2>Let’s build something<br /><span>that matters.</span></h2></div>
        <Link className="button button-white" to="/contact">Start a conversation <ArrowRight size={16} /></Link>
      </div>
      <div className="cta-decoration" aria-hidden="true">AS</div>
    </section>
  )
}

function PageIntro({ eyebrow, title, description }: { eyebrow: string; title: ReactNode; description: string }) {
  return (
    <section className="page-intro">
      <div className="shell page-intro-inner">
        <span className="eyebrow"><span className="eyebrow-line" />{eyebrow}</span>
        <h1>{title}</h1>
        <p>{description}</p>
        <span className="page-intro-index">AS — 2027</span>
      </div>
    </section>
  )
}
