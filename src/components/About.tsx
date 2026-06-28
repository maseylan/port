'use client';

import { motion } from 'framer-motion';
import { User, MapPin, Mail, Coffee, Code, Heart } from 'lucide-react';
import AnimatedSection from './AnimatedSection';
import styles from './About.module.css';
import Image from "next/image";


const facts = [
  { icon: Coffee, label: 'Coffee cups / day', value: '4+' },
  { icon: Code, label: 'Lines of code written', value: '500k+' },
  { icon: Heart, label: 'Open source contributions', value: '80+' },
];

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container">
        <div className={styles.grid}>
          {/* Left: Text */}
          <AnimatedSection>
            <div className="section-tag">
              <User size={12} />
              About Me
            </div>
            <h2 className="section-title">
              Building Modern{' '}
              <span className="gradient-text">Applications</span>
              {' '}with Quality at the Core
            </h2>

            <p className={styles.bio}>
              I&#39;m a passionate Software Developer focused on crafting modern web applications that are scalable, performant, and user-centric. I specialize in React, Next.js, TypeScript, Node.js, and Python, building seamless digital experiences from concept to deployment.
            </p>
            <p className={styles.bio}>
              With a background in QA Automation Engineering, I bring a quality-first mindset into every stage of development. My experience designing automated testing frameworks and validating complex systems enables me to write cleaner, more reliable, and maintainable code while collaborating effectively across cross-functional teams.
            </p>
            <p className={styles.bio}>
              I'm continuously expanding my expertise in modern web technologies, software architecture, and cloud-based development, always striving to build products that are both elegant and dependable.
            </p>
            <div className={styles.infoList}>
              <div className={styles.infoItem}>
                <MapPin size={16} className={styles.infoIcon} />
                <span>Bekasi, Jawa Barat</span>
              </div>
              <div className={styles.infoItem}>
                <Mail size={16} className={styles.infoIcon} />
                <span>rafliahmad758@gmail.com</span>
              </div>
            </div>

            {/* <div className={styles.facts}>
              {facts.map(({ icon: Icon, label, value }, i) => (
                <motion.div
                  key={label}
                  className={styles.factCard}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 + 0.3 }}
                  whileHover={{ y: -4 }}
                >
                  <Icon size={18} className={styles.factIcon} />
                  <span className={styles.factValue}>{value}</span>
                  <span className={styles.factLabel}>{label}</span>
                </motion.div>
              ))}
            </div> */}
          </AnimatedSection>

          {/* Right: Avatar Card */}
          <AnimatedSection delay={0.2}>
            <div className={styles.avatarWrapper}>
              <div className={styles.avatarCard}>
                {/* Glow ring */}
                <div className={styles.glowRing} />

                {/* Avatar placeholder */}
                <div className={styles.avatarInner}>
                  <div className={styles.avatarGradient}>
                    <svg
                      viewBox="0 0 200 200"
                      className={styles.avatarSvg}
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <defs>
                        <clipPath id="avatarClip">
                          <circle cx="100" cy="100" r="70" />
                        </clipPath>
                      </defs>

                      {/* Glow / Background Circle */}
                      <circle
                        cx="100"
                        cy="100"
                        r="70"
                        fill="rgba(0,245,255,0.15)"
                        stroke="rgba(0,245,255,0.4)"
                        strokeWidth="2"
                      />

                      {/* Foto */}
                      <image
                        href="/images/pp_ico.webp"
                        x="30"
                        y="30"
                        width="145"
                        height="190"
                        clipPath="url(#avatarClip)"
                        preserveAspectRatio="xMidYMid slice"
                      />

                      {/* Border di atas foto */}
                      <circle
                        cx="100"
                        cy="100"
                        r="70"
                        fill="none"
                        stroke="rgba(191,90,242,0.8)"
                        strokeWidth="3"
                      />
                    </svg>
                  </div>
                </div>

                {/* Floating badges */}
                <div className={`${styles.floatBadge} ${styles.floatBadge1}`}>
                  <span>Python</span>
                  <div className={styles.floatDot} />
                </div>
                <div className={`${styles.floatBadge} ${styles.floatBadge2}`}>
                  <span>Next.js</span>
                  <div className={`${styles.floatDot} ${styles.floatDotPurple}`} />
                </div>
                <div className={`${styles.floatBadge} ${styles.floatBadge3}`}>
                  <span>TypeScript</span>
                  <div className={`${styles.floatDot} ${styles.floatDotPink}`} />
                </div>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
