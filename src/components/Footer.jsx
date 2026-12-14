import { useCallback, useEffect, useRef, useState } from 'react'
import {
  MapPin,
  Mail,
  Copy,
  Check,
  ArrowUp,
} from 'lucide-react'
import { SiGithub } from 'react-icons/si'
import { FaLinkedin, FaWhatsapp } from 'react-icons/fa6'
import { motion, useReducedMotion } from 'framer-motion'
import './Footer.css'

/** Contact email used by the card link and the copy-to-clipboard button. */
const EMAIL = 'bharath978930@gmail.com'

/** Contact cards: location, email (copyable), and WhatsApp. */
const CONTACT_ITEMS = [
  { icon: MapPin, label: 'Location', value: 'Erode, Tamil Nadu, India' },
  {
    icon: Mail,
    label: 'Email',
    value: EMAIL,
    href: `mailto:${EMAIL}`,
    copyable: true,
  },
  {
    icon: FaWhatsapp,
    label: 'WhatsApp',
    value: '+91 9789301648',
    href: 'https://wa.me/919789301648',
    external: true,
  },
]

/** Social profiles shown as glass pills below the contact cards. */
const SOCIAL_LINKS = [
  { icon: SiGithub, label: 'GitHub', href: 'https://github.com/bharath532' },
  {
    icon: FaLinkedin,
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/bharath9789',
  },
]

/** Shared fade-up tween used by the section entrance animation. */
const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
}

/**
 * Contact section: a closing CTA, frosted contact cards (with a copy-email
 * micro-interaction), social pills, and a back-to-top control.
 */
export default function Footer() {
  const shouldReduceMotion = useReducedMotion()
  const variants = shouldReduceMotion
    ? { hidden: {}, visible: {} }
    : fadeUp

  const [copied, setCopied] = useState(false)
  const copyTimer = useRef(null)

  useEffect(() => () => clearTimeout(copyTimer.current), [])

  /**
   * Copy the email address, falling back to a temporary textarea when the
   * async Clipboard API is unavailable, then show "Copied!" for two seconds.
   */
  const handleCopyEmail = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(EMAIL)
    } catch {
      // Fallback for browsers without the async clipboard API
      const field = document.createElement('textarea')
      field.value = EMAIL
      field.setAttribute('readonly', '')
      field.style.position = 'fixed'
      field.style.opacity = '0'
      document.body.appendChild(field)
      field.select()
      document.execCommand('copy')
      document.body.removeChild(field)
    }

    setCopied(true)
    clearTimeout(copyTimer.current)
    copyTimer.current = setTimeout(() => setCopied(false), 2000)
  }, [])

  /** Scroll to the top, instantly under reduced motion. */
  const handleBackToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: shouldReduceMotion ? 'auto' : 'smooth',
    })
  }

  /**
   * Move a contact card's spotlight to the pointer position.
   * Mouse-only and skipped when the user prefers reduced motion.
   */
  const handleContactPointerMove = (event) => {
    if (shouldReduceMotion || event.pointerType !== 'mouse') return

    const card = event.currentTarget
    const rect = card.getBoundingClientRect()

    card.style.setProperty(
      '--x',
      `${((event.clientX - rect.left) / rect.width) * 100}%`,
    )
    card.style.setProperty(
      '--y',
      `${((event.clientY - rect.top) / rect.height) * 100}%`,
    )
  }

  /** Clear the spotlight variables when the pointer leaves a card. */
  const handleContactPointerLeave = (event) => {
    const card = event.currentTarget
    card.style.removeProperty('--x')
    card.style.removeProperty('--y')
  }

  return (
    <motion.footer
      className="footer"
      id="contact"
      data-scroll-section
      initial="hidden"
      whileInView="visible"
      viewport={{ once: false, amount: 0.2 }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
      variants={variants}
    >
      <div className="container">
        <div className="footer-cta">
          <p className="section-eyebrow footer-eyebrow">
            <span className="footer-eyebrow-dot" aria-hidden="true" />
            Let's Connect
          </p>
          <h2 className="footer-cta-title">Have an idea? Let's build it.</h2>
          <p className="footer-cta-text">
            I'm open to new projects, creative ideas and software development
            opportunities.
          </p>
        </div>

        <div className="footer-contact-grid">
          {CONTACT_ITEMS.map((item) => {
            const Icon = item.icon
            return (
              <div
                key={item.label}
                className="footer-contact-card"
                data-contact={item.label.toLowerCase()}
                onPointerMove={handleContactPointerMove}
                onPointerLeave={handleContactPointerLeave}
              >
                <div className="footer-contact-card-top">
                  <span className="footer-contact-icon-tile">
                    <Icon className="footer-contact-icon" aria-hidden="true" />
                  </span>

                  {item.copyable && (
                    <button
                      type="button"
                      className={`footer-copy-btn${copied ? ' footer-copy-btn-copied' : ''}`}
                      onClick={handleCopyEmail}
                      aria-label={
                        copied ? 'Email address copied' : 'Copy email address'
                      }
                    >
                      {copied ? (
                        <Check className="footer-copy-icon" aria-hidden="true" />
                      ) : (
                        <Copy className="footer-copy-icon" aria-hidden="true" />
                      )}
                      <span className="footer-copy-label" aria-live="polite">
                        {copied ? 'Copied!' : 'Copy'}
                      </span>
                    </button>
                  )}
                </div>

                <p className="footer-contact-label">{item.label}</p>
                {item.href ? (
                  <a
                    href={item.href}
                    className="footer-contact-link"
                    target={item.external ? '_blank' : undefined}
                    rel={
                      item.external ? 'noopener noreferrer' : undefined
                    }
                  >
                    {item.value}
                  </a>
                ) : (
                  <p className="footer-contact-value">{item.value}</p>
                )}
              </div>
            )
          })}
        </div>

        <div className="footer-connect-row">
          <nav className="footer-socials" aria-label="Social links">
            {SOCIAL_LINKS.map((link) => {
              const Icon = link.icon
              return (
                <a
                  key={link.label}
                  href={link.href}
                  className="footer-social-link"
                  data-social={link.label.toLowerCase()}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Icon className="footer-social-icon" aria-hidden="true" />
                  <span className="footer-social-label">{link.label}</span>
                </a>
              )
            })}
          </nav>
        </div>

        <div className="footer-bottom">
          <p className="footer-copy">&copy; 2026 Bharath S</p>
          <button
            type="button"
            className="footer-top-btn"
            onClick={handleBackToTop}
            aria-label="Back to top"
          >
            <ArrowUp className="footer-top-icon" aria-hidden="true" />
          </button>
        </div>
      </div>
    </motion.footer>
  )
}
