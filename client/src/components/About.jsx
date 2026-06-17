import { useRef, useEffect, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import styles from './About.module.css'

const stats = [
  { label: 'Years Coding',     target: 4  },
  { label: 'Projects Built',   target: 10 },
  { label: 'Technologies',     target: 15 },
  { label: 'Languages Spoken', target: 3  },
]

const details = [
  { icon: '📍', text: 'Araly North, Vaddukoddai' },
  { icon: '🎓', text: 'SLIIT, 2022 – 2026' },
  { icon: '🌐', text: 'English · Tamil · Sinhala' },
  { icon: '📧', text: 'sowmieana2712@gmail.com' },
]

function AnimCounter({ target, inView }) {
  const [count, setCount] = useState(0)
  useEffect(() => {
    if (!inView) return
    let val = 0
    const step = Math.max(1, Math.ceil(target / 40))
    const id = setInterval(() => {
      val += step
      if (val >= target) { setCount(target); clearInterval(id) }
      else setCount(val)
    }, 40)
    return () => clearInterval(id)
  }, [inView, target])
  return <div className={styles.statNumber}>{count}+</div>
}

const fadeUp = {
  hidden:  { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0  },
}

export default function About() {
  const ref    = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="about" style={{ background: 'linear-gradient(180deg,transparent,rgba(124,58,237,0.04),transparent)', position: 'relative', zIndex: 1 }}>
      <div className="container">
        <div className="section-header">
          <p className="section-tag">Who Am I</p>
          <h2 className="section-title">About <span className="gradient-text">Me</span></h2>
        </div>

        <div className={styles.grid} ref={ref}>
          <motion.div
            className={styles.textCol}
            variants={fadeUp} initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
            transition={{ duration: 0.7 }}
          >
            <p>I am a <strong>final-year Information Technology undergraduate at SLIIT</strong> with a strong foundation in front-end development and UI/UX design.</p>
            <p>With hands-on experience in building and testing web and mobile applications, I enjoy exploring how intelligent systems can solve real-world problems while ensuring reliable, high-quality user experiences.</p>
            <p>I have a growing passion for <strong>Artificial Intelligence and Machine Learning</strong>, and I am eager to contribute to innovative, AI-driven projects and grow in a dynamic environment that challenges me to learn and apply cutting-edge technologies.</p>
            <div className={styles.details}>
              {details.map(d => (
                <div key={d.text} className={styles.detailItem}>
                  <span>{d.icon}</span><span>{d.text}</span>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            className={styles.statsGrid}
            variants={fadeUp} initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            {stats.map(s => (
              <div key={s.label} className={styles.statCard}>
                <AnimCounter target={s.target} inView={inView} />
                <p className={styles.statLabel}>{s.label}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
