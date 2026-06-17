import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import styles from './Education.module.css'

const items = [
  {
    period: '2022 – 2026 (Present)',
    title: 'BSc (Hons) in Information Technology',
    sub: 'Specialized in Information Technology',
    org: '🏛️ Sri Lanka Institute of Information Technology (SLIIT)',
    badge: 'University',
  },
  {
    period: '2021',
    title: 'GCE Advanced Level',
    sub: 'Physical Science Stream',
    org: '🏫 Jaffna College',
    badge: 'Secondary',
  },
  {
    period: '2018',
    title: 'GCE Ordinary Level',
    sub: '',
    org: '🏫 Jaffna College',
    badge: 'Secondary',
  },
]

export default function Education() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="education" style={{ background:'linear-gradient(180deg,transparent,rgba(6,182,212,0.04),transparent)', position:'relative', zIndex:1 }}>
      <div className="container">
        <div className="section-header">
          <p className="section-tag">My Journey</p>
          <h2 className="section-title">Edu<span className="gradient-text">cation</span></h2>
        </div>
        <div className={styles.timeline} ref={ref}>
          {items.map((item, i) => (
            <motion.div
              key={item.title}
              className={styles.item}
              initial={{ opacity: 0, x: -40 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.15 }}
            >
              <div className={styles.dot} />
              <div className={styles.card}>
                <span className={styles.period}>{item.period}</span>
                <h3 className={styles.title}>{item.title}</h3>
                {item.sub && <p className={styles.sub}>{item.sub}</p>}
                <p className={styles.org}>{item.org}</p>
                <span className={styles.badge}>{item.badge}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
