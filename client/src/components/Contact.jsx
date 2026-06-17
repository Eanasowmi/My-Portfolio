import { useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { FiMail, FiLinkedin, FiMapPin } from 'react-icons/fi'
import styles from './Contact.module.css'

const contactLinks = [
  { icon: <FiMail size={22}/>, label: 'Email', value: 'sowmieana2712@gmail.com', href: 'mailto:sowmieana2712@gmail.com' },
  { icon: <FiLinkedin size={22}/>, label: 'LinkedIn', value: 'linkedin.com/in/sowmiya2002', href: 'https://www.linkedin.com/in/sowmiya2002' },
  { icon: <FiMapPin size={22}/>, label: 'Location', value: 'Araly North, Vaddukoddai, Sri Lanka', href: null },
]

const fadeUp = { hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0, transition: { duration: 0.7 } } }

export default function Contact() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [status, setStatus] = useState('')
  const [loading, setLoading] = useState(false)

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = async e => {
    e.preventDefault()
    if (!form.name || !form.email || !form.message) {
      setStatus('⚠️ Please fill in all required fields.')
      return
    }
    setLoading(true)
    setStatus('')
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      const data = await res.json()
      if (data.success) {
        setStatus('✅ ' + data.message)
        setForm({ name: '', email: '', subject: '', message: '' })
      } else {
        setStatus('❌ ' + data.error)
      }
    } catch {
      setStatus('❌ Failed to send. Please try again.')
    }
    setLoading(false)
  }

  return (
    <section id="contact" style={{ background:'linear-gradient(180deg,transparent,rgba(124,58,237,0.05),transparent)', position:'relative', zIndex:1 }}>
      <div className="container">
        <div className="section-header">
          <p className="section-tag">Let's Connect</p>
          <h2 className="section-title">Get In <span className="gradient-text">Touch</span></h2>
        </div>

        <div className={styles.wrapper} ref={ref}>
          <motion.div
            className={styles.infoCol}
            variants={fadeUp} initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
          >
            <p className={styles.intro}>
              I'm always open to exciting opportunities, collaborations, or just a good tech conversation. Feel free to reach out!
            </p>
            <div className={styles.links}>
              {contactLinks.map(cl =>
                cl.href ? (
                  <a key={cl.label} href={cl.href} target={cl.href.startsWith('http') ? '_blank' : undefined} rel="noopener" className={styles.linkCard}>
                    <span className={styles.linkIcon}>{cl.icon}</span>
                    <div>
                      <strong>{cl.label}</strong>
                      <span>{cl.value}</span>
                    </div>
                  </a>
                ) : (
                  <div key={cl.label} className={styles.linkCard}>
                    <span className={styles.linkIcon}>{cl.icon}</span>
                    <div>
                      <strong>{cl.label}</strong>
                      <span>{cl.value}</span>
                    </div>
                  </div>
                )
              )}
            </div>
          </motion.div>

          <motion.form
            className={styles.form}
            onSubmit={handleSubmit}
            noValidate
            variants={fadeUp} initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
            transition={{ delay: 0.15 }}
          >
            <div className={styles.row}>
              <div className={styles.formGroup}>
                <label htmlFor="c-name">Your Name *</label>
                <input id="c-name" name="name" placeholder="" value={form.name} onChange={handleChange} />
              </div>
              <div className={styles.formGroup}>
                <label htmlFor="c-email">Your Email *</label>
                <input id="c-email" name="email" type="email" placeholder="" value={form.email} onChange={handleChange} />
              </div>
            </div>
            <div className={styles.formGroup}>
              <label htmlFor="c-subject">Subject</label>
              <input id="c-subject" name="subject" placeholder="Opportunity / Collaboration / Hello" value={form.subject} onChange={handleChange} />
            </div>
            <div className={styles.formGroup}>
              <label htmlFor="c-message">Message *</label>
              <textarea id="c-message" name="message" rows={5} placeholder="Tell me what's on your mind..." value={form.message} onChange={handleChange} />
            </div>
            <button type="submit" className={`btn btn-primary btn-full ${styles.submitBtn}`} disabled={loading}>
              {loading ? 'Sending...' : 'Send Message 🚀'}
            </button>
            {status && <p className={styles.status}>{status}</p>}
          </motion.form>
        </div>
      </div>
    </section>
  )
}
