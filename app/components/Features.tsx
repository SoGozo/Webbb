import styles from './Features.module.css'

const features = [
  { icon: '⚡', title: 'Lightning Fast', description: 'Optimized performance for instant page loads and smooth browsing.' },
  { icon: '🔒', title: 'Privacy First', description: 'Built-in tracking protection keeps your data safe and private.' },
  { icon: '🎨', title: 'Customizable', description: 'Personalize your browsing experience with themes and extensions.' },
  { icon: '🌐', title: 'Cross-Platform', description: 'Seamlessly sync across all your devices.' },
]

export default function Features() {
  return (
    <section id="features" className={styles.features}>
      <div className="container">
        <h2 className={styles.title}>Why Choose Probe?</h2>
        <div className={styles.featureGrid}>
          {features.map((feature, index) => (
            <div key={index} className={styles.featureCard}>
              <div className={styles.icon}>{feature.icon}</div>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
