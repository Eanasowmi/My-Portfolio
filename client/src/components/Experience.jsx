import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import styles from './Experience.module.css'

const items = [
  {
    icon: '💼',
    title: 'Software Engineer Trainee',
    company: 'SPJ Softwares, Colombo 06',
    duration: '6 Months',
    desc: 'Worked with Visual Fox Pro in a professional software development environment, gaining hands-on experience in enterprise applications.',
  },
  {
    icon: '🚀',
    title: 'Project Leader',
    company: 'Information & Web Technology',
    duration: 'Academic Project',
    desc: 'Led a team in designing and delivering an information and web technology project, managing coordination and quality.',
  },
  {
    icon: '🏆',
    title: 'Participant',
    company: 'Yarl Geek Challenge 2018',
    duration: 'Competition',
    desc: 'Participated in a prestigious tech challenge, showcasing problem-solving and innovation skills at a young age.',
  },
  {
    icon: '📚',
    title: 'Frontend Development Course',
    company: 'L4L Institute of Computing',
    duration: 'Certification',
    desc: 'Completed a structured frontend development course, strengthening core web development skills.',
  },
]

const container = { hidden: {}, visible: { transition: { staggerChildren: 0.12 } } }
const card = { hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6 } } }

export default function Experience() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="experience" style={{ position: 'relative', zIndex: 1 }}>
      <div className="container">
        <div className="section-header">
          <p className="section-tag">What I've Done</p>
          <h2 className="section-title">Experi<span className="gradient-text">ence</span></h2>
        </div>
        <motion.div
          ref={ref}
          className={styles.grid}
          variants={container}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
        >
          {items.map(item => (
            <motion.div key={item.title} className={styles.card} variants={card}>
              <div className={styles.iconWrap}>{item.icon}</div>
              <div className={styles.info}>
                <h3 className={styles.title}>{item.title}</h3>
                <span className={styles.company}>{item.company}</span>
                <span className={styles.duration}>{item.duration}</span>
                <p className={styles.desc}>{item.desc}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
