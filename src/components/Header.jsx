import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { navLinks } from '../data'
import { LockIcon } from './ui'

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [dark, setDark] = useState(true)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // lock page scroll while the mobile menu is open
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
  }, [open])

  return (
    <header className={`header ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="container header__inner">
        <a href="#" className="logo">Inforisen</a>

        <nav className="nav" aria-label="Main">
          {navLinks.map((link, i) => (
            <a key={link} href="#" className={i === 0 ? 'active' : ''}>
              {link}
            </a>
          ))}
        </nav>

        <div className="header__actions">
          <a href="#" className="header__signup">
            <LockIcon /> Sign Up
          </a>
          <button
            className={`toggle ${dark ? '' : 'is-light'}`}
            onClick={() => setDark(!dark)}
            aria-label="Toggle theme"
          >
            <span className="toggle__knob" />
          </button>
          <button className={`burger ${open ? 'is-open' : ''}`} onClick={() => setOpen(!open)} aria-label="Menu">
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            className="mobile-menu"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            {navLinks.map((link, i) => (
              <motion.a
                key={link}
                href="#"
                onClick={() => setOpen(false)}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.05 * i }}
              >
                {link}
              </motion.a>
            ))}
            <a href="#" className="btn btn-primary" onClick={() => setOpen(false)}>
              <LockIcon /> <span>Sign Up</span>
            </a>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}
