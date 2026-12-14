import { useRef } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import './Hero.css'

/** Shared fade-up tween used by the hero's entrance animation. */
const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
}

/** Maximum degrees of tilt applied to the code window. */
const TILT_LIMIT = 6

/**
 * Landing section: intro copy, primary CTAs, and a 3D code window with a
 * pointer-driven tilt/spotlight plus floating tech pills.
 */
export default function Hero() {
  const shouldReduceMotion = useReducedMotion()
  const codeWindowRef = useRef(null)
  const variants = shouldReduceMotion
    ? { hidden: {}, visible: {} }
    : fadeUp

  /**
   * Tilt the code window toward the pointer and move its spotlight.
   * Mouse-only and skipped when the user prefers reduced motion.
   */
  const handleCodePointerMove = (event) => {
    if (shouldReduceMotion || event.pointerType !== 'mouse') return

    const element = codeWindowRef.current
    if (!element) return

    const rect = element.getBoundingClientRect()
    const x = (event.clientX - rect.left) / rect.width
    const y = (event.clientY - rect.top) / rect.height

    element.style.setProperty(
      '--tilt-x',
      `${((0.5 - y) * TILT_LIMIT).toFixed(2)}deg`,
    )
    element.style.setProperty(
      '--tilt-y',
      `${((x - 0.5) * TILT_LIMIT).toFixed(2)}deg`,
    )
    element.style.setProperty('--spot-x', `${(x * 100).toFixed(1)}%`)
    element.style.setProperty('--spot-y', `${(y * 100).toFixed(1)}%`)
  }

  /** Reset the tilt and spotlight variables when the pointer leaves. */
  const handleCodePointerLeave = () => {
    const element = codeWindowRef.current
    if (!element) return

    element.style.removeProperty('--tilt-x')
    element.style.removeProperty('--tilt-y')
    element.style.removeProperty('--spot-x')
    element.style.removeProperty('--spot-y')
  }

  return (
    <motion.section
      className="hero"
      id="home"
      data-scroll-section
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
      variants={variants}
    >
      <div className="container hero-content">
        <div className="hero-text">
          <p className="hero-eyebrow">
            <span className="hero-eyebrow-dot" aria-hidden="true" />
            MERN Stack Developer
          </p>

          <h1 className="hero-title">
            Building modern web experiences with the{' '}
            <span className="hero-title-accent">MERN stack</span>.
          </h1>

          <p className="hero-subtitle">
            I build responsive, scalable and user-focused web applications using
            React, Node.js, Express and MongoDB.
          </p>

          <div className="hero-actions">
            <a href="#work" className="button-primary">
              View My Work
            </a>
            <a href="#contact" className="button-secondary">
              Get In Touch
              <svg
                className="hero-btn-icon"
                viewBox="0 0 16 16"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
                focusable="false"
              >
                <path d="M2.5 8h10" />
                <path d="m8.5 3.5 4.5 4.5-4.5 4.5" />
              </svg>
            </a>
          </div>
        </div>

        <div className="hero-visual">
          <div
            className="hero-code-window"
            ref={codeWindowRef}
            onPointerMove={handleCodePointerMove}
            onPointerLeave={handleCodePointerLeave}
          >
            <div className="hero-code-header">
              <span className="hero-code-dot" />
              <span className="hero-code-dot" />
              <span className="hero-code-dot" />
              <span className="hero-code-filename">server.js</span>
            </div>
            <pre className="hero-code">
              <code>
                <span className="tok-kw">const</span>{' '}
                <span className="tok-var">express</span>{' '}
                <span className="tok-punct">=</span>{' '}
                <span className="tok-fn">require</span>
                <span className="tok-punct">(</span>
                <span className="tok-str">'express'</span>
                <span className="tok-punct">)</span>
                {'\n'}
                <span className="tok-kw">const</span>{' '}
                <span className="tok-var">app</span>{' '}
                <span className="tok-punct">=</span>{' '}
                <span className="tok-var">express</span>
                <span className="tok-punct">()</span>
                {'\n'}
                {'\n'}
                <span className="tok-var">app</span>
                <span className="tok-punct">.</span>
                <span className="tok-fn">get</span>
                <span className="tok-punct">(</span>
                <span className="tok-str">'/'</span>
                <span className="tok-punct">,</span>{' '}
                <span className="tok-punct">(</span>
                <span className="tok-var">req</span>
                <span className="tok-punct">,</span>{' '}
                <span className="tok-var">res</span>
                <span className="tok-punct">)</span>{' '}
                <span className="tok-kw">=&gt;</span>{' '}
                <span className="tok-punct">{'{'}</span>
                {'\n'}
                {'  '}
                <span className="tok-var">res</span>
                <span className="tok-punct">.</span>
                <span className="tok-fn">json</span>
                <span className="tok-punct">({'{'}</span>
                <span className="tok-prop">message</span>
                <span className="tok-punct">:</span>{' '}
                <span className="tok-str">'Hello MERN'</span>
                <span className="tok-punct">{'})'}</span>
                {'\n'}
                <span className="tok-punct">{'}'})</span>
                {'\n'}
                {'\n'}
                <span className="tok-var">app</span>
                <span className="tok-punct">.</span>
                <span className="tok-fn">listen</span>
                <span className="tok-punct">(</span>
                <span className="tok-num">3000</span>
                <span className="tok-punct">)</span>
              </code>
            </pre>
          </div>

          <span className="hero-tech-pill hero-tech-pill--react">
            <span className="hero-tech-pill-dot" aria-hidden="true" />
            React
          </span>
          <span className="hero-tech-pill hero-tech-pill--node">
            <span className="hero-tech-pill-dot" aria-hidden="true" />
            Node.js
          </span>
          <span className="hero-tech-pill hero-tech-pill--mongo">
            <span className="hero-tech-pill-dot" aria-hidden="true" />
            MongoDB
          </span>
          <span className="hero-tech-pill hero-tech-pill--express">
            <span className="hero-tech-pill-dot" aria-hidden="true" />
            Express
          </span>
        </div>
      </div>
    </motion.section>
  )
}
