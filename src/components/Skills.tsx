'use client';

import { motion } from 'framer-motion';
import { Cpu } from 'lucide-react';
import AnimatedSection from './AnimatedSection';
import styles from './Skills.module.css';

const skillCategories = [
  {
    title: 'Frontend',
    color: '#00f5ff',
    skills: [
      { name: 'React / Next.js', level: 95 },
      { name: 'TypeScript', level: 90 },
      { name: 'CSS / Animations', level: 88 },
      { name: 'Three.js / WebGL', level: 70 },
    ],
  },
  {
    title: 'Backend',
    color: '#bf5af2',
    skills: [
      { name: 'FastAPI', level: 90 },
      { name: 'Node.js / Express', level: 88 },
      { name: 'PostgreSQL', level: 82 },
      { name: 'MongoDB', level: 70 },
      { name: 'Redis', level: 60 },
    ],
  },
  {
    title: 'DevOps & Tools',
    color: '#ff375f',
    skills: [
      { name: 'Docker / Kubernetes', level: 72 },
      { name: 'AWS / GCP', level: 68 },
      { name: 'CI/CD Pipelines', level: 82 },
      { name: 'Git / GitHub Actions', level: 90 },
    ],
  },
];

const techStack = [
  'Python', 'Selenium', 'React', 'Next.js', 'TypeScript', 'Node.js', 'PostgreSQL', 'MongoDB', 'MySQL',
  'Docker', 'AWS', 'Prisma', 'Redis', 'Odoo',
  'Framer Motion', 'Figma', 'Tailwind', 'Vitest', 'Kubernetes',
];

const techRows = [
  techStack.slice(0, 10),
  techStack.slice(10),
];

export default function Skills() {
  return (
    <section id="skills" className={`section ${styles.skillsSection}`}>
      <div className={styles.bgAccent} />
      <div className="container">
        <AnimatedSection>
          <div className="section-tag">
            <Cpu size={12} />
            Skills & Tools
          </div>
          <h2 className="section-title">
            <span className="gradient-text">My Tech Stack</span>
          </h2>
          <p className="section-subtitle">
            These are the technologies I rely on to transform ideas into responsive, scalable, and reliable applications. from crafting intuitive user interfaces to building robust backend services and efficient development workflows.
          </p>
        </AnimatedSection>

        {/* Skill bars */}
        <div className={styles.categoriesGrid}>
          {skillCategories.map((cat, ci) => (
            <AnimatedSection key={cat.title} delay={ci * 0.15}>
              <div className={styles.categoryCard} style={{ '--cat-color': cat.color } as React.CSSProperties}>
                <div className={styles.categoryHeader}>
                  <div className={styles.categoryDot} />
                  <h3 className={styles.categoryTitle}>{cat.title}</h3>
                </div>
                <div className={styles.skillsList}>
                  {cat.skills.map((skill, si) => (
                    <div key={skill.name} className={styles.skillItem}>
                      <div className={styles.skillInfo}>
                        <span className={styles.skillName}>{skill.name}</span>
                        <span className={styles.skillLevel}>{skill.level}%</span>
                      </div>
                      <div className={styles.progressTrack}>
                        <motion.div
                          className={styles.progressBar}
                          style={{ background: `linear-gradient(90deg, ${cat.color}, ${cat.color}88)` }}
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.level}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 1.2, delay: si * 0.1 + ci * 0.1, ease: [0.25, 1, 0.5, 1] }}
                        />
                        <motion.div
                          className={styles.progressGlow}
                          style={{ boxShadow: `0 0 12px ${cat.color}80` }}
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.level}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 1.2, delay: si * 0.1 + ci * 0.1, ease: [0.25, 1, 0.5, 1] }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>

        {/* Tech tag cloud */}
        <AnimatedSection delay={0.4}>
          <div className={styles.techCloud}>
            <p className={styles.techCloudLabel}>Also experienced with:</p>
            <div className={styles.techMarquee} aria-label="Additional technologies">
              {techRows.map((row, rowIndex) => (
                <div
                  key={`tech-row-${rowIndex}`}
                  className={`${styles.techMarqueeRow} ${rowIndex === 1 ? styles.reverse : ''}`}
                >
                  {[...row, ...row].map((tech, i) => (
                    <motion.span
                      key={`${tech}-${rowIndex}-${i}`}
                      className={styles.techTag}
                      aria-hidden={i >= row.length}
                      whileHover={{ scale: 1.08, y: -2 }}
                    >
                      {tech}
                    </motion.span>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
