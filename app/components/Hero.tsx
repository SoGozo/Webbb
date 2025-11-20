import Link from 'next/link'
import styles from './Hero.module.css'

export default function Hero() {
  return (
    <section className={styles.hero}>
      <div className="container">
        <h1 className={styles.title}>Experience the Web, Reimagined</h1>
        <p className={styles.subtitle}>
          Probe is a fast, secure, and privacy-focused browser built for the modern web.
        </p>
        <Link href="#download" className={styles.ctaButton}>
          Download Now
        </Link>
      </div>
    </section>
  )
}
