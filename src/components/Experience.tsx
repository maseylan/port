'use client';

import { motion } from 'framer-motion';
import { Briefcase } from 'lucide-react';
import AnimatedSection from './AnimatedSection';
import styles from './Experience.module.css';

const experiences = [
  {
    id: 'e1',
    company: 'Trainero',
    role: 'Test Automation Engineer',
    period: '2025 Sep – 2026 May',
    location: 'Remote',
    color: '#00f5ff',
    description:
      'Lead frontend architecture for a SaaS platform serving 100k+ users. Built a design system from scratch, improved Core Web Vitals scores by 40%, and mentored 3 junior developers.',
    achievements: ['Reduced bundle size by 35%', 'Built reusable component library', 'Led Next.js 16 migration'],
  },
  {
    id: 'e2',
    company: 'TEKNOLOGI INOVASI LABS',
    role: 'QA Engineer',
    period: '2025 Feb – 2026 Feb',
    location: 'Jakarta, Indonesia',
    color: '#bf5af2',
    description:
      'Built and maintained multiple client-facing applications. Implemented real-time features using WebSockets and integrated third-party APIs.',
    achievements: ['Shipped 8 production apps', 'GraphQL API design', 'WebRTC video feature'],
  },
  {
    id: 'e3',
    company: 'LESTARI JAYA RAYA',
    role: 'Functional',
    period: '2024 Feb – 2025 Jan',
    location: 'Jakarta, Indonesia',
    color: '#ff375f',
    description:
      'Developed features for a fintech mobile app using React Native. Gained hands-on experience with agile methodologies and CI/CD pipelines.',
    achievements: ['React Native mobile app', 'CI/CD setup with GitHub Actions', 'Stripe payment integration'],
  },

];

export default function Experience() {
  return (
    <section id="experience" className={`section ${styles.expSection}`}>
      <div className="container">
        <AnimatedSection>
          <div className="section-tag">
            <Briefcase size={12} />
            Career
          </div>
          <h2 className="section-title">
            Work <span className="gradient-text">Experience</span>
          </h2>
          <p className="section-subtitle">
            My professional journey. Each role shaping my skills and perspective as a developer.
          </p>
        </AnimatedSection>

        <div className={styles.timeline}>
          {/* Vertical line */}
          <div className={styles.timelineLine} />

          {experiences.map((exp, i) => (
            <motion.div
              key={exp.id}
              className={styles.timelineItem}
              initial={{ opacity: 0, x: i % 2 === 0 ? -40 : 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: i * 0.1 }}
            >
              {/* Node dot */}
              <div className={styles.node} style={{ '--node-color': exp.color } as React.CSSProperties}>
                <div className={styles.nodeInner} />
                <div className={styles.nodePulse} />
              </div>

              {/* Card */}
              <div className={`${styles.expCard} ${i % 2 === 0 ? styles.left : styles.right}`}
                style={{ '--exp-color': exp.color } as React.CSSProperties}>
                <div className={styles.cardTopLine} />

                <div className={styles.expHeader}>
                  <div>
                    <span className={styles.expPeriod}>{exp.period}</span>
                    <h3 className={styles.expRole}>{exp.role}</h3>
                    <div className={styles.expCompany}>
                      <span style={{ color: exp.color }}>{exp.company}</span>
                      <span className={styles.expLocation}>· {exp.location}</span>
                    </div>
                  </div>
                </div>

                <p className={styles.expDesc}>{exp.description}</p>

                <ul className={styles.achievements}>
                  {exp.achievements.map((a) => (
                    <li key={a} className={styles.achievement}>
                      <span className={styles.achieveDot} style={{ background: exp.color }} />
                      {a}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
