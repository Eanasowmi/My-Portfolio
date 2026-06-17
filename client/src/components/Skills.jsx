import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import styles from './Skills.module.css'

const categories = [
  {
    icon: '🖥️', title: 'Frontend',
    tags: ['HTML5','CSS3','JavaScript','React.js','Angular'],
  },
  {
    icon: '🎨', title: 'UI/UX Design',
    tags: ['Figma','Sketch','Adobe Suite','Responsive Design','Wireframing','User Flows'],
  },
  {
    icon: '📱', title: 'Mobile Development',
    tags: ['Flutter','Kotlin'],
  },
  {
    icon: '⚙️', title: 'Backend & Database',
    tags: ['PHP','SQL','Java','MERN Stack','MongoDB','Node.js','Express.js'],
  },
  {
    icon: '🤖', title: 'AI / Machine Learning',
    tags: ['TensorFlow','PyTorch','OpenCV','Scikit-learn','CNN Models','Computer Vision','Deep Learning'],
  },
  {
    icon: '🛠️', title: 'Other',
    tags: ['C','Python','Playwright QA','Git'],
  },
]

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
}
const card = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
}

export default function Skills() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="skills" style={{ position: 'relative', zIndex: 1 }}>
      <div className="container">
        <div className="section-header">
          <p className="section-tag">What I Know</p>
          <h2 className="section-title">My <span className="gradient-text">Skills</span></h2>
        </div>
        <motion.div
          ref={ref}
          className={styles.grid}
          variants={container}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
        >
          {categories.map(cat => (
            <motion.div key={cat.title} className={styles.card} variants={card}>
              <div className={styles.cardHeader}>
                <span className={styles.icon}>{cat.icon}</span>
                <h3>{cat.title}</h3>
              </div>
              <div className={styles.tags}>
                {cat.tags.map(tag => (
                  <span key={tag} className={styles.tag}>{tag}</span>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
