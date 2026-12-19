
import { useEffect, useState } from 'react'

const items = [
  ['home', 'Home'],
  ['about', 'About Me'],
  ['education', 'Education'],
  ['skills', 'Skills'],
  ['experience', 'Experience'],
  ['achievements', 'Achievements']
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('home')

  useEffect(() => {
    const onScroll = () => {
      let current = 'home'

      items.forEach(([id]) => {
        const section = document.getElementById(id)
        if (section && window.scrollY >= section.offsetTop - 180) {
          current = id
        }
      })

      setActive(current)
      document.querySelector('.header')?.classList.toggle(
        'scrolled',
        window.scrollY > 40
      )
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()

    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const close = () => setOpen(false)

  return (
    <header className="header">
      <nav className="navbar">
        <a href="#home" className="logo" onClick={close}>
          Rimjhim Manna<span>.</span>
        </a>

        <ul className={`nav-links ${open ? 'open' : ''}`}>
          {items.map(([id, label]) => (
            <li key={id}>
              <a
                href={`#${id}`}
                className={active === id ? 'active' : ''}
                onClick={close}
              >
                {label}
              </a>
            </li>
          ))}
        </ul>

        <a href="#contact" className="contact-button">
          Contact Me
        </a>

        <button
          className="menu-toggle"
          onClick={() => setOpen(v => !v)}
          aria-expanded={open}
          aria-label="Toggle navigation"
        >
          {open ? '✕' : '☰'}
        </button>
      </nav>
    </header>
  )
}