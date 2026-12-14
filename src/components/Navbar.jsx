import { useEffect, useState } from 'react'
import { useTheme } from '../context/useTheme'
import './Navbar.css'

/** Navigation anchors rendered in the header and tracked by the scroll-spy. */
const NAV_LINKS = [
  { label: 'Work', href: '#work' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
]

/**
 * Sticky site header: brand link, scroll-spy section links, a "Let's Talk"
 * CTA, the light/dark toggle, and the mobile menu button.
 */
export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeHref, setActiveHref] = useState('')
  const { theme, toggleTheme } = useTheme()

  /** Open or close the mobile navigation drawer. */
  const handleToggleMenu = () => setMenuOpen((prev) => !prev)

  /** Close the mobile drawer after any navigation action. */
  const closeMenu = () => setMenuOpen(false)

  /* Light up the nav link for whichever section owns the viewport. */
  useEffect(() => {
    const sections = NAV_LINKS.map(({ href }) => ({
      href,
      element: document.querySelector(href),
    })).filter(({ element }) => element)

    if (sections.length === 0) return undefined

    let frame = 0

    /** Mark the link whose section has passed the upper viewport marker. */
    const updateActiveLink = () => {
      frame = 0
      const marker = window.scrollY + window.innerHeight * 0.35
      let current = ''

      sections.forEach(({ href, element }) => {
        const top = element.getBoundingClientRect().top + window.scrollY
        if (top <= marker) current = href
      })

      setActiveHref(current)
    }

    /** Throttle scroll-spy updates to one per animation frame. */
    const handleScroll = () => {
      if (frame) return
      frame = window.requestAnimationFrame(updateActiveLink)
    }

    updateActiveLink()
    window.addEventListener('scroll', handleScroll, { passive: true })
    window.addEventListener('resize', handleScroll)

    return () => {
      window.removeEventListener('scroll', handleScroll)
      window.removeEventListener('resize', handleScroll)
      if (frame) window.cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <header className="navbar">
      <div className="navbar-inner container">
        <a
          href="#"
          className="navbar-logo"
          onClick={closeMenu}
          aria-label="Bharath S — back to top"
        >
          BS
        </a>

        <nav
          id="primary-navigation"
          className={`navbar-links ${menuOpen ? 'navbar-links--open' : ''}`}
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className={`navbar-link ${
                activeHref === link.href ? 'is-active' : ''
              }`}
              aria-current={activeHref === link.href ? 'location' : undefined}
              onClick={closeMenu}
            >
              {link.label}
            </a>
          ))}

          <a
            href="#contact"
            className="navbar-cta button-primary-sm"
            onClick={closeMenu}
          >
            Let's Talk
          </a>

          <button
            type="button"
            className="navbar-theme-toggle"
            onClick={toggleTheme}
            aria-label={
              theme === 'dark'
                ? 'Switch to light mode'
                : 'Switch to dark mode'
            }
            aria-pressed={theme === 'dark'}
          >
            <span className="navbar-theme-knob" aria-hidden="true" />

            <svg
              className="navbar-theme-icon navbar-theme-icon--sun"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
              focusable="false"
            >
              <circle cx="12" cy="12" r="5" />
              <line x1="12" y1="1" x2="12" y2="3" />
              <line x1="12" y1="21" x2="12" y2="23" />
              <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
              <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
              <line x1="1" y1="12" x2="3" y2="12" />
              <line x1="21" y1="12" x2="23" y2="12" />
              <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
              <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
            </svg>

            <svg
              className="navbar-theme-icon navbar-theme-icon--moon"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
              focusable="false"
            >
              <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
            </svg>
          </button>
        </nav>

        <button
          type="button"
          className={`navbar-toggle ${menuOpen ? 'is-open' : ''}`}
          onClick={handleToggleMenu}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
        >
          <span className={`navbar-toggle-bar ${menuOpen ? 'is-open' : ''}`} />
          <span className={`navbar-toggle-bar ${menuOpen ? 'is-open' : ''}`} />
          <span className={`navbar-toggle-bar ${menuOpen ? 'is-open' : ''}`} />
        </button>
      </div>
    </header>
  )
}
