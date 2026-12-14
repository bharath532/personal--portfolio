import { useCallback, useEffect, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { motion, useReducedMotion } from 'framer-motion'
import './Projects.css'

/** Brand colour used by the small dot on each technology tag. */
const TECH_COLORS = {
  React: '#61DAFB',
  'Node.js': '#339933',
  Express: '#0070f3',
  MongoDB: '#47A248',
  JavaScript: '#F7DF1E',
  'REST API': '#0070f3',
  'Socket.io': '#0070f3',
  HTML: '#E34F26',
  CSS: '#1572B6',
}

/** Portfolio projects rendered as cards and as mobile carousel slides. */
const PROJECTS = [
  {
    id: 1,
    name: 'Sastik Mobiles & Laptop Sales & Service Centre',
    description:
      'A full-stack web application for a mobile and laptop sales and service business.',
    tech: ['React', 'Node.js', 'Express', 'MongoDB'],
    githubUrl: '#', // TODO: Replace with your GitHub repo URL
    liveUrl: '#', // TODO: Replace with your live demo URL
  },
  {
    id: 2,
    name: 'MERN E-Commerce Application',
    description:
      'A full-stack e-commerce application with product browsing, cart and authentication.',
    tech: ['React', 'Node.js', 'Express', 'MongoDB'],
    githubUrl: '#', // TODO: Replace with your GitHub repo URL
    liveUrl: '#', // TODO: Replace with your live demo URL
  },
  {
    id: 3,
    name: 'Real-Time MERN Chat Application',
    description:
      'A real-time chat application with user authentication and instant messaging.',
    tech: ['React', 'Node.js', 'Express', 'MongoDB', 'Socket.io'],
    githubUrl: '#', // TODO: Replace with your GitHub repo URL
    liveUrl: '#', // TODO: Replace with your live demo URL
  },
  {
    id: 4,
    name: 'Weather Application',
    description:
      'A responsive weather application that displays weather information using an API.',
    tech: ['React', 'JavaScript', 'REST API'],
    githubUrl: '#', // TODO: Replace with your GitHub repo URL
    liveUrl: '#', // TODO: Replace with your live demo URL
  },
  {
    id: 5,
    name: 'Billing Application',
    description:
      'A simple application for managing billing and invoice-related operations.',
    tech: ['JavaScript', 'HTML', 'CSS'],
    githubUrl: '#', // TODO: Replace with your GitHub repo URL
    liveUrl: '#', // TODO: Replace with your live demo URL
  },
]

/** Staggered entrance for the project cards. */
const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
    },
  },
}

/** Fade-up entrance for an individual project card. */
const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
}

/**
 * Work section: a three-column project grid on desktop that becomes a
 * full-width swipe carousel (with autoplay, dots, and arrows) on mobile.
 */
export default function Projects() {
  const shouldReduceMotion = useReducedMotion()
  const container = shouldReduceMotion
    ? { hidden: {}, visible: {} }
    : containerVariants
  const item = shouldReduceMotion ? { hidden: {}, visible: {} } : itemVariants

  const carouselRef = useRef(null)
  const [activeIndex, setActiveIndex] = useState(0)
  const [isPaused, setIsPaused] = useState(false)
  const [isMobileCarousel, setIsMobileCarousel] = useState(false)
  const resumeTimer = useRef(null)

  /* Auto-advance is a mobile-only behaviour. */
  useEffect(() => {
    const query = window.matchMedia('(max-width: 768px)')
    const update = () => setIsMobileCarousel(query.matches)

    update()
    query.addEventListener('change', update)
    return () => query.removeEventListener('change', update)
  }, [])

  /** Pause autoplay now and resume it after five seconds of inactivity. */
  const pauseAutoScroll = useCallback(() => {
    setIsPaused(true)
    clearTimeout(resumeTimer.current)
    resumeTimer.current = setTimeout(() => setIsPaused(false), 5000)
  }, [])

  useEffect(() => () => clearTimeout(resumeTimer.current), [])

  /**
   * Keep the active dot in sync with the card nearest the carousel centre
   * while the user swipes or the slideshow advances.
   */
  const handleCarouselScroll = () => {
    const el = carouselRef.current
    if (!el) return

    const cards = el.querySelectorAll('.project-card')
    if (!cards.length) return

    const rect = el.getBoundingClientRect()
    const center = rect.left + rect.width / 2

    let closest = 0
    let minDistance = Infinity

    cards.forEach((card, index) => {
      const cardRect = card.getBoundingClientRect()
      const distance = Math.abs(
        cardRect.left + cardRect.width / 2 - center,
      )

      if (distance < minDistance) {
        minDistance = distance
        closest = index
      }
    })

    setActiveIndex((current) => (current === closest ? current : closest))
  }

  /**
   * Smooth-scroll the requested card to the carousel's left edge.
   * Uses an instant jump when the user prefers reduced motion.
   */
  const scrollToCard = useCallback(
    (index) => {
      const el = carouselRef.current
      if (!el) return

      const card = el.querySelectorAll('.project-card')[index]
      if (!card) return

      const containerRect = el.getBoundingClientRect()
      const cardRect = card.getBoundingClientRect()

      el.scrollTo({
        left: el.scrollLeft + (cardRect.left - containerRect.left),
        behavior: shouldReduceMotion ? 'auto' : 'smooth',
      })
    },
    [shouldReduceMotion],
  )

  /* Autoplay every four seconds on mobile, looping back after the last card. */
  useEffect(() => {
    if (!isMobileCarousel || shouldReduceMotion || isPaused) return undefined

    const timer = setInterval(() => {
      const el = carouselRef.current
      if (!el) return

      const count = el.querySelectorAll('.project-card').length
      if (count < 2) return

      scrollToCard((activeIndex + 1) % count)
    }, 4000)

    return () => clearInterval(timer)
  }, [activeIndex, isMobileCarousel, isPaused, scrollToCard, shouldReduceMotion])

  /** Pause autoplay and show the previous card, wrapping to the last one. */
  const handlePrevCard = () => {
    pauseAutoScroll()
    scrollToCard((activeIndex - 1 + PROJECTS.length) % PROJECTS.length)
  }

  /** Pause autoplay and show the next card, wrapping to the first one. */
  const handleNextCard = () => {
    pauseAutoScroll()
    scrollToCard((activeIndex + 1) % PROJECTS.length)
  }

  /**
   * Move a project card's spotlight to the pointer position.
   * Mouse-only and skipped when the user prefers reduced motion.
   */
  const handleCardPointerMove = (event) => {
    if (shouldReduceMotion || event.pointerType !== 'mouse') return

    const card = event.currentTarget
    const rect = card.getBoundingClientRect()

    card.style.setProperty(
      '--spot-x',
      `${((event.clientX - rect.left) / rect.width) * 100}%`,
    )
    card.style.setProperty(
      '--spot-y',
      `${((event.clientY - rect.top) / rect.height) * 100}%`,
    )
  }

  /** Clear the spotlight variables when the pointer leaves a card. */
  const handleCardPointerLeave = (event) => {
    const card = event.currentTarget
    card.style.removeProperty('--spot-x')
    card.style.removeProperty('--spot-y')
  }

  return (
    <motion.section
      className="projects"
      id="work"
      data-scroll-section
      initial="hidden"
      whileInView="visible"
      viewport={{ once: false, amount: 0.2 }}
      variants={container}
    >
      <div className="container">
        <p className="section-eyebrow">Work</p>
        <h2 className="section-title">Projects</h2>
        <div
          className="projects-grid"
          ref={carouselRef}
          onScroll={handleCarouselScroll}
          onPointerDown={pauseAutoScroll}
          onTouchStart={pauseAutoScroll}
          onWheel={pauseAutoScroll}
        >
          {PROJECTS.map((project) => (
            <motion.article
              key={project.id}
              className="project-card"
              variants={item}
              onPointerMove={handleCardPointerMove}
              onPointerLeave={handleCardPointerLeave}
            >
              <div className="project-card-header">
                <span className="project-number">
                  {String(project.id).padStart(2, '0')}
                </span>
                <span className="project-card-line" aria-hidden="true" />
              </div>
              <h3 className="project-name">{project.name}</h3>
              <p className="project-description">{project.description}</p>
              <div className="project-tech">
                {project.tech.map((tech) => (
                  <span
                    key={tech}
                    className="project-tech-tag"
                    data-tech={tech.toLowerCase().replace(/[^a-z]/g, '')}
                    style={{
                      '--tech-color': TECH_COLORS[tech] ?? 'var(--color-link)',
                    }}
                  >
                    {tech}
                  </span>
                ))}
              </div>
              <div className="project-actions">
                <a
                  href={project.githubUrl}
                  className="project-btn project-btn-github"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <svg
                    className="project-btn-icon"
                    viewBox="0 0 16 16"
                    width="16"
                    height="16"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8Z" />
                  </svg>
                  <span>GitHub</span>
                </a>
                <a
                  href={project.liveUrl}
                  className="project-btn project-btn-live"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span>Live Demo</span>
                  <svg
                    className="project-btn-icon project-btn-icon-arrow"
                    viewBox="0 0 16 16"
                    width="16"
                    height="16"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d="M8 0a8 8 0 1 1 0 16A8 8 0 0 1 8 0ZM4.5 7.5a.5.5 0 0 0 0 1h5.793l-2.147 2.146a.5.5 0 0 0 .708.708l3-3a.5.5 0 0 0 0-.708l-3-3a.5.5 0 1 0-.708.708L10.293 7.5H4.5Z" />
                  </svg>
                </a>
              </div>
            </motion.article>
          ))}
        </div>

        <div className="project-carousel-controls">
          <button
            type="button"
            className="project-arrow"
            onClick={handlePrevCard}
            aria-label="Previous project"
          >
            <ChevronLeft className="project-arrow-icon" aria-hidden="true" />
          </button>

          <div
            className="project-dots"
            role="group"
            aria-label="Project pagination"
          >
            {PROJECTS.map((project, index) => (
              <button
                key={project.id}
                type="button"
                className={`project-dot${index === activeIndex ? ' project-dot-active' : ''}`}
                onClick={() => {
                  pauseAutoScroll()
                  scrollToCard(index)
                }}
                aria-label={`Show project ${project.id}: ${project.name}`}
                aria-current={index === activeIndex ? 'true' : undefined}
              />
            ))}
          </div>

          <button
            type="button"
            className="project-arrow"
            onClick={handleNextCard}
            aria-label="Next project"
          >
            <ChevronRight className="project-arrow-icon" aria-hidden="true" />
          </button>
        </div>
      </div>
    </motion.section>
  )
}
