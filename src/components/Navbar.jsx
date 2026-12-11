import { useEffect, useState } from 'react'
import { ArrowUpRight, Code2, Menu, X } from 'lucide-react'
import { navLinks } from '../data/content'

export default function Navbar() {
  const [active, setActive] = useState('#home')
  const [open, setOpen] = useState(false)

  // Highlight the nav link of the section currently in view
  useEffect(() => {
    const sections = navLinks
      .map((l) => document.querySelector(l.href))
      .filter(Boolean)

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(`#${entry.target.id}`)
        })
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )

    sections.forEach((s) => observer.observe(s))
    return () => observer.disconnect()
  }, [])

  return (
    <header className="navbar">
      <div className="container navbar__inner">
        <a href="#home" className="brand" aria-label="Ayesha.Design home">
          <Code2 className="brand__icon" size={26} strokeWidth={1.75} />
          <span>Ayesha.Design</span>
        </a>

        <nav className={`nav ${open ? 'nav--open' : ''}`} aria-label="Main">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`nav__link ${active === link.href ? 'is-active' : ''}`}
              onClick={() => setOpen(false)}
            >
              {link.label}
            </a>
          ))}
          <a href="#contact" className="btn btn--primary nav__cta-mobile" onClick={() => setOpen(false)}>
            Hire Me <ArrowUpRight size={14} />
          </a>
        </nav>

        <a href="#contact" className="btn btn--primary nav__cta">
          Hire Me <ArrowUpRight size={14} />
        </a>

        <button
          className="nav__toggle"
          onClick={() => setOpen((o) => !o)}
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>
    </header>
  )
}
