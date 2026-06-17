import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import styles from './Research.module.css'
import researchImg from '../assets/dog_research.png'

const researchInterests = [
  {
    icon: '🐕',
    title: 'Computer Vision & BCS',
    desc: 'Image classification, feature extraction, and Body Condition Score analysis through advanced image processing.',
    color: '#a855f7',
  },
  {
    icon: '🎙️',
    title: 'Audio Analysis & DSP',
    desc: 'Spectrogram analysis, MFCC feature extraction for bioacoustics and barking vocalization patterns.',
    color: '#06b6d4',
  },
  {
    icon: '🧠',
    title: 'Multi-Modal Learning',
    desc: 'Fusing visual and auditory features to construct robust, high-accuracy deep learning models.',
    color: '#f472b6',
  },
  {
    icon: '🔄',
    title: 'Model Retraining & Validation',
    desc: 'Automated validation, data preprocessing, and model retraining pipelines to optimize accuracy.',
    color: '#22d3ee',
  },
]

const techStack = [
  { name: 'Deep Learning', icon: '🧬' },
  { name: 'Computer Vision', icon: '👁️' },
  { name: 'Audio DSP', icon: '🔊' },
  { name: 'CNNs', icon: '🌐' },
  { name: 'Python', icon: '🐍' },
  { name: 'TensorFlow', icon: '⚡' },
  { name: 'Librosa', icon: '🎵' },
]

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
}

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] } },
}

const scaleIn = {
  hidden: { opacity: 0, scale: 0.85 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] } },
}

export default function Research() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <section id="research" className={styles.researchSection}>
      {/* Ambient background orbs */}
      <div className={styles.orb1} />
      <div className={styles.orb2} />
      <div className={styles.orb3} />

      <div className="container">
        <div className="section-header">
          <p className="section-tag">Academic Work</p>
          <h2 className="section-title">Re<span className="gradient-text">search</span></h2>
        </div>

        <motion.div
          className={styles.layout}
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
        >
          {/* ── Hero Project Card ── */}
          <motion.div className={styles.projectCard} variants={fadeUp}>
            <div className={styles.cardGlow} />
            <div className={styles.cardInner}>
              <div className={styles.cardHeader}>
                <span className={styles.badge}>
                  <span className={styles.badgeDot} />
                  SLIIT Final Year Project
                </span>
                <span className={styles.badgeSecondary}>
                  <span className={styles.badgePulse} />
                  IEEE Paper Pending
                </span>
              </div>

              <div className={styles.cardBody}>
                <div className={styles.projectInfo}>
                  <h3 className={styles.projectTitle}>
                    Multi-Modal AI System for Dog Growth Monitoring & Age Range Estimation
                  </h3>
                  <p className={styles.projectSubtitle}>
                    An intelligent research solution utilizing computer vision and audio analysis to monitor canine health and estimate age ranges — Puppy, Adult & Senior.
                  </p>

                  <div className={styles.highlights}>
                    <div className={styles.highlightItem}>
                      <div className={styles.highlightIcon}>📊</div>
                      <div>
                        <h4>Body Condition Score (BCS)</h4>
                        <p>Automated dog growth health assessment via image processing and convolutional feature extraction from visual data.</p>
                      </div>
                    </div>
                    <div className={styles.highlightItem}>
                      <div className={styles.highlightIcon}>🎙️</div>
                      <div>
                        <h4>Barking Voice Analysis</h4>
                        <p>Estimates age ranges using digital audio analysis of barking sound recordings and acoustic pattern recognition.</p>
                      </div>
                    </div>
                    <div className={styles.highlightItem}>
                      <div className={styles.highlightIcon}>🧠</div>
                      <div>
                        <h4>Deep Learning Fusion</h4>
                        <p>Utilizes CNNs for vision classification combined with audio feature integration for multi-modal predictions.</p>
                      </div>
                    </div>
                    <div className={styles.highlightItem}>
                      <div className={styles.highlightIcon}>🔄</div>
                      <div>
                        <h4>Preprocessing & Retraining</h4>
                        <p>Robust data validation pipelines and iterative retraining mechanisms to continuously optimize accuracy.</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className={styles.projectVisual}>
                  <div className={styles.imageGlowRing} />
                  <img src={researchImg} alt="Research Illustration" className={styles.projectImage} />
                  <div className={styles.floatingLabel1}>CNN</div>
                  <div className={styles.floatingLabel2}>BCS</div>
                  <div className={styles.floatingLabel3}>DSP</div>
                </div>
              </div>

              {/* Tech Stack Row */}
              <div className={styles.techRow}>
                {techStack.map((t, i) => (
                  <motion.div
                    key={t.name}
                    className={styles.techChip}
                    initial={{ opacity: 0, y: 12 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.4, delay: 0.5 + i * 0.06 }}
                  >
                    <span className={styles.techEmoji}>{t.icon}</span>
                    {t.name}
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* ── Research Interests ── */}
          <motion.div className={styles.interestsSection} variants={fadeUp}>
            <h3 className={styles.interestsHeading}>
              <span className={styles.headingLine} />
              Research Interests & Focus Areas
            </h3>
            <div className={styles.interestsGrid}>
              {researchInterests.map((interest, i) => (
                <motion.div
                  key={interest.title}
                  className={styles.interestCard}
                  variants={scaleIn}
                  whileHover={{
                    y: -6,
                    boxShadow: `0 20px 40px -15px ${interest.color}33`,
                    borderColor: `${interest.color}44`,
                  }}
                  transition={{ duration: 0.25 }}
                >
                  <div
                    className={styles.interestIconWrap}
                    style={{ background: `${interest.color}15`, borderColor: `${interest.color}30` }}
                  >
                    <span className={styles.interestEmoji}>{interest.icon}</span>
                  </div>
                  <h4 className={styles.interestName}>{interest.title}</h4>
                  <p className={styles.interestDesc}>{interest.desc}</p>
                  <div
                    className={styles.interestAccent}
                    style={{ background: `linear-gradient(90deg, ${interest.color}, transparent)` }}
                  />
                </motion.div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
