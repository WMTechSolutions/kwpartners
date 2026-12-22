'use client'
import { useState, useEffect } from 'react'
import { usePathname } from 'next/navigation'

const navItems = [
  { label: 'Search Properties', href: 'https://kwcherokee.kw.com/search', external: true, prefixes: [] },
  { label: 'Agent Portal', href: '/portal', prefixes: ['/portal', '/rooms', '/admin'] },
  { label: 'Events', href: '/events', prefixes: ['/events', '/calendar'] },
  { label: 'About Us', href: '/about', prefixes: ['/about'] },
  { label: 'Our Vendors', href: '/vendors', prefixes: ['/vendors'] },
  { label: 'Locations', href: '/locations', prefixes: ['/locations'] },
  { label: 'Contact', href: '/contact', prefixes: ['/contact'] },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const pathname = usePathname() || '/'

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const close = () => setOpen(false)
  const isActive = (prefixes) =>
    prefixes.some((p) => pathname === p || pathname.startsWith(`${p}/`))

  return (
    <nav className={`navbar${scrolled ? ' navbar-scrolled' : ''}`}>
      <div className="nav-container">
        <a href="/" className="nav-brand" onClick={close} aria-label="Keller Williams Realty Partners home">
          <img
            src="/images/kw-partners-logo.png"
            alt="Keller Williams Realty Partners"
            width={185}
            height={53}
          />
        </a>

        <div className="nav-links">
          {navItems.map((item) => {
            const active = !item.external && isActive(item.prefixes)
            return (
              <a
                key={item.label}
                href={item.href}
                target={item.external ? '_blank' : undefined}
                rel={item.external ? 'noopener noreferrer' : undefined}
                className={`nav-link${active ? ' nav-link-active' : ''}`}
                aria-current={active ? 'page' : undefined}
              >
                {item.label}
              </a>
            )
          })}
        </div>

        <div className="nav-right">
          <a href="/sign-in" className="nav-login">
            Log In
          </a>
          <button
            type="button"
            className={`hamburger${open ? ' hamburger-open' : ''}`}
            onClick={() => setOpen((o) => !o)}
            aria-label="Toggle menu"
            aria-expanded={open}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>

      <div className={`mobile-menu${open ? ' mobile-menu-open' : ''}`}>
        {navItems.map((item) => {
          const active = !item.external && isActive(item.prefixes)
          return (
            <a
              key={item.label}
              href={item.href}
              target={item.external ? '_blank' : undefined}
              rel={item.external ? 'noopener noreferrer' : undefined}
              className={`mobile-link${active ? ' mobile-link-active' : ''}`}
              onClick={close}
            >
              {item.label}
            </a>
          )
        })}
        <a href="/sign-in" className="mobile-link" onClick={close}>
          Log In
        </a>
      </div>
    </nav>
  )
}
