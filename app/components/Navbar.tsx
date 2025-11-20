
import Link from 'next/link'
import styles from './Navbar.module.css'

export default function Navbar() {
  return (
    <nav className={styles.navbar}>
      <div className="container">
        <div className={styles.navContent}>
          <div className={styles.logo}>Probe</div>
          <ul className={styles.navLinks}>
            <li><Link href="#features">Features</Link></li>
            <li><Link href="#download">Download</Link></li>
            <li><Link href="#about">About</Link></li>
          </ul>
        </div>
      </div>
    </nav>
  )
}