import { useState, useEffect } from 'react'
import { Link } from 'react-scroll'
import styles from './Navbar.module.css'

const links = ['home','about','skills','education','experience','research','contact']

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav className={`${styles.nav} ${scrolled ? styles.scrolled : ''}`}>


      <ul className={`${styles.links} ${open ? styles.open : ''}`}>
        {links.map(l => (
          <li key={l}>
            <Link
              to={l}
              smooth duration={600}
              spy activeClass={styles.active}
              className={styles.link}
              onClick={() => setOpen(false)}
            >
              {l.charAt(0).toUpperCase() + l.slice(1)}
            </Link>
          </li>
        ))}
      </ul>

      <button
        className={`${styles.burger} ${open ? styles.burgerOpen : ''}`}
        onClick={() => setOpen(!open)}
        aria-label="Toggle menu"
      >
        <span/><span/><span/>
      </button>
    </nav>
  )
}
