import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-scroll'
import { FiMail, FiLinkedin, FiGithub } from 'react-icons/fi'
import styles from './Hero.module.css'
import avatarImg from '../assets/avatar.jpg'

const roles = [
  'Frontend Developer',
  'UI/UX Designer',
  'Flutter Developer',
  'AI/ML Enthusiast',
  'MERN Stack Developer',
]

export default function Hero() {
  const [roleIdx, setRoleIdx] = useState(0)
  const [displayed, setDisplayed] = useState('')
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    const current = roles[roleIdx]
    let timeout
    if (!deleting && displayed.length < current.length) {
      timeout = setTimeout(() => setDisplayed(current.slice(0, displayed.length + 1)), 80)
    } else if (!deleting && displayed.length === current.length) {
      timeout = setTimeout(() => setDeleting(true), 2000)
    } else if (deleting && displayed.length > 0) {
      timeout = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 45)
    } else if (deleting && displayed.length === 0) {
      setDeleting(false)
      setRoleIdx((roleIdx + 1) % roles.length)
    }
    return () => clearTimeout(timeout)
  }, [displayed, deleting, roleIdx])

  const fadeUp = (delay = 0) => ({
    initial: { opacity: 0, y: 30 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.7, delay },
  })

  return (
    <section className={styles.hero} id="home">
      <div className={styles.content}>
        <motion.p className={styles.greeting} {...fadeUp(0)}>👋 Hello, I'm</motion.p>
        <motion.h1 className={styles.name} {...fadeUp(0.1)}>Sowmiya</motion.h1>
        <motion.div className={styles.roleRow} {...fadeUp(0.2)}>
          <span className={styles.roleStatic}>I'm a </span>
          <span className={styles.roleTyped}>{displayed}</span>
          <span className={styles.cursor}>|</span>
        </motion.div>
        <motion.p className={styles.tagline} {...fadeUp(0.3)}>
          Final-year IT undergraduate at SLIIT · Passionate about AI &amp; beautiful interfaces
        </motion.p>
        <motion.div className={styles.cta} {...fadeUp(0.4)}>
          <Link to="contact" smooth duration={600}>
            <button className="btn btn-primary">Get In Touch</button>
          </Link>
          <Link to="about" smooth duration={600}>
            <button className="btn btn-outline">Learn More</button>
          </Link>
        </motion.div>
        <motion.div className={styles.socials} {...fadeUp(0.5)}>
          <a href="mailto:sowmieana2712@gmail.com" className={styles.socialIcon} title="Email">
            <FiMail size={20} />
          </a>
          <a href="https://www.linkedin.com/in/sowmiya2002" target="_blank" rel="noopener" className={styles.socialIcon} title="LinkedIn">
            <FiLinkedin size={20} />
          </a>
          <a href="https://github.com/Eanasowmi" target="_blank" rel="noopener" className={styles.socialIcon} title="GitHub">
            <FiGithub size={20} />
          </a>
        </motion.div>
      </div>

      <motion.div
        className={styles.illustration}
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, delay: 0.4 }}
      >
        <div className={styles.avatarContainer}>
          <div className={styles.avatarRing}></div>
          <div className={styles.avatarInner}>
            <img src={avatarImg} alt="Sowmiya" className={styles.avatarImage} />
          </div>
        </div>
      </motion.div>
    </section>
  )
}
